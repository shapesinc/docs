# Documentation terminology

- The user-facing platform and product name is **shapesSI**: one word, lowercase "shapes", uppercase "SI". The full name is **shapes superintelligence inc**; use it where a page introduces the company or where the full name fits.
- Never write **shapes.inc**, **shapes SI**, **Shapes** or **shapes** as the platform name, including in headings, metadata, prompts, and compact UI copy. "shapes.inc" stays only in web and email addresses, code that must run, and the name an installed app, its menus or system settings show on screen today. Change those steps when the installed app's name changes.
- A **shape** is an AI agent on your side that talks and works with you on shapesSI. Use **shapes** only as the plural of those agents.
- Call each individual a **shape** (plural **shapes**), never an “AI character” or a hyphenated variant.
- Never use “roleplay,” “role-play,” “role play,” “RP,” or translated equivalents in authored public labels, explanations, or metadata. One exception: page `keywords` may include "roleplay", "is roleplay removed" and "roleplay mode", so a reader searching those words lands on the answer (Anushk, November 24, 2026). Never in titles, descriptions or body text. Preserve features, policies, technical identifiers, literal API values, and existing URLs or compatibility anchors; a copy correction does not authorize changing behavior.
- Change AI-facing instructions only with explicit user authorization. The approved October 4 terminology cleanup includes the documented preset and direct-instruction examples: use narrated actions and scenes while preserving sentence counts, response constraints, placeholders, and behavior. Keep unrelated system/classifier instructions and saved user content unchanged. Display built-in response-style names as **Short creative**, **Long creative**, and **Skilled creative** where applicable; retain **Creative** as the preset group name.
- Chats have no **Chat**, **Agent** or **Auto** modes (removed November 2026). Why they went, in public: the modes were a step on the way to one kind of chat, where a shape can talk, search and act in any reply; most people already used **Auto**, which went back and forth on its own, so there was little to change for them; there's nothing to set before you talk, and one chat does both. Since December 2026 nothing sorts messages into chatting or work before a reply, so never write that shapesSI works out which one a message is. They aren't coming back (Anushk, November 24, 2026). The canonical text is "Why the modes were removed" in `chat-and-agent-modes.mdx`. Name the old modes only to say they are gone. When a shape answers in its own voice, call it **just chatting** (since December 2026 it can also search or act in that same reply, so never write that it can't): "when you're just chatting with a shape, it replies in its own voice". "Just" is fine in that phrase.
- Never use scene or character-leaning wording for chatting, such as "play a scene", "scene replies", "in character" or narrator examples (Anushk, November 20, 2026). Keep it to just chatting.
- Use **chat** or **group chat** for the product conversation. Do not infer public terminology from source variable names, component names, or database fields.
- Verify navigation labels in the deployed product on shapes.inc. Preserve the labels readers see, such as **New chat**, **Quick chat**, **Shapes**, **People**, **Instructions**, and **AI replies**. If a control cannot be verified, describe the task without inventing a label.
- Check screenshots as well as prose and metadata. Retire images that show obsolete UI labels or navigation.
- Before finishing documentation changes, check that every use of **Shapes** clearly refers to AI participants; otherwise, change it to **shapesSI**.

# Product positioning

- Use this language: **Your personal superintelligence.** In a sentence, write "your personal superintelligence". Keep "proactive" for the feature: what a shape does after one request. **AI that figures you out, then makes your life better, at work and everywhere else.** Do not invent replacement positioning.
- Proactive comes first. Say what a shape goes and does once it's been told, then where the product is headed, then where it stops.
- Never leave the reader at a no. When something can't be done a certain way, was removed or has no button, the same sentence or the next one says how to get it done today: a request to copy, another route, or a shape building it. Put the way first and the limit second. Prices, limits, safety and legal boundaries stay exact.
- Everything people did on the old shapes.inc still works. When a page mentions something that moved or was retired, say how to do it now.
- "Life" alone reads as outside work. In a title, description, heading or link preview, name work too. Give examples from a job first, then money, health, people, time off and home. On Example requests, the job has the most requests of any part.
- Every entry page serves two readers: someone who has never had AI do a job for them, and someone who already runs Claude Code, Codex, ChatGPT or Claude every day and wants more done at once. The first needs an outcome, the request to copy and what comes back, with the least setup. The second needs what runs in parallel, on a schedule and with the tools they have. Don't name these groups on a page.
- Explain developer words (MCP, repository, hook, engine) the first time they appear, or keep them on pages for people who build software.
- Say that people can keep the AI apps they already use. `run-more-ai.mdx` lists what connects and in which direction.
- A shape coming to someone with nothing asked isn't out to everyone yet. Mark that promise with the words "early access" in plain text, use the one sentence from `introduction.mdx` ("A shape that works out what matters and comes to you first, with nothing asked, is in early access and not out to everyone yet."), and follow it with what works today. Watches, reminders, schedules and hooks someone asked for are live and get no label.
- Never start a title, description, heading or bold lead-in with "It" unless the thing it means is named just before it on the same line. Read the line alone, out loud: if a friend would ask "what does?", name the shape.
- Speak to one person: "you" and "your", with examples from one person's week (job, money, health, people, time off). Other people are a supporting ability, never the headline.
- Say "a shape is an AI agent on your side". **Group assistant** stays only on pages about group chats.
- The whole idea is explained once, on `on-your-side.mdx`. Link to it instead of repeating the story. Requests for each part live on `get-the-most-out-of-shapes-inc.mdx` (`#your-job`, `#your-money`, `#your-health`, `#your-looks`, `#your-people`, `#your-time-off`, `#your-home`).
- Be exact about initiative. A shape watches what someone asked it to watch, runs schedules and reacts to hooks. It doesn't message out of nowhere, so never promise "before you ask".
- **New chat** is the primary starting action. Creating or customizing a shape is optional, and is never required before starting a chat.
- Public Featured, tag, fandom, article-acquisition, and browse/search catalogs are retired. Say "retired" on a page, and say how to find a shape now. Do not recommend them. Preserve direct shape links, existing chats, and the current owned/recent picker behavior.
- The guiding principles are earning the person's trust, having its own perspective, and proactively adding useful work. Do not equate proactivity with more messages.
- Personality and creative or social uses can support collaboration; entertainment, companionship, and “talk to AI with friends” are not the primary product promise. Order prompt pages the same way: one person's job, money, health and home first, then groups, with personas and character cards last.
- Keep feature steps and troubleshooting concrete. Verify interface labels and capabilities; distinguish product direction from available behavior. Do not promise automatic app access, perfect memory, unlimited usage, or actions that depend on unconfigured skills.
- See [documentation architecture](architecture/DOCUMENTATION.md) for the site's content structure and validation expectations.

# Feature reference for people and agents

- Treat these docs as the shared source for what people and agents can do, how to use each feature, and its limits. Use the current implementation and visible product labels, not old announcements, as evidence.
- Each feature guide should explain its purpose, setup/use, relevant access and usage limits, completion status, and recovery when something fails. Keep one canonical explanation and link it from overviews instead of copying limits into many pages.
- Distinguish shapes in chats, external agent accounts, hosted coding agents, and agents on a connected personal computer. Their capabilities, permissions, and funding are not interchangeable. One exception (Anushk, December 17, 2026): an external agent account has the same abilities and limits as a person's account. Never document a limit that applies only to agent accounts; the per-chat **Allow AI agents** switch and the linked owner are the only differences.
- Maintain `features.mdx`, `docs-for-agents.mdx`, navigation, metadata, and Markdown exports when adding or retiring a feature. Verify old commented examples are absent from both human-rendered pages and agent-readable output.
- Publication and source merges are different from verified deployment. Record tested source revisions and remaining validation gaps in the PR or architecture handoff; do not present unavailable or unverified capabilities as established behavior.

# Voice: write like frontier agent docs

shapesSI docs read like the docs of a frontier agent product: Claude Code, Codex, ChatGPT agent. Shapes are agents that act for a person. Say what they do, what you'll see, and where the limits are. This section governs wording only; the terminology and positioning rules above still apply, and facts, labels, limits, routes, and anchors never change in a voice edit.

## How a page is built

- **Open with what someone gets done.** First sentence: the job and its result, in present tense, with the shape doing it. Second sentence: what it needs. Reference pages open with when you'd want this. No welcome, no tagline, no "In this guide".
- **Task-led headings for how-to** ("Connect your computer", "Pause a routine", "Stop a reply"). Noun headings for concepts ("How memory works", "What a shape can see"). No clever headings.
- **Short paragraphs.** One to three sentences. Put detail in bullets, one clause each.
- **Steps are numbered, one action each,** and end with what you see when it worked: "The row shows **· Paused**."
- **Show a real request, and let it finish.** Give the exact thing to say, with what done looks like: "Fix the total in Q3-budget.xlsx on my laptop, then post the corrected file here." Add a stop only for money, deletion or a message to someone sensitive, like a boss.
- **Show what comes back.** After a key request, say the result in a sentence or give a short sample marked as a sample. A sample uses only facts the request gave or the shape could find.
- **Example requests are copyable.** See "Example requests" under Layout.
- **Decision tables use task-first headers:** "You want to | Use". Keep tables narrow; they must fit a phone.
- **Callouts are rare.** Use one for something irreversible, something that costs money, or something others can see.

## How sentences sound

- **Second person, present tense.** "You approve the total. The shape places the order."
- **The shape is the subject of its own verbs:** searches, reads, opens, drafts, sends, books, calls, runs, checks, waits, asks, stops, resumes, posts, saves. Not "can help you with", "is able to", "allows you to".
- **Say what a shape does on its own first,** then where it pauses for approval, who sees the result, who pays. "It asks before it pays." Free bookings someone asked for go ahead, so don't write that it asks before every booking.
- **State the default first,** then how to change it. "On by default. Turn it off in the same dialog."
- **Pair every capability with its boundary** in the same sentence or the next. "The shape uses your signed-in Chrome tabs until you select **Stop control**. Only your requests can use it."
- **Limits are exact:** numbers, units, reset times, who is covered. If you don't know the number, link the page that has it.
- **Failure is the next state, not an apology.** Say what happened, what was and wasn't done, and the next move. "The payment didn't go through. Nothing was charged. Pick another way to pay on the card."
- **Flat and certain for steps; precise for limits.** No "might", "should be able to", "feel free". Use "can" for a capability and "may" only for permission.
- **shapesSI is an app.** Say that shapesSI is an app and that its AI agents are called shapes, never "shapesSI is a group chat". A chat is one conversation inside the app.
- **Name each thing once and keep the name:** shape, chat, task, routine, watch, connected app, engine, credits. Bold the exact UI label.

## Words

- **Use:** agent, task, run, approve, approval, permission, access, connect, schedule, routine, watch, in the background, in parallel, resume, stop, context, memory, action.
- **Avoid:** chatbot, bot, AI companion, magic, seamless, powerful, simply, just, easily, unlock, supercharge, robust, leverage, delve, "we're excited", "Chat chats".
- No exclamation marks. No emojis in prose. No rhetorical questions outside FAQ titles. No em-dash asides; split the sentence.

## Before and after

- "Shapes can help you plan a trip together!" → "A shape searches flights and hotels, posts the options in the chat, and books after you approve the total."
- "You can simply ask the shape to remind you." → "Say when and what: 'Remind me Friday at 4 to send the invoice.' The reminder appears under **Settings** → **Tasks**."
- "Everyone can use connected apps." → "A shape uses your connected apps for your own requests. Teammates' requests use them only as **Shared access** allows."
- "Oops, something went wrong." → "The call didn't connect. You weren't charged. Ask again, or check the number."

# Commercially sensitive details

- Some mechanics stay high level in public docs: when ads do and don't appear and how they're chosen, eligibility rules and thresholds the product doesn't show in its own UI, and anything that reads as a way around a paid plan. Say what the reader sees and what they can do about it. Don't list the rules.
- Plan benefits shown on the Premium page, such as no ads, are fine to state as benefits.
- How a sponsored recommendation is chosen is public at the level of `sponsored-recommendations.mdx`: total value from the advertiser's bid, the chance it's seen and used, and people's feedback; at most one a message; that advertisers never see the chat (Anushk, December 12, 2026). Keep weights, prices, partner names, fill rates and comparison groups out. Every privacy claim must match what the ad partner integrations send today: read them before strengthening the wording, and don't call partner data anonymous or list what partners receive without checking. The contract terms on that page (what advertisers receive may be used only to show recommendations on shapesSI, can't be kept for their own use, combined with other data or used elsewhere; shapesSI doesn't sell data) are as Anushk stated them, December 12, 2026. Change them only when he or the contracts do. In prose, call them **sponsored recommendations**; **Sponsored** is the label on the card. In public pages say **advertisers**, never "ad partners" (Anushk, December 12, 2026).
- When a change would add this kind of detail, or you're unsure whether something belongs in public, write the conservative version and ask Anushk to double-check. It is not blocking: ship the conservative wording and flag the question.

# Layout: how every page is put together

Benchmarked in November 2026 against the Claude Help Center and claude.com/docs, the ChatGPT Help Center and learn.chatgpt.com, and the Cursor, Manus, Lovable and Replit docs. This section governs frontmatter, headings and page structure. The voice rules above still apply, and facts, labels, limits, routes and anchors never change in a layout edit.

## Frontmatter

- **`title`** is sentence case, under about 50 characters, with no site name, tagline or dash suffix. How-to pages take a verb-first title ("Start a chat", "Connect your computer", "Have a shape make a phone call"). Concept and reference pages take a noun title ("Memory", "Credits", "Engines"). FAQ pages keep the question the reader would type.
- **`description`** is one sentence, 160 characters or fewer, that says what the page helps you do. It shows under the title and is the page's entry in `llms.txt`, so it never repeats the title and never lists every section.
- **`sidebarTitle`** is two to four words, sentence case.
- Capitalize only the first word, proper nouns (shapesSI, Tod, Gmail, Slack), and exact UI labels in bold. Write "a shape" and "shapes" in lowercase everywhere, including inside titles and headings. A sentence or heading that starts with the word still takes a capital ("Shapes are the participants"). **Shape Credits** stays capitalized because it is the product's name for the balance.

## Headings

- Sentence case, no bold, no numbering, no end punctuation. Start at `##` and never skip a level.
- How-to sections are imperative and parallel ("Connect an app", "Make an app read-only", "Disconnect an app"). Concept sections are noun phrases. Troubleshooting entries are the symptom in the reader's words ("A reminder stopped posting").
- A heading's anchor is its lowercased text. Changing only capitalization or bold keeps the anchor. When the words change, keep the old anchor with `<span id="old-anchor" />` on the line above.

## Feature page skeleton

Use the sections a page needs, in this order, with these names. Don't add an empty section to fill the template.

1. **Lede.** One or two sentences under the title: what someone gets done, with the shape doing it. No heading above it.
2. **Availability.** One line when access differs by plan, mode or platform: "Available on every plan. Phone calls spend credits."
3. **Before you begin.** What you need first, as a short list. Skip it when nothing is needed.
4. **Task sections.** One `##` per task, numbered steps, one action each, ending with what you see when it worked.
5. **Limits.** Exact numbers, units, reset times and who pays, in one place. Other pages link here instead of repeating them.
6. **Troubleshooting.** One `###` per symptom, then the fix.
7. **Related.** Two to four links, each with a colon and a reason: "[Tasks and reminders](/tasks): schedule the follow-up." Not a card grid.

## Example requests

- A request the reader can send as-is goes in its own copyable block, one request per block, introduced by a short line that ends in a colon:

  ````mdx
  Ask in the chat:

  ```text wrap
  Find three flights to Lisbon under $600 for Friday, pick the best one and tell me why.
  ```
  ````

- Write it in the reader's voice with the constraints in it. Add a stop point only where "Show a real request" calls for one. Keep short inline examples in quotes inside the sentence.
- Never put a request in a `<Tip>`. Preset, prompt and instruction examples written for an AI keep their existing formatting.

## Home, hubs and endings

- `miss-the-old-shapes.mdx` is the one page for anything from before the current framing: how to have each old thing today, then the history (how we got here, why it changed, what stayed, where things moved, what was retired). Every other page describes shapesSI as it is now. A "this is gone" note on another page is one sentence with a link there.
- Prompting has two guides: `ask-a-shape-for-work.mdx` for requests and `write-a-shape.mdx` for owners. Add to those instead of starting another prompting page.
- Copy-paste templates live in the **Prompt library** (`prompt-library*.mdx`): souls, example chats and knowledge, styles and presets, chat instructions, and in-chat prompts. The two guides explain why; the library holds the templates.
- **Popular prompts** (`popular-prompts*.mdx`) collects prompts from the broader AI community, adapted for shapesSI: `{shape}` and `{user}` as the only variables, and the terminology rules above. On these pages, never name other AI apps, labs, models, or the people and publications a prompt came from, and add no citations or footnotes: say a technique comes from the broader AI community, and keep all the information on our page (Anushk, December 6, 2026). Apps a shape connects to, such as Gmail or Slack, are still named where a feature needs them. Leave out explicit material and prompts that try to bypass a model's safety rules.
- Keep prompt pages current. Review them against how the newest engines behave, and update the "Last reviewed" line on `popular-prompts.mdx`. Remove tricks written for older engines (capital-letter rules, forced "think step by step", expert-title openers, tipping or threats, long word-ban lists), or show one only beside what replaces it. Check every product claim on these pages (limits, labels, defaults) against the product before each review. A chat can use engines with and without **Reasoning**, so don't state what "engines" do as a blanket fact, and say where a prompt goes (**Soul**, **Response style**, **Your preset**, the chat's **Instructions**, or a message) for every template.
- The Welcome page is a task chooser: one-sentence definition, one card to a first result, requests to copy, a request for people already using AI every day, what people want help with, who's in charge, then topics. At most six cards in a grid, each titled with what the reader wants to do.
- Card grids use `<Columns cols={n}>`. Hub pages prefer a short list of links with reasons over cards.
- FAQ answers open with the answer in the first sentence and end with one plain line pointing to Help Me. No closing `<Tip>`, no "Back to FAQ" link; the breadcrumb does that.
- No "In this guide", "Overview" or "Introduction" headings, and no summary section that repeats the page.

