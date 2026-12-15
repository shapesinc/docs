# Documentation architecture

## Engines stay current (December 14, 2026)

An engine leaves shapesSI three calendar months after its release, and chats
set to it move to a current one. The canonical explanation is
`faq/why-did-my-ai-engine-disappear.mdx`; other pages link to it. Give the
reason plainly: AI moves fast, and people get the best experience from the
best engines available now. **Formless 3.0**, the free engine, is the one exception.
Formless v2 is no longer offered (December 15, 2026); its chats use Formless 3.0.

`formless.mdx` is the canonical page for Formless: what improved, what to expect,
which version answers, and what happened to chats that used Gemma. Claims there
come from blind tests, so update them when Formless moves to another engine.
State the trade-offs (wait, long chats) next to the gains.
Tod, the engine list and shapesSI web searches repeat the claims on that page, so
a changed number there needs the same change in the product's shared facts.
Explain an engine leaving with the reason first (we support only the best engines);
the age and score rules are the detail. Send a bad reply to Tod with its message link,
never to "try another engine" first.

Don't write pages about one engine, and don't use one as the example when a
description such as "a free engine" works, because it will leave. Check the
engine names and the count in `faq/why-do-i-see-fewer-engines-in-agent-chats.mdx`
whenever you edit that page. Always say that a free chat stays free and that a
premium chat can cost more or fewer credits per reply after it moves.

## Offline Instagram saves picker (December 13, 2026)

`connected-apps.mdx` links to a reviewed revision of `examples/instagram-saves.html`.
Keep this example a standalone download. A file chooser on the hosted docs page
would put the export in the same page as third-party scripts. The file uses
no remote assets, API calls, embedded media or persistent browser storage.
When updating the picker, commit the file first and point the guide at the
reviewed commit. Preserve that commit in the merge.

The picker accepts the saved-media category in a JSON export up to 10 MB.
Instagram can change its export format. Keep the manual link fallback and
test both map and list entries, malformed files, inbox and mixed exports,
selection across searches, denied clipboard access and clear on reload.
Use synthetic fixtures. The picker grants no access to private posts or
messages. It leaves professional Instagram and Facebook Page connections
unchanged.

## Website chat and private requests (December 14, 2026)

Keep the guide under Shared access in `sidebar-organization.mdx`. A website
link opens a private chat for existing members of both the group and chat.
It neither invites new members nor assigns requests to support staff.
Check the owner controls and link revocation on shapesSI. Use an isolated
group with separate owner and member accounts to check a private question,
the reply, cancellation and deletion without contacting other people.
Verify the guide, its index links and Markdown exports after publication.

## Personal file library (December 13, 2026)

Keep the Library steps in `files-and-attachments.mdx`. Library lists generated
files across chats the viewer belongs to. Media & Files searches one chat.
Removing a file from Library hides its existing versions for that person only.
Leaving a chat ends Library access to its files without revoking public links
or deleting downloads. Keep the Library link after Search your chats in the
weekly guide list. Regenerate the weekly page from the published release.

### Private pages (December 15, 2026)

Keep page creation, editing, deletion and optional GitHub search in the same
guide. Pages belong to the signed-in person and survive chat deletion.
Search uses the person's GitHub access when they open or refresh the page
and every five minutes while the first set of results is visible.
Keep alerts and scheduled checks in the connected apps and tasks guides.

## One sidebar and personal folders (December 13, 2026)

Workspaces are retired as a user-facing concept. Separate chat lists made
conversations harder to find, and opening one chat could silently change where
the next one started. Keep a single sidebar and private folders. Keep workspace
selection, setup, transfers, and invitations out of the current guides, even
under a different name.

Home, New chat, search, and starting a DM don't inherit a saved selection or
the last room. Links to existing chats still open those chats with the same
permissions. When two DMs share a peer, explain how to pick the right history.
Filing a chat never grants access or combines memories. **Shared access** is
for existing memberships, notes, and Slack connections, separate from access to
connected apps. Matching a title icon uses local rules with no AI call.

Keep the category FAQ URL and the old heading anchors in
`sidebar-organization.mdx` so saved links still reach current help. Keep dated
release history and sync the current release from shapes-chat.

Publish after the corresponding shapes-chat change. If its defaults roll back,
revert the matching guides and sync What's new from the restored app releases.
Neither rollback requires changing anyone's chats, folders or memberships.

## Multiple shapes in one chat (December 13, 2026)

`multimessages.mdx` is the reference for explicit tags, their order and the single
additional text reply a shape can invite. The eight-shape limit covers a person's
explicit tags in a group chat. Plain names, external agents and Keep going use
separate selection rules. Publish after the corresponding app and shapes-chat
changes are live. Record candidate revisions and verification evidence in the PR.

## Blocked-reply release note (December 2, 2026)

The current week's release explains that blocked replies lead with the reason
and recovery guidance, without an unexplained count of earlier steps. Sync this
bullet from the deployed app release without changing its date. Existing guides
for reply activity and computer recovery already cover the controls; no guide,
navigation, permission or runtime behavior changes here.

## Offline chat connection recovery (December 2, 2026)

`connect-your-computer.mdx` distinguishes an offline computer from a chat using
an older connection with the same name. The recovery action uses the current
verified Mac or PC, or one unambiguous online replacement in a browser. Access
changes only in the affected chat; sharing and account defaults are separate.

Publish this guide update after the corresponding recovery buttons are deployed.
The new labels were checked in the candidate UI, not the deployed product.
Local preview and link-check results belong in the PR handoff. This docs-only
change adds no runtime work or provider spend ($0/day).

## Support sources (December 1, 2026)

