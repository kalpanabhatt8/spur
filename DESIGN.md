# Spur UI

Read this before adding a screen. New pages use the same components, tokens, and type as the dashboard. Reference screenshots are for **content only**. Rebuild them with this system.

## Surfaces

- App canvas is `--color-bg-canvas` (`#fcfcfc`). Cards are white (`--color-bg`).
- Cards: `1px solid rgb(22 25 34 / 6%)`, radius `24px`, class pattern `.panel`.
- Sidebar and the home welcome banner sit on `--color-bg-sidebar`.
- Quiet fills use `--color-bg-subtle` or `--color-bg-muted`. Do not invent grays.
- Corners use `corner-shape: squircle` from `global.css`. Do not set a different corner shape.
- Page padding is the shell content padding. Do not add a second page frame unless the screen is a split flow.

## Type

Geist, from `tokens.css` and `type.css`.

- Page title: `h1` (24px, bold, tracking `-0.02em`).
- Section title: `h2` (20px) or 16px semibold when the section sits inside a board, matching Home overview.
- Card title: `h3` (16px semibold).
- Body and button labels: 14px / 20px.
- Meta under a title: 12px, `--color-text-secondary` or `--color-text-tertiary`.
- Big metrics: 32–40px, bold, tracking about `-0.03em`.

Color comes from tokens: `--color-text`, `--color-text-secondary`, `--color-text-tertiary`, `--color-text-brand`.

## Controls

Use `Button` (`src/components/Button`).

- **Primary**: brand blue fill, gradient border, white label. One primary action per cluster.
- **Secondary**: white fill, `--gradient-border-secondary`, label `--color-text-secondary`. Connect, Buy, Invite, range.
- **Ghost**: no border, muted hover. Rare.
- Disabled buttons already have a muted fill. Use `disabled` rather than a fake control.
- Height is 38px, radius `--radius-xl`. A dense row action (channel Connect) may be 32px with the same secondary border treatment.

**Text link** (Check the agent, All healthy, Connect your store): no border, no fill, `--color-text-brand`, 14px medium, underline on hover. This is not a chip and not a button.

**Status chip** (AI Start, Connected, Live): height 20px, padding `0 6px`, radius 40% of 20px, 12px medium.

- Neutral: `--neutral-200` background, `--neutral-800` text.
- Green: `--green-100` background, `--green-600` text.

Chips are status. They are not clickable. A clickable label is a text link.

**Step numbers** use `Step`: current is blue-tinted, upcoming is neutral.

## Layout

- Boards stack sections with a 32px gap. Cards inside a section use 16px.
- Home overview lead is a two-column grid. Worth a look is a wide card plus a stacked pair. Follow that rhythm instead of a flat three-column grid when one card would be sparse.
- Channel rows: 36px mark well, radius 12px, subtle fill, logo 18px, name 14px medium, meta 12px secondary, action on the right.
- Empty states are a single quiet panel: icon well, one sentence title, one line of support, one primary button. No marketing illustration.
- A create flow that takes over the product is a full-viewport screen. Hide the sidebar, top bar, and trial banner. Form on the left, preview flush on the right. The preview is the right half of the page, not a card inside the page.

## Content rules

- Sentence case. “Included in your plan”, not “INCLUDED IN YOUR PLAN”.
- One status per row. Do not repeat a green dot on every line when the header already says the channels are healthy.
- Keep real product names: Unfold, @unfoldpattern, unfoldpattern.com, My AI Agent.

## AI agents flow

State lives on the dashboard, not in the URL.

1. Sidebar **AI agents** with no agent: empty state. **New AI agent** opens the create flow.
2. Home **Start** on “Create your agent” opens the create flow directly.
3. Create flow is a full-screen **Connect your Shopify store** page. Back returns to the empty state or the board. **Connect Shopify** links the store on this page. **Set up manually** is visible and disabled. **Continue** closes the screen and opens the agents board. Home step 1 completes here.
4. The board lists channels and My AI Agent. Website is answered by My AI Agent. Instagram starts as **Connect agent**. Connecting it assigns My AI Agent. Clicking **My AI Agent** opens the agent page.
5. Home step 3 is **Test your agent**. **Send a test** opens that same page. **Test with a contact** is the highlighted action while this step is current. The page is static: tabs, disconnect, and the sandbox do not change data.
6. Home **Connect a channel** for WhatsApp and Messenger is a later page. Do not invent that flow here.
7. The plan includes one agent. **New agent** on the board stays disabled while that agent exists. **Buy an agent** is present and does not open billing yet.

## Do not

- Copy layout, color, or illustration from a reference screenshot.
- Add a new color, radius, or font outside `tokens.css`.
- Make a chip clickable, or turn a text link into a filled button, unless the task says to change that control.
- Build the channel-connect page, Shopify OAuth, or a second agent until that task is explicit.