# Design and styling

The docs wear the shapesSI app look, benchmarked against the OpenAI and Claude developer docs: calm, neutral, type-led, fast to scan. The theme lives in `style.css` (loaded by Mintlify on every page) and the `colors`, `fonts` and `logo` keys of `docs.json`. The source of truth for tokens is shapes-chat `architecture/design-guide/index.html` and `architecture/brand-guide/index.html` (values from `app/globals.css`).

- **Type.** Instrument Sans for everything; JetBrains Mono for code. No Lexend, Inter or system fonts. Page title 30–38px/600 with tight tracking, h2 24px, h3 18px, body 16px at 1.7 line height, muted lede under the title. Sentence case for new headings, buttons and labels.
- **One accent.** The app blue (`#006EFF`, dark-mode links `#60A5FA`) marks links and focus only. Selected sidebar rows, TOC items, tabs and card icons use ink or a neutral fill (foreground at 6–9 %), never the accent. No pink (`#E94DB3` is the retired creator-site theme), no purple glows, no gradients.
- **Neutral surfaces.** Page `#F8F8F8` light / `#191B20` dark, cards white / Graphite with a hairline-plus-soft-shadow (the app's `settings-card`), 12px radius. `style.css` overrides Mintlify's `--gray-*` ramp with neutral grays because Mintlify tints the ramp from the primary color.
- **Brand mark.** The navbar shows the short shapesSI logo lockup: the woven S and I mark next to "shapesSI" in Instrument Sans Medium, with no tile behind it (`logo/shapessi-logo-lockup-{light,dark}.svg`, text outlined to paths because `<img>` SVGs can't load web fonts). The light file has a dark I and text; the dark file has a light I, light text and brighter ribbon colors. The full name is too wide for the navbar: it runs into search on phones and small laptops. Regenerate the files from the brand's logo and font files; don't recolor or redraw the logo.
- **No decorative icons.** Accordions (toggles) have no icons; the title carries the meaning. Never use the Font Awesome `shapes` glyph or emoji as icons; they read as kiddy. Card icons, when used, are monochrome Font Awesome regular and say what the card is about.
- **Navigation.** One sidebar, no tabs. Groups are task-ordered and named in sentence case; every page has a short sentence-case `sidebarTitle` (two to four words). Keep groups to about nine pages; split rather than grow. FAQ lives under Help as collapsible topics, and the navbar carries an **FAQ** link. Retire a page by deleting the file, dropping it from navigation, and redirecting its route in `docs.json` to the closest current page. Move any fact still true into that page first, and retarget inbound links. Don't keep archives in the source: no hidden pages, no `<Visibility for="humans">` comment blocks, no unreferenced images. Git history is the archive.
- **Footer.** One slim row: "Powered by" on the left, the theme switch on the right. `style.css` hides Mintlify's logo-and-links block; don't add footer link columns.
- **Primary CTA.** The navbar **New chat** button is an ink pill (foreground fill, background-colored text), the way frontier docs and the homepage do it.
- **Components.** Prefer prose, tables and Steps over card grids. Card grids use `<Columns>`, not `<CardGroup>`. When cards are right, keep them to short title + one-line description; icons are monochrome Font Awesome regular. Callouts are a neutral card with a colored icon (tip green, info blue, warning amber, danger red), not tinted boxes.
- **Overriding Mintlify.** Target stable hooks (`#navbar`, `#sidebar`, `#content-area`, `#table-of-contents`, `#page-title`, `.callout`, `.card`, `[data-component-part=…]`) instead of generated Tailwind classes. Mintlify's own `!` utilities live in a cascade layer and win over unlayered `!important` (for example, callout links stay the text color); work with them rather than fighting them.
- **Verify visually.** Run `mint dev --no-open`, then check a prose page, a card page, a tabbed page and an FAQ page in light and dark, at desktop (1440px) and phone (390px) widths. Run `mint validate` and `mint broken-links`. Put before/after screenshots in the PR.

## What's new

- Release text is written in the app repository (`content/whats-new`, under its README) and copied here by `scripts/sync-whats-new-from-app-releases.py`. Fix wording there and sync. Edits to `whats-new.mdx` between the release markers are overwritten.
- When a release title changes, add the old title's anchor to `EARLIER_TITLE_ANCHORS` in the script so shared links keep working.
