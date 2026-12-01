# Fortnite Infinite / $INFS1 — website

A responsive, static, single-page implementation of the supplied visual reference. No build step, framework, API key, external font, wallet connection, or package installation is required.

## Preview

Open `index.html` directly in a browser, or run `python -m http.server 8000` from this folder, then visit http://localhost:8000. HTTPS is recommended for deployment and modern clipboard APIs; a clipboard fallback is included.

## Before publishing

Edit `config.js`:
- `contractAddress`: leave empty until the genuine Ethereum contract is published. Both contract displays update automatically. Copy buttons copy the displayed value, including the prelaunch placeholder.
- `buyUrl`: optional HTTPS swap link; without one, a valid CA activates an official Uniswap swap link. Verify the target chain and pool before launch. No transaction is sent by the site itself.
- `xUrl` and `telegramUrl`: put in your confirmed public links. Until then, buttons report that the community link is coming soon rather than sending visitors to an unverified account.
- `originUrl`: defaults to the official Fortnite homepage; replace with a verified announcement link if desired. The origin artwork opens a real project-origin modal, not a video (no source video was supplied).
- `supply`, `tax`, `ticker`: update to actual published token details. The displayed figures are prelaunch project settings, not on-chain verification.

## Files

`index.html` — semantic content, inline SVG icons, navigation and modal.
`style.css` — responsive visual recreation.
`app.js` — navigation, menu, copy, launch/social links and modal behavior.
`config.js` — project settings.
`assets/` — individually cropped reference art and compressed campaign art.

The reference's ∞ S1 is retained as a visual motif in the hero/header art; functional text uses the selected ticker $INFS1. The original hero is raster artwork and its embedded title is not separately editable; all navigation, buttons, section text, cards and token values are real HTML. Desktop proportions follow the 941px reference, with reflow on mobile. Exact pixel identity is not possible with a responsive reconstruction and the source mockup's baked-in artwork. The design is an unofficial fan-inspired project; no affiliation or licensing is implied. Review rights to any third-party artwork and marks before public commercial use. The roadmap is aspirational; there are no playable games or rewards implemented.
