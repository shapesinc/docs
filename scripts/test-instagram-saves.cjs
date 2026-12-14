// Run against a local file with playwright-core and Chrome. No Instagram credentials or traffic.
const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");

const source = resolve(__dirname, "../examples/instagram-saves.html");
const file = pathToFileURL(source).href;
const picnic = "https://www.instagram.com/reel/SyntheticPicnic/";
const park = "https://www.instagram.com/p/SyntheticPark/";
const sample = {
  saved_saved_media: [
    { title: "picnic", string_map_data: { "Saved on": { href: picnic + "?id=private" } } },
    { title: "parks", string_list_data: [{ href: park.replace("www.", "") + "#tag" }] },
    { title: "duplicate", string_list_data: [{ href: park }] },
    { title: "<img src=x>", string_list_data: [
      { href: "https://www.instagram.com/direct/inbox/" },
      { href: "https://instagram.com.example.org/p/post/" },
      { href: "https://instagram.com@untrusted.example/p/post/" },
      { href: "javascript:alert(1)" },
    ] },
  ],
};

async function exercise(browser, width, colorScheme, denyClipboard) {
  const context = await browser.newContext({
    offline: true, viewport: { width, height: 900 }, colorScheme,
  });
  try {
    const requests = [];
    const errors = [];
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => {
      if (request.url() !== file) requests.push(request.url());
    });
    // Simulate both outcomes without touching the system clipboard.
    await page.addInitScript(deny => {
      Object.defineProperty(navigator, "clipboard", { value: {
        writeText: async value => {
          if (deny) throw new Error("blocked");
          window.copied = value;
        },
      } });
    }, denyClipboard);
    await page.goto(file);
    for (const face of ['600 16px "Instrument Sans"', '400 13px "JetBrains Mono"']) {
      // A system fallback can make fonts.check() true even when a face is missing.
      assert.equal(await page.evaluate(async font => {
        const matches = await document.fonts.load(font);
        return matches.length === 1 && matches[0].status === "loaded";
      }, face), true, face);
    }

    const load = (content, name = "saved_posts.json") =>
      page.locator("input[type=file]").setInputFiles({
        name, mimeType: "application/json",
        buffer: Buffer.from(typeof content === "string" ? content : JSON.stringify(content)),
      });
    const boxes = page.getByRole("checkbox");
    const search = page.getByRole("searchbox");
    const copy = page.getByRole("button", { name: "Copy links" });
    const preview = page.getByRole("textbox", { name: "Selected links" });
    const clear = page.getByRole("button", { name: "Clear file" });
    for (const bad of [{ messages: ["private"] }, { ...sample, messages: ["private"] }, "broken"]) {
      await load(bad);
      await page.getByText(/saves only/).waitFor();
      assert.equal(await boxes.count(), 0);
      assert.doesNotMatch(await page.locator("body").innerText(), /private/);
    }
    await load(" ".repeat(10_000_001));
    await page.getByText(/Choose the unzipped/).waitFor();
    await load({ saved_saved_media: [] });
    await page.getByText(/No supported/).waitFor();
    await load(sample);
    await search.waitFor();
    assert.equal(await boxes.count(), 2);
    assert(await copy.isDisabled());
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    assert.equal(await preview.inputValue(), picnic);
    await search.fill("parks");
    await boxes.check();
    await search.fill("");
    const chosen = [picnic, park].join("\n");
    assert.equal(await preview.inputValue(), chosen);
    assert.equal(await page.evaluate(() => window.copied), undefined);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    await copy.hover();
    assert.equal(await copy.evaluate(el => getComputedStyle(el).textDecorationLine), "none");
    await copy.click();
    if (denyClipboard) {
      await page.getByText(/Use Copy/).waitFor();
      assert.equal(await preview.evaluate(el =>
        el === document.activeElement && el.value.slice(el.selectionStart, el.selectionEnd)), chosen);
    } else {
      assert.equal(await page.evaluate(() => window.copied), chosen);
    }
    await clear.click();
    assert.equal(await page.locator("#preview").inputValue(), "");
    assert.equal(await boxes.count(), 0);
    await load({ saved_saved_media: Array.from({ length: 51 }, (_, i) =>
      ({ string_list_data: [{ href: park.replace("Park", "Park" + i) }] })) });
    await page.getByRole("button", { name: "Show more" }).click();
    assert.equal(await boxes.count(), 51);
    await page.keyboard.press("Space");
    assert.equal(await preview.inputValue(), park.replace("Park", "Park40"));
    await page.reload();
    assert.equal(await page.locator("#preview").inputValue(), "");
    assert.equal(await boxes.count(), 0);
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
    console.log("Passed", width, colorScheme, denyClipboard ? "clipboard denied" : "copy");
  } finally {
    await context.close();
  }
}

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    await exercise(browser, 1440, "light", false);
    await exercise(browser, 390, "dark", true);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