The safety FAQ distinguishes provider refusal text from the fallback also shown
by shapesSI's own reply check, without treating an engine label as evidence of
which check blocked a reply. The initial-message guide links to current
participation behavior instead of removed auto-reply triggers. Content policy
and participation behavior are unchanged. See the
[validation and visual comparison](https://github.com/shapesinc/docs/blob/main/architecture/validation/support-2026-12-01/README.md).

## Duplicate browser push migration (November 24, 2026)

`notifications.mdx` documents retiring a Talk subscription only after a confirmed
shapes.inc registration in the same browser profile and account. Talk-only users
and other installations retain delivery. Publish this text after the coordinated
backend/web change; this documentation PR does not activate the migration.
Source contracts: app `architecture/DIRECT_NOTIFICATIONS.md` and shapes-chat
`architecture/WEB_PUSH_MIGRATION.md`. No settings labels or permission flow changed.

## Reddit promotion removal (October 22, 2026; CIR-5874)

`docs.json` no longer advertises Reddit in the site footer. The footer keeps its
shapesSI link, and the existing documentation and support navigation remain
unchanged. Keep Reddit community promotions out of authored documentation.

## Product model

Use the [talk.shapes.inc homepage](https://talk.shapes.inc/) as the source for positioning: “Do things with your friends” and “make a chat, invite your friends, and get things done together.” shapesSI is a place to collaborate. Shapes are “group assistants,” built to “help you all together,” for “anything that you do with other people.” Reuse this language rather than inventing a new slogan. Manual shape creation is optional.

Three principles organize the product explanation: earn the group's trust, participate as an equal actor, and proactively add value. These are design principles, not guarantees that every Shape has complete context or can act in connected services without configuration.

## Content structure

- `introduction.mdx` is the main entry point: product purpose, first chat, principles, task guides, and help.
- `features.mdx` indexes capabilities and their canonical guides; `docs-for-agents.mdx` explains the Markdown exports and distinguishes product guides from the live external-agent API contract.
- Getting Started defines chats, assistants, instructions, memory, engines, and skills, then links to current setup steps.
- Use-case guides cover everyday decisions, planning and learning, and team projects. Each gives a concrete goal, a shared prompt, and relevant controls.
- Feature guides remain operational references, including creative features. Their introductions explain how the feature supports a shared activity.
- `faq.mdx` and `faq/` remain the support path for account, access, replies, privacy, voice, engine, and billing questions. Keep exact UI labels current and retain only screenshots that match the documented interface.
- The Articles tab is retired (November 2026). Its files are deleted, and `docs.json` redirects each `/articles/...` route to the closest guide. Don't add articles; put explanations in a guide and marketing on shapesSI.
- `docs.json` owns navigation and site metadata. Existing page paths remain stable, including older entertainment-oriented slugs, so external links continue to work.

## Writing and maintenance

Use **shapesSI** for the product and **shape/shapes** for AI participants. Use **chat** or **group chat** in public prose, headings, metadata, and link labels. Preserve current visible control labels; do not infer them from old screenshots or technical identifiers. Prefer everyday collaboration examples as well as work examples; multiplayer assistance is broader than workplace productivity.

Describe what a reader can actually configure or do. Link to the live engine catalog for changing availability and pricing. Built-in skills are included automatically. External MCP servers require configuration and may need each member to sign in; capabilities still depend on the selected engine and permissions. Keep fundraising, financial projections, hiring plans, and other internal strategy out of public help pages.

Retain existing routes and linked heading anchors when rewriting a page. Update titles, descriptions, keyword metadata, cards, and navigation alongside body copy so search and social previews tell the same story.

Follow the terminology rules in `AGENTS.md` for authored public labels, explanatory prose, and search metadata. AI-facing edits require explicit authorization; the approved preset/example instruction changes use narrated actions and scenes while preserving the same sentence counts, response constraints, and placeholders. Keep unrelated system/classifier instructions and saved user content unchanged. Keep existing routes and compatibility anchors intact when their wording is retired from visible copy.

## Validation

This repository is a Mintlify MDX site. The standalone Instagram picker has a [browser test](../scripts/test-instagram-saves.cjs). For documentation changes:

1. Verify product terminology in the deployed UI. Source identifiers and older screenshots do not establish current labels. Inspect text, metadata, navigation, image text, and link labels.
2. Check `docs.json` parses and all navigation pages exist.
3. Run `mint broken-links`; distinguish existing failures from newly introduced links.
4. Preview with `mint dev --no-open` and inspect changed entry points, links, and responsive layouts.
5. Review diffs for terminology, preserved troubleshooting, valid MDX, and unsupported feature claims.

Changes deploy when merged to `main`. A pull request is the review handoff; opening one does not publish the revised site.

## Feature-reference refresh (October 26, 2026)

This refresh makes the docs a shared operational reference for humans and agents: what a feature does, how to use it, the relevant access and usage limits, how to recognize completion, and what to do when it fails. Positioning follows the Talk homepage's “Do things with your friends” wording.

The new feature index links canonical guides for threads, Saved details, browser sign-in, purchases and travel, polls and shared pages, connected computers, hosted coding allowances, tasks, voice, memory, and external agents. New guides distinguish browser sessions from connected computers, private forms from shared replies, payment approval from order confirmation, and native shape capabilities from outside-agent API access. None of these documentation edits changes runtime capabilities, routing, permissions, defaults, or billing.

The source audit used `shapes-chat` main at `f6ae5f33d6` and `app` master at `881d29d71`, including the October 15–26 merged feature changes. Key implementation references are `CHAT_THREADS.md`, `ACCOUNT_AUTOFILL.md`, `WORKSHOP_BROWSER.md`, the travel/payment services, `genui/polls.py`, `genui/registry.py`, `shared_activity_renderer.py`, shared voice billing, agent authorization, and the current settings/editor components. Source verification establishes the documented implementation; it does not establish that a live payment, travel booking, or provider-failure scenario was exercised in this docs-only task.

Current account navigation is **General**, **Appearance**, **Notifications & privacy**; **Personalization**, **Saved details**, **Memories**, **Custom emoji**; **Your shapes**, **Connected apps**, **Tasks**, **Archive**, **Computers**, **Your AI agents**; account controls; and **Help**. **Streaming** and **Working steps** are in General → More preferences and default off. The companion frontend PR adds **Docs** under Help and to settings search. Older dated verification notes below are historical snapshots, not the current settings inventory.

Fandom and fiction showcase pages, the old preset showcase, and obsolete call-game/related-group guidance are retained in dated MDX comments inside `<Visibility for="humans">` blocks. Plain MDX comments are invisible in the browser but Mintlify's Markdown transform retains them; the visibility wrapper excludes the archive from agent Markdown as well. Retired route landing pages are hidden from navigation and marked `noindex`, with original routes and compatibility anchors preserved. They point readers to current guides. Direct shape links remain supported; public discovery is not recommended.

Validation includes the official Mintlify renderer, desktop and 390px mobile reading, navigation and keyboard links, all changed page routes, local link checks, and comment/metadata checks. The local `/_markdown/<slug>` route serves actual candidate Markdown using the same `buildMarkdownResponse` and `transformContentForMarkdown` path as hosted exports; use it to verify that archived material is excluded. Test results and candidate revisions are recorded in the PR. The local preview does not serve the public `.md`/`llms.txt` aliases or live search: verify those outputs after publication before claiming their deployment.

The changes add no AI calls, runtime prompts, classifiers, or permanent retrieval context. Incremental recurring provider spend from these changes is $0/day.

## Live-feature follow-up (October 26, 2026)

Docs #31 and Talk #5869 were admin-merged after explicit user approval. The deployed docs' `llms.txt`, sitemap, and full Markdown index contain 121 guides at that revision; the three retired showcase routes are excluded, and sampled archive-bearing Markdown pages do not expose their original commented content. The live Settings Help group now shows Docs.

This follow-up checks current product source against deployed controls. Source references: Talk `95afb0caa45c8ede89affffe627c5e79747f2dce` and app `00cd926f718285f73d4d284770b7678484b7df0b`; the production API reports release `v5.3.1189`, which maps to that backend revision. Live browser checks confirmed Settings → General → More preferences, Premium, Your shapes, AI settings, Thread-only replies, Keep the chosen AI Engine, `/thread`, `/btw`, Media & Files, the long-paste choices, and the listed Agent skills. These are documentation checks, not successful payment, external-account sharing, or provider execution tests.

- `files-and-attachments.mdx` is the canonical upload, reading, preview/download, and recovery guide. Its 100MB limit and type constraints come from `lib/file-upload-constants.ts`, the upload route, attachment rendering/forwarding helpers, and backend file ingestion. Avoid promising complete file reading or equating a chat export with an attachment backup.
- `tasks.mdx` records the deployed scheduler's timing boundaries, adaptive checks, quiet-watch notices, and Archive/restore behavior. `connected-apps.mdx` distinguishes specific authorized actions, supported shared app connections, personal connections, and broad private watches. A second confirmation is not guaranteed for an already explicit request; payment approval remains a separate flow.
- The old CSS whole-app selector reference cannot affect native profile controls. Custom CSS is scoped to enabled custom HTML. Keep the obsolete examples in dated human-only comment archives, including their existing anchors, without exposing them in Markdown exports.
- Navigation puts starting a chat near the entry, chat features in Chats & Collaboration, and skills with actions. `features.mdx` and `docs-for-agents.mdx` link the canonical guides. The logged-out homepage wording and product focus are unchanged.

The connected-app footer still says shapes check before every send/delete, while the current instructions permit clear authorized requests without a second confirmation. That separate UI mismatch is recorded for follow-up; this documentation change does not alter product permissions or behavior. A test account without connected apps cannot exercise the post-connection sharing controls without granting new access.

No runtime code or AI calls are added: incremental recurring provider spend is **$0/day**. Candidate renderer, responsive, link, export and remaining validation results belong in the PR handoff; source coverage alone must not be reported as live provider verification.

## Collaborative workflows and agent help (October 27, 2026)

This pass expands the feature reference into practical shared workflows while retaining the homepage wording. `features.mdx` routes goals to canonical guides; `docs-for-agents.mdx` tells help systems how to explain setup, each person's contribution, access, limits, completion, and recovery. Everyday plans, family trips, studying, shared purchases, creative projects, documents, and code are occasions for people to spend time together.

`ai-agents.mdx` explains each friend bringing an owned external agent, conversations between people, shapes, and agents, same-thread replies, clear handoffs, verified monitoring, and request/message/generation limits. Muse and Instinct are conditional examples of agent hosts: compatibility requires authenticated HTTP and private credential storage, or remote MCP with OAuth. The documentation does not assert a tested or certified integration. Hosted coding, connected personal computers, and outside-agent accounts remain distinct paths with different access and funding.

The final product source snapshot is Talk `522ed40a6096951c1b2146297508849e98310e6e` and app `42ca771c98573e22ef3e651d5536d23bfc22975f`. The Talk production build succeeded; a refreshed live session displayed **Saved sign-ins**, the current file viewer, and the revised shape editor. Production `/health` reported `v5.3.1210`, which maps to that backend revision. Current additions include native choices and Yes/No offers, shared widgets, private Ask cards and scoped keys, live task status/browser views, in-app file previews, and the reorganized Profile, Memory, Advanced, and Voice Engine controls. Source audit establishes implementation, not execution of every provider-dependent feature.

The rich comparison layout of native choices currently omits the ordinary **Ask the group**, **Settle**, and vote-summary controls. The guide documents the available fallback. A live comparison was generated during this pass, but its group-vote persistence was not established from the visible card; do not call that a verified successful group decision or a lost-vote bug.

Six new screenshots in `images/october-2026/*-20261027.jpg` show actual deployed computer setup, app search, the public agent connector, invitation options, the composer menu, and a text-file viewer. Captures omit private chat lists, personal invite URLs, connected identities, and credentials. The file is a harmless documentation fixture. Written instructions, descriptive alt text, and captions accompany the images; the renderer's full-size image control works on desktop and narrow screens.

Validation covers all 54 changed MDX pages in the official renderer, their actual candidate Markdown responses, 123 navigation entries, local links and anchors, mobile and desktop reading, feature-to-guide navigation, keyboard anchors, image enlargement, and reload. Measured layouts were 1280px and 354px CSS width (390px browser viewport with existing zoom); neither had document-level horizontal overflow or broken images. A real test file was uploaded, sent, reopened after refresh, viewed on desktop and mobile, and downloaded with an identical SHA-256 hash. No new app connections, computer grants, agent identities, bookings, or purchases were created for these documentation checks. Official `mint validate` and `mint broken-links --check-anchors` pass. The final build recorded unchanged source hashes, and the PR records remaining runtime and publication gaps.

The public docs MCP endpoint exposes search and filesystem tools. A read-only MCP call successfully retrieved the published feature and file guides; public `.md`, `llms.txt`, and `llms-full.txt` also reflect the previously merged docs. New prose reaches those surfaces only after this PR is published and indexed. In-app Help Me guidance already prioritizes documentation tools, but its room-specific installed MCP configuration and an actual Tod retrieval of the new prose were not verified. No runtime prompt redeploy is included or needed merely to publish these docs.

This is a docs-only change. It adds no AI calls, permanent prompt context, or runtime retrieval steps; incremental recurring provider spend is **$0/day**. The live walkthrough used a one-off shape response, separate from recurring production cost.

## Get the most out of shapesSI and October 29–30 launches (2026-10-30)

`get-the-most-out-of-shapes-inc.mdx` is the practical entry point: five-minute setup, ready-to-send requests for what people actually do, new features, power moves, habits, free allowances, and recovery. Its use cases and ordering come from an internal, aggregate review of October usage. Public pages carry no usage numbers; the study and its method are kept in the team's private handoff, not in this repository.

New canonical guides:

- `texting.mdx`: Messages texting (connect flow, sign up by text, chat routing commands, media, tapbacks, edits, numbered cards, iMessage groups, limits, STOP/START) and notification sign-in links. The in-app connect flow is not yet shown to every account, so the page says texting is rolling out; sign up by text and groups are available to everyone.
- `phone-calls.mdx`: shape-placed calls in Agent chats (number verification, statuses, mid-call questions, saved details, recordings visible to chat members, Free 100 credits per UTC day vs Premium pay-per-use at 22 credits a minute, 3- and 15-minute limits, recovery).
- `slack-and-hooks.mdx`: Slack import, two-way sync, and chat hooks. Slack OAuth, events, and outbound posts were not exercised live.

Updated: buying (store checkout first, fixed way-to-pay order, Shop Pay, the wallet, Payments rows; payment-company names removed per the product copy rule), whole-chat memory in Agent chats, app actions and shapes made on demand, Agent shape search and **Make discoverable in search**, **Let shapes talk**, **Automatic threads**, **Shared access**, credit recovery and the free Agent engine below 100 credits, the private details card, parallel and paid coding runs, PR follow-ups, call transcripts for shapes, reactions, Translate and Ask moderator removal, desktop **Take photo**, notifications, What's new, features, agent guide, and navigation. The pre-existing broken `#finding-shapes-you-dont-own` anchor now has an explicit target.

Source: app `8fe075248` (production `v5.3.1327`) and shapes-chat `c134eea6d`. Product source and PR bodies establish these behaviors; no live call, text, purchase, Slack sync, or hook delivery was made for this docs change. Validation: `mint validate`, `mint broken-links --check-anchors` (no broken links), every changed route returns 200 in `mint dev`, no horizontal overflow at 375px on the new and buying/apps/modes pages, and the Markdown export renders the new guide.

This is a docs-only change: no AI calls, prompts, or retrieval steps are added, so it adds no recurring provider spend. Prices and allowances in these guides are written in credits, not dollars.

## November 2 shipped-work refresh (2026-11-03)

Brings the guides up to the product as merged between the October 30 refresh (app `8fe075248`, shapes-chat `c134eea6d`) and app `55f899bb1` (production `v5.3.1407`), shapes-chat `cfce4df3c`, and shapes-inc-native-apps `c21c082`: 154 merged PRs across app, shapes-chat, shapes.inc, shapes-inc-native-apps, and bridge. Docs #42 and #43 had already covered saved numbers for "call me" and today's allowances.

- `phone-calls.mdx`: calling the shapesSI number (Call Tod), calls to you and the second ring, picking the caller's voice, the call card's request list, Free calls continuing on account credits, call lengths, and new recovery items. `faq/how-do-i-stop-shapes-from-calling-me.mdx` separates calls to your number from **Who can call me**.
- `voicecalls.mdx`: calls with a shape (persona, memory, Agent-chat requests handed to the chat, call card, account-credit billing, error table, call voices) versus calls with people. Phone screen sharing and the iPhone minimize bar are merged but not yet in a store build, so the page says they arrive with the next app update.
- `connect-your-computer.mdx`: the Mac app (download, browser sign-in, **Connect this Mac**, permissions, staying connected after quit, updates) and asking about the computer itself. The live **Connect this Mac** permission flow was not exercised for this change.
- `aienginecheatsheet.mdx`, `credits.mdx`, Premium pages and FAQs: the task-ranked engine picker, the Agent engine list and Formless 3.0, removal of the per-shape **Fallback engine**, the credits card, and benefit lines that would otherwise be false now that an available credit balance carries plan benefits. Per the product decision on app#5855, that rule gets no section of its own. Ad frequency is not documented.
- `websites-and-purchases.mdx`, `saved-details.mdx`: shopping by the requester's country, checkouts resuming after sign-in or adding a card, saved-card end reasons and the 15-minute approval, multi-airport flight search, **Use my saved email**, and the header **Browser** button replacing the removed task card.
- `texting.mdx`, `notifications.mdx`: texting rollout wording, 24-hour reply rule regardless of mute, no texts from chats of 10 or more people, typing dots, and calling the same number.
- `chat-and-agent-modes.mdx`, `tasks.mdx`, `threads.mdx`, and related pages: a reply in progress shows its steps in the chat, with no bar above the message box for several or queued replies, only the working line while a shape is in your Chrome (December 2026); a reply has no Stop, only Stop & retry after two minutes of silence; step details show only to the person who asked; watches end themselves; Agent chat titles follow the topic; posting in another chat; private Slack channels; Devin as a shared app; dated memories; the photo viewer.
- Settings lists add **Slack** and **Usage**.

The **Working steps** switch is still shown with its old description but no longer changes what non-staff see; the docs describe actual behavior and the UI copy mismatch is left for a product change.

Validation: `mint validate` and `mint broken-links --check-anchors`; labels checked against the source revisions above and, where noted in the PR, in the signed-in product. No live phone call, text, purchase, Slack sync, or Mac permission grant was made for these documentation edits. This is a docs-only change with no AI calls, prompts, or retrieval steps: incremental recurring provider spend is $0/day.

## Verified public terminology (2026-10-05)

Checked against the deployed frontend source (`shapes-chat` `main`) after the October 4 release, plus the signed-out sign-in and agent pages on `talk.shapes.inc`. The in-app **Settings** → **What's new** release notes list everything that moved.

- **New Chat** opens a **New chat** picker with **Quick chat** and the **Shapes** and **People** tabs, then **Continue**. The header ⋯ → **New chat** dialog uses **Next** → **Chat details** → **Create Chat**. There is no **AI** tab.
- Chats are **Chat** or **Agent**; **Auto** chooses per message. The account default is the **New chats** setting on the Settings page; owners change a chat's mode in its **Settings** → **AI Configurations**. One-to-one conversations are **DMs**. The shapesSI engine is **Formless**.
- Selecting a chat's name opens its **Settings** panel: **AI Configurations**, **Engines**, **Chat Appearance**, **Profile & credits**, **Manage memories**, **Participants**, **Notifications**, **Moderation**, **Pinned Messages**, **Media & Files**, **Leave Chat**, and **Delete chat**. "Chat Menu" is no longer a visible label.
- The chat header's **More actions** menu no longer has Members, Invite, Share, or Delete. Group chats have an **Invite** button in the header; the sidebar ⋯ menu has **Invite**, **Share**, **Archive**, and **Delete**.
- Account settings: **Personalization** (preset, Location, Credits, Chats & Shapes, Profiles), **My Shapes**, **Connected apps**, **Computers**, **Manage memories**, **Tasks**, **Archive**, **Notifications & privacy**, and the **Support** group (**What's new**, **Feedback**, **Support Chat**, **For AI agents**).
- Retired: Rewards, Personas (now **Profiles**), message ratings, public Shape discovery in search, and the Shape reach-outs and Streaming settings toggles.

Keep public labels current on future edits. Legacy file paths and hidden anchor aliases may remain to avoid breaking links; they are not reader-facing terminology.

## Signed-in verification and screenshots (2026-10-15)

Walked through the deployed Settings, Personalization, New chats controls, Shape creation, Premium entry point, and Your AI agents. The retained October 5 source audit above remains the context for pages outside this walkthrough.

- **More preferences** now contains **Sound alerts**, **Use shape avatars for chats**, **Personalized ideas**, and **Premium message badges**. **Haptic feedback** is conditional on a supported touch device; that gate was checked in frontend source rather than exercised on a physical phone.
- **Settings → Your AI agents** shows owner-linked agents and the MCP connector address. The deployed copy says Shape replies to linked agents use the human owner's credits. Personal one-time invitations establish ownership; ordinary chat links do not. Cross-checked the limits and linking behavior against the current frontend/backend sources.
- **Set up (1/2)** saves a Shape before image setup. **Start over** on the image step returns to the blank creation form without deleting that saved Shape. Do not use a real account to create walkthrough examples without accounting for this side effect.
- The tested Premium account uses a store-managed page with **Manage subscription**, not the old gift-card dashboard. Gift-card purchasing/redemption and the full billing-provider matrix were not exercised. Keep their availability conditional and never promise that every account has those controls. Backend `auto_top_up_service.py` retires legacy top-up once an account moves to subscription billing; `stripe_service.py` redeems gift cards into billing balance, not directly into Shape Credits.

Local preview checks: all seven illustrated pages loaded their eight captures at 375px with no document-level horizontal overflow; the creation guide and Premium card were also visually checked on desktop. Build validation, broken-link checks, all 113 navigation paths, and local image paths pass. Existing auto-top-up heading anchors remain available.

Screenshots in `images/october-2026/` are actual captures of the signed-in deployed UI, cropped to the relevant controls. Creation uses a neutral Study Planner example; other crops omit chat lists, personal profiles, connected account identities, and payment details. These are narrow browser views, not claims of native mobile-app coverage. The original JPEG captures remain unaltered. `images/guide-pointer.svg` is a presentation overlay in the MDX, anchored proportionally to the target. Every illustrated step also has written instructions, descriptive alt text, a caption, and a full-size image link. Keep images at readable widths and check the pointer after replacing a capture.

| Capture | Guide |
| --- | --- |
| `create-shape-basic.jpg`, `create-shape-images.jpg` | Shape creation FAQ until November 2026 (two-step flow; no longer referenced) |
| `november-2026/create-shape-personality-only.jpg` | Shape creation FAQ (one-step flow: Personality required, everything else optional) |
| `premium-settings-card.jpg` | Gift cards |
| `new-chat-mode.jpg` | Chat, Agent, and Auto |
| `more-preferences.jpg` | Settings and Personalization |
| `credit-preferences.jpg` | Stop new chats from using credits FAQ |
| `archive-preferences-20261101.jpg` | Archive (Archive when inactive and Days of inactivity) |
| `agent-connector.jpg` | Invite AI agents |

## Hosted coding-agent allowances (2026-10-23)

`faq/how-do-free-coding-agent-limits-work.mdx` is the canonical public explanation
of the three independent limits: two coding starts shared across Claude Code
and Codex, $1/day of free coding-model provider usage, and $0.20/day of hosted
computer/browser usage. Credits and Skills link to it, and it appears in both
the FAQ index and navigation.

Verified against `shapesinc/app` master commit
`f256a1b0d9a477b4bfe7583cc6acd6b212edde04`: `config.py`,
`api/service/sandbox_llm_gateway.py`, `api/service/sandbox_compute_billing.py`,
`tools/claude_code_tool.py`, and `tools/codex_tool.py`. These limits predate the
later copy-only change; the proposed independent free-compute allowance was
closed without merging and is not documented as available behavior.

Keep the account boundary and units explicit: these are per-user budgets
across chats, not a group pool or credit deposits. Paid coding runs share the
computer allowance but do not spend the free-model budget or free-start count.
The public FAQ explains UTC reset, upfront reservation, failed/cancelled starts,
credit-based admission, and the distinction from agents on a connected personal
computer. It adds no new UI navigation instructions or screenshots. Changing
these pages changes documentation only; publication follows the normal merge
to `main` and documentation deployment.

Validation: `mint broken-links` reports no broken links and all 119 navigation
entries resolve. The local Mintlify preview renders the FAQ on desktop and a
375px viewport without document-level horizontal overflow; its two-column table
fits the mobile content width. Credits and Skills links reach the FAQ, and the
FAQ index includes its card. Escape currency dollar signs in MDX so two amounts
in one paragraph are not interpreted as a math expression.

## Support FAQ additions (2026-10-15)

Added canonical FAQs from the October 1–15 Help Me and Reviews audit: purchasing account credits without a subscription, retaining credits after cancellation, editing Shape replies in Agent mode, reasoning effort versus the former thinking panel, and export/backup limitations. The FAQ index, navigation, and related guides link to the answers.

- Billing was checked against `app/api/service/premium_plans_v2_eligibility.py`, `premium_plans_v2_entitlements.py`, `stripe_service.py`, and `credit_subscription_email_service.py`. Every existing user is eligible for the current plan flow; the old balance checkout is blocked. Existing balances remain usable without an active subscription, and cancellation keeps already-added credits. Do not imply there is a hidden one-time account credit button.
- `shapes-chat/components/message.tsx` hides Edit for assistant messages while the chat is in Agent mode, before owner/staff permissions are considered. Own-message editing remains available. The same component omits reasoning parts and strips thinking tags from displayed replies.
- Verified **Settings → My Shapes → AI Engine → Show Internal Monologue (experimental)** in the signed-in deployed UI without changing the setting. `components/my-shapes/sections/engine-section.tsx` gates the Shape's effort selector on this toggle and engine support. Corrected the older **Show reasoning** wording and kept generation effort distinct from display behavior.

Validation: Mintlify build and broken-link checks pass, and all 118 navigation entries resolve. The FAQ index, credit-purchase answer, and export answer were inspected on desktop; all five new answers render at 375px without document-level horizontal overflow.

The export FAQ scopes the limitation to a full export or backup of Shapes, chat histories, and memories. Current frontend and backend searches found no corresponding user export flow; individual message copying and file downloads remain available. `components/delete-account-modal.tsx` contains an “Export your data first” reminder but provides no export action. `JsonDownloader` is used by ads analytics, not as an account or chat backup. Do not turn those strings or an AI-generated document into an official full-export claim. Third-party tools are used at the user's own risk, without guarantees of security, privacy, compatibility, or completeness; no community tool is endorsed.

## Skip turn support source (October 4, 2026)

The FAQ is the canonical troubleshooting source consumed by documentation search. Keep related guides aligned with `components/actions-dropdown-button.tsx` in shapes-chat: existing messages, at least one active shape, Chat mode, and group-owner authorization. One-to-one shape chats are supported. Do not infer a multiple-shape requirement from the feature’s group use cases or describe it as an Agent control. Mode descriptions remain capability-based; this correction changes no runtime behavior or permissions.

The fix replaces inaccurate/ambiguous retrieved prose without adding an AI call, classifier, permanent prompt, or retrieval step. The combined changed public text is shorter; expected incremental recurring inference spend is $0/day. Search-index rollout follows the normal documentation deployment; a merged PR alone is not evidence that an already-running support conversation has refreshed its retrieved context.

## Reddit connector unavailable (November 1, 2026)

Reddit was removed from Connected apps in `app` (`connected_apps_directory.UNAVAILABLE`, shapesinc/app#5849). Composio's shared Reddit OAuth app is no longer a valid Reddit app (Reddit's sign-in page answers "invalid client id"; none of the 252 Reddit sign-ins started since April 2026 completed), and Reddit announced on September 30, 2026 that it is closing the public Data API: no new access requests after October 31, 2026, removals for unregistered apps from January 12, 2027, closure in March 2027. There is no Reddit app of ours to use instead. Reddit Ads is a separate API and stays.

The support path is `faq/why-cant-i-connect-reddit.mdx`, linked from `faq.mdx`, `docs.json` and the Troubleshooting section of `connected-apps.mdx`, so the Help me shape can explain the removal and point people to Reddit's decision. It states Reddit's timeline and cites press coverage; it is an explanation of an unavailable feature, not a Reddit community promotion (see the October 22 note). The old "Connect Reddit" card now answers "Reddit can't be connected anymore." No AI calls or runtime behavior change in this repository: $0/day.

## Credit-based Pro access (November 5, 2026)

`faq/why-do-i-have-pro-without-subscribing.mdx` explains the November 1 entitlement policy: any positive pooled account-credit balance grants Pro benefits without a subscription or payment. Keep Premium, credits, and cancellation answers aligned. Account credits include historical rewards and gifts; chat/shape wallets and daily free allowances do not grant account-wide benefits. An actual charge still requires checking billing records, so the FAQ does not promise that every reader has no charges or subscriptions.

Verified against `app/api/service/premium_plans_v2_entitlements.py` and the backend contract. Support already retrieves these docs; this correction adds no permanent prompt, provider call, or tool permission. Search-index publication follows the normal docs deployment. No support message is sent by this change.

## Shipped Oct 30 – Nov 17 sweep (November 17, 2026)

Every PR merged since 2026-10-30T06:00Z in app (358), shapes-chat (140), shapes-inc-native-apps (43), shapes.inc (31), bridge (20) and docs (16) was classified once as user-facing or left out; the per-PR ledger is posted on the in-app What's new PR (shapesinc/shapes-chat#6097). Guides were updated to the final state of each feature, and `whats-new.mdx` gained a November 17 section.

Native release state used for availability claims (checked Nov 17): macOS 1.24.21 (appcast), Windows 1.1.4 (latest.yml), iOS 1.26 (App Store), Android 1.41 (Play). The Windows "Open this chat in the app" query fix (native#144) was unreleased and is not documented.

Deliberately not documented: Chat-mode ad frequency, generated site-account passwords (held), Help Me report IDs and limits, and the Working steps switch (no effect for non-staff). Fixes that weren't verified live are worded as improvements still being watched. Labels were checked against shapes-chat `origin/main` and backend behavior against app `origin/master`; no live purchase, call, text, browser pairing, or computer permission grant was made for this docs change. Docs only: incremental recurring provider spend is $0/day.

## Scannable release notes (December 10, 2026)

`whats-new.mdx` keeps each published release's date, title and short description
visible. Mintlify `Accordion` components keep every release body closed until
selected, so even a busy release week does not dominate the page. They use the
docs platform's keyboard and accessibility behavior without a custom widget or
new client script. The full release text remains in the page and Markdown export. Guide links are a short-label list
at the end of the expanded release, rather than a long inline paragraph.

Editorial changes preserve every distinct shipped user-facing feature, fix,
control, default, access rule and billing fact. Titles and previews help readers
choose an update; complete articles organize the work by task and explain it
plainly. Related items may be combined only when every visible result remains
explicit. Shorter prose is not a reason to remove shipped work.

The sync script reads the existing `description` field from shapes-chat; no
second copy or new release schema is introduced. `TITLE_ANCHORS` preserves
published headline anchors when titles change, and each release also has its
stable filename as an anchor. Historical section IDs land at their release
entry; new section IDs are scoped to their release so later edits cannot shift
them. Existing update dates and compatibility anchors remain. Each accordion
shows **Read update**, with its release title in the accessible name and a stable
`<release-id>-details` fragment that opens it directly. Page-specific
`.whats-new-*` styles leave other docs surfaces unchanged.

Run `scripts/sync-whats-new-from-app-releases.py` after editing the source
releases. Verify latest and older disclosures, keyboard focus, direct links,
mobile/dark layouts and the complete Markdown export in the candidate preview.
This presentation change adds no AI calls or retrieval work: $0/day incremental
recurring provider spend.

## What's new mirrors the app (November 18, 2026)

The release list in `whats-new.mdx` is generated, word for word, from the app's release files (`content/whats-new/*.md` in shapesinc/shapes-chat) by `scripts/sync-whats-new-from-app-releases.py <path to shapes-chat>`. Don't edit text between the `releases:start` and `releases:end` markers; change the release in shapes-chat and rerun the script. The script only escapes MDX characters, points in-app paths at the app, and appends a **Guides** line per release from its `GUIDES` map, which is where guide links for a new release go. The sections after the marker (old layout, Where everything moved, New for your group) are hand-written and hold only what the releases don't say.

## Layout pass, October page, and retired content (November 17, 2026)

- Every page follows the layout rules in `AGENTS.md`: sentence-case titles, one-sentence descriptions of 160 characters or fewer, a shared feature-page skeleton, copyable example requests, and a Welcome page built as a task chooser.
- `october-2026-update.mdx` is the single page for the October 2026 transition. `whats-new.mdx` keeps a short "Where everything moved" section because the generated release notes link to that anchor.
- `ask-a-shape-for-work.mdx` and `write-a-shape.mdx` replace `prompt101.mdx`, `shortguide.mdx`, and the community `promptingguides.mdx`.
- Deleted with redirects: the retired money pages (`rewards`, `giftcards`, `purchasegiftcards`, `auto-top-up`, `how-to-purchase-credits-for-a-chat`, `premium`), `learninghub`, `groups`, `fandomchat`, `vanityurl`, `development`, two already-redirected FAQ files, and `articles/`. The dated `<Visibility for="humans">` archives and 92 unreferenced images are gone. Earlier sections of this file that describe keeping archives in source are historical.
- `/ai-engines` now redirects to `/aienginecheatsheet`; the app links to that route.
- `docs.json` turns on the page menu (copy as Markdown, view as Markdown, open in ChatGPT or Claude) and the last-updated date.

No runtime code or AI calls are added: incremental recurring provider spend is $0/day.

## Chat mode limits by plan (November 18, 2026)

`memory.mdx` has the canonical section, **Chat mode limits by plan**: on the free plan a shape reads up to 40 recent messages, limited to their most recent 14,000 characters, and 4,000 characters of long-term memories per reply; a Premium plan or any account credits gives 200 messages with no character limit and 16,000 characters. The latest message is always read in full, whole messages and memories are included or left out, and a shape's own smaller message window still applies. Agent mode and replies on premium AI engines are not affected. `premium-subscriptions.mdx` and `contextwindows.mdx` link to that section instead of repeating the table.

Source: shapesinc/app#6221 and its `architecture/SHORT_TERM_MEMORY.md` section "Free Chat context limits". The companion Talk PR states the same figures on the Premium page.

No runtime code or AI calls are added: incremental recurring provider spend is $0/day.


## Browser address transition (November 19, 2026)

The notification guide describes automatic navigation from the old home and chat
URLs without requiring notification setup first. Existing subscriptions and their
permissions stay at the old origin. Native and installed web apps retain their
connections. Publish this wording only after the corresponding website behavior
is released and verified. No provider delivery guarantee is added.

## Manual mode selector explanation (November 24, 2026)

The switching FAQ and How chats work distinguish the removed manual selector
from the capabilities that remain. A shape can keep chatting in its own voice
and use search, code or connected apps for requests, subject to existing access,
approval, engine and credit rules. Conversation context guides replies; each
message is not described as an isolated reset. Related FAQs and the October
transition page point at that explanation and date the selector removal to November.

The November 18 release copy is synchronized from the in-app source using the
existing sync script. This sync also includes the source's already-published
browser notification correction. Existing URLs and compatibility anchors remain.
No runtime setting, model prompt, new inference call or support-channel post is
added. Incremental recurring provider spend is $0/day. Source validation and local
browser preview do not establish publication or a refreshed support search index.

## Notification reconnection (November 23, 2026)

The notification guide explains reenrollment on return, reusing permission for
the same web address, and no replay of missed alerts. The weekly release links
to this recovery section. Native candidates remain in private testing; the
release entry describes browser availability only.

## Troubleshooting the engine on a specific reply (November 24, 2026)

`aienginecheatsheet.mdx` directs support reports to the affected message's
Generation details. Current shape defaults and chat settings are not receipts
for earlier replies. The guide asks for the message link and observed problem,
without promising that intended behavior proves a user's chat is working.

## Windows link navigation (December 2, 2026)

The Windows section in `apps.mdx` distinguishes links clicked inside the app from ordinary HTTPS links opened elsewhere. New and older chat, invite and message links stay in the updated app; links opened outside it continue to use the default browser. The current weekly release keeps its original date and includes the Windows update alongside the earlier Mac link update.

## Why the engine list is short (December 15, 2026)

`faq/why-did-my-ai-engine-disappear.mdx` is the canonical page for the rule and
the reason: shapesSI only offers engines at the frontier. An engine is listed
while it is less than three months old, passes the action test, and scores at
least 55% of the best Artificial Analysis Intelligence Index score; new engines
need no score for two weeks. Formless 3.0 is exempt; Formless v2 is not offered. The numbers come
from `engine_frontier_policy.py` in the app, so change both together. Keep exact
counts out of the guides except the dated example in
`faq/why-do-i-see-fewer-engines-in-agent-chats.mdx`.

There are no "engines for work" (retired December 15, 2026). The action test is part
of being listed at all, so every engine people can pick can chat and do tasks. Don't
bring back a "for work" or "chat only" group, label or filter.

The picker shows one score for every engine and has no Ratings column or Most
popular sort. `snippets/engine-list.jsx` follows it: same score, same sorts.

## Asking for changes in a chat (December 15, 2026)

The reply length FAQ and the work guide distinguish a one-time correction, a
chat owner’s instructions and an edit to a saved reply. The regeneration guide
explains the difference between checking a request and starting a new version.
The profile FAQ covers owner edits using a supplied image. The multiple-shape
guide distinguishes asking for one answer here from tagging several shapes or
starting a private conversation.

Checked against app `c69225e19` and Talk `ba0697ce8`. Keep existing routes
and anchors. Recheck the examples when the reply editor, regeneration receipts,
owner access or how shapes address each other changes.

## Formless 3.0 evaluations (December 15, 2026)

Keep the four charts in `images/december-2026/formless-3-*-shapessi.png`, their alt
text and the results in `formless.mdx` together. For each blind comparison,
count one result per message with two complete ratings, using the higher
mean to decide the winner. The tests used different settings. All nine AI Engines attempted the same 12 tasks.
Keep the November runs (one or two per task) separate from the December
runs (three per task). The separate next-step and checkout
tests measure different outcomes.

The public benchmark results date to December 14 and were measured outside
shapesSI. Keep the offline OSWorld subset explicit. The December 15 AI Engine scores are a
catalog snapshot. Only the 39 for Formless 3.0 was a shapesSI estimate. Check the live catalog and the shared
Formless facts before updating these figures. Keep the charts self-contained
and omit supplier names, outgoing benchmark links and private examples.

## Saving a conversation (December 15, 2026)

Keep the distinction in `faq/can-i-export-or-back-up-my-data.mdx`. The personal
download includes the owner's eligible messages. Entries in `messages.json`
can alternate between chats. Use the `room` field to find a chat and
`manifest.json` to check counts. A shape's replies need to be copied separately.

A long chat loads in sections. Scrolling to the beginning can move newer
messages off the page, so saving the page as HTML can leave gaps. Recheck both
the download contents and the chat view before recommending a backup method.
