# Chat widget (bot-sdk): performance & SEO audit

*2026-12-04. Covers `bot-sdk` (`@rhinon/chat` 1.1.1 on both live sites, 1.1.2 local) as embedded on rhinontech.com and www.rhinonlabs.com.*

## Status (2026-12-05)

Done locally; nothing is committed, published or deployed:
- **Item 1 (fonts):** done. `main.tsx` no longer adds Google Fonts to the host page, and the DM Sans `@import` is gone. The widget uses `'Inter', ui-sans-serif, system-ui, …`, so it picks up Inter when the host has it. Test page: no requests to either Google Fonts host, CLS 0.
- **Item 2 (rhinonlabs loader):** done. `rhinonlabs/components/RhinonChat.tsx` now waits for the first interaction or 6 s of idle.
- **Item 3 (mobile cards):** done.
  - At 640 px wide or less, a campaign shows as a one-line teaser beside the launcher; a tap opens the full card, and only then does its image load.
  - The admin campaign editor now uploads animated GIF/WebP uncropped, with a 500 KB cap. The cropper used to flatten them to a PNG.
  - A WebP of the rhinontech mascot (279 KB instead of 982 KB) is ready to upload.
- **Item 7 (heading):** done. The campaign heading is a `<p>`.
- **Item 10 (dead code):** done. `useWebRTC.ts` and the commented-out old credentials are removed.
- **Also fixed:** "first-time visitor" campaigns were nearly impossible to match. The widget marks a visitor as returning 5 s in, before a 12 s trigger fires. First-time vs returning is now decided once per browser session (`utils/visitorTracking.ts`).
- **To reach the live sites:** `npm publish` 1.1.2 (needs your npm login), bump `@rhinon/chat` in both sites, and deploy the backend for script-tag installs (`public/widget/rhinon-chat.js` is rebuilt).
- **Still open:** items 4–6, 8, 9 and 11.

## Verdict

The feedback is right about **performance** and partly right about **SEO**.

- The widget doesn't hurt indexing. Googlebot sees almost none of its text, and it adds no links, no console errors and no bfcache blocker.
- It does hurt the signals Google measures:
  - **page weight:** 5× on rhinontech.com;
  - **layout shift:** CLS tripled on rhinonlabs.com, and the cause is proven;
  - **unused JavaScript:** about 245 KB gzipped on every page view;
  - **an auto-opening card** that covers the main call to action on mobile.
- All four are fixable inside the widget. None needs the sites to drop it.

## How it was measured

- **Live A/B:** headless Chrome with mobile emulation (412×915), CPU slowed 4× and slow 4G (150 ms latency, 1.6 Mbps). Three runs with the widget and three with it blocked, medians shown. "Blocked" means the widget's Next chunk, `api.rhinontech.in` and its Google Fonts request were blocked.
- **Bundle:** webpack rebuilds with each heavy dependency stubbed out, so the minified and gzipped differences are exact.
- **Googlebot view:** the Googlebot-smartphone user agent. The probe read the widget's shadow tree as the rendered page exposes it, then tested back/forward cache by navigating away and back.

| | rhinontech.com: widget off | rhinontech.com: widget on | rhinonlabs.com: widget off | rhinonlabs.com: widget on |
|---|---|---|---|---|
| Page weight | 373 KB | **1,937 KB** | 1,205 KB | 1,526 KB |
| Requests | 21 | **57** | 65 | 87 |
| WebSockets | 0 | 2 | 0 | 2 |
| LCP | 1,628 ms | 1,744 ms | 3,788 ms | 3,772 ms |
| TBT (approximate) | 0 ms | 45 ms | 20 ms | 43 ms |
| CLS | 0 | 0 | 0.019 | **0.058** |

- **rhinontech.com** already defers the widget until the first interaction or 6 s of idle (`rhinontech-site/components/RhinonChat.tsx`). That is why its LCP barely moves.
- **rhinonlabs.com** loads the widget right after hydration (`rhinonlabs/components/RhinonChat.tsx`).
- Lighthouse waits for the network to go quiet, so it records the widget's bytes and requests on both sites.

## Findings

### P0: quick, high impact

**1. The widget's Google Fonts cause layout shift on the host page.** *(proven)*
- **What it does:**
  - `main.tsx` `loadFont()` adds `fonts.googleapis.com/css2?family=Inter…` to the **host** page's `<head>`.
  - `Messenger.scss:15` also `@import`s DM Sans inside the shadow root. Chrome ignores `@font-face` there, so that request is wasted.
- **Effect:** on rhinonlabs.com, which uses Inter through `next/font`, the hero's H1 and CTA block shift twice more as the widget loads.
- **Proof:** blocking only `fonts.googleapis.com`, with the widget still on, brings CLS back to 0.019.
- **Cost:** 3 extra requests and about 95 KB of fonts on rhinontech.com.
- **Fix:**
  - Stop changing the host document.
  - Use a system font stack, or self-host one woff2 under a family name only the widget uses (for example `"RhinonChat Sans"`) from `api.rhinontech.in/widget/assets/` with `font-display: optional`.
  - Delete the DM Sans `@import`.
- **Check:** CLS on rhinonlabs.com equals the widget-off run, and no `fonts.googleapis.com` request comes from the widget.

**2. rhinonlabs.com loads the widget immediately.**
- **Fix:** copy rhinontech-site's loader (first interaction, or idle after 6 s, once per page load). It's a 60-line component.
- **Check:** no `api.rhinontech.in` request and no widget chunk before interaction in the first 6 s.

**3. Auto-opening cards cover the main CTA on mobile, and one of them is a 960 KB GIF.**
- **What happens:**
  - About 1–9 s after the widget starts, a campaign or pop-up card covers roughly 40% of the first mobile screen.
  - On rhinontech.com it hides "Get started". On rhinonlabs.com it hides the hero text below "Book a Free Discovery Call".
- **Why it matters:** Google's "avoid intrusive interstitials and dialogs" guidance counts dialogs that hide main content against page experience. Commentary specifically flags auto-opening chat boxes on mobile.
- **The GIF:** rhinontech.com's mascot card is a **960 KB GIF** from S3 (`…/59b70ceb….gif`). That is half the page weight of the widget-on run.
- **Fix:**
  - On narrow screens, show only a small teaser bubble above the launcher (one line, under about 20% of the viewport).
  - Open the full card only when the visitor taps it, or after real engagement (scroll depth or time on page).
  - Convert the mascot to animated WebP or a muted looping MP4/WebM (expect about 100 KB). Load it only when the card is actually shown.
  - Add an upload size cap for campaign media in the admin.
- **Check:** a mobile screenshot at 3 s and 10 s shows the hero CTA uncovered, and the largest widget asset is under 150 KB.

### P1: bundle and network

**4. "Lazy" screens are not lazy.** `tools/webpack/webpack.config.prod.js` uses `LimitChunkCountPlugin({ maxChunks: 1 })`.
- That forces every `lazy(() => import(…))` (all screens, the emoji picker, the Voice screen) into the first download.
- Composition of the 849 KB minified / 232 KB gzipped bundle, measured by stubbing:

| Dependency | Minified | Gzipped | Needed before the visitor opens chat? |
|---|---|---|---|
| `emoji-picker-react` | 260 KB | **61 KB** | No |
| `motion` (framer-motion) | 114 KB | **37 KB** | No; CSS transitions would do |
| React 18 + react-dom (its own copy; the sites run React 19) | ~135 KB | ~42 KB (estimated) | Only the launcher |
| `axios` | 34 KB | 14 KB | No; `fetch` would do |
| `react-speech-recognition` | 11 KB | 3 KB | No |
| Widget code + CSS-in-JS (65 KB of SCSS as a string) | rest | rest | Mostly no |

- **Fix: split the widget into a launcher and the app** (the "facade" pattern Lighthouse recommends for Intercom, Drift and similar chat widgets).
  - The npm package and script tag ship only a launcher: the button, the config fetch and the teaser. Target 15–25 KB gzipped.
  - The rest loads as chunks from `api.rhinontech.in/widget/` on the first tap or on idle.
  - Set webpack's `publicPath` at runtime from `api_url` or `document.currentScript`. That resolves the cross-origin ChunkLoadError that `maxChunks: 1` was added to avoid.
- **Interim, if splitting has to wait:**
  - Replace the emoji picker with a small built-in set, or the OS emoji keyboard.
  - Swap `motion` for CSS transitions and `axios` for `fetch`.
  - Drop `react-speech-recognition` if the voice screen stays off.
  - That is about **115 KB gzipped off (~50%)** with no architecture change.
- **Optional:** Preact via `preact/compat` saves about 35 KB gzipped more.
- **Check:** the widget's JS before interaction is under 30 KB gzipped, and Lighthouse no longer lists the chunk under "Reduce unused JavaScript".

**5. Two sockets per page view, one of them over HTTP long-polling.**
- `utils/useTracking.tsx` opens a WebSocket-only presence socket.
- `Messenger.tsx` (around line 370) opens a second socket for calls with default transports, so it starts with polling. That produced 5 polling XHRs to `api.rhinontech.in` in the trace.
- Every visitor holds 2 connections to a single t4g.medium.
- **Fix:** carry calls on the presence socket, which already forwards `call_request_manual` and `call_ended_manual`. Otherwise open the call socket only when a ring arrives. Open the presence socket on idle.

**6. Chat data is fetched before anyone opens the chat.**
- At start-up, the widget calls `conversation_by_user_id` twice, `chat_history`, `forms/chatbot-forms`, `campaigns/chatbot/all` and `conversations/socketConversation?chatbot_history=NEW_CHAT`.
- **Fix:** fetch only the config and campaign rules at start. Fetch history and conversations when the panel opens.
- CORS preflights are already cached (`Access-Control-Max-Age: 7200`), so that part is fine.

### P2: hygiene

- **7. Heading in the closed pop-up.** On rhinontech.com, Googlebot's rendered page includes the pop-up's `<h3>` "Hi, I'm Rhino. Ask me anything…" on every page. That adds sitewide boilerplate to the heading outline. Use a `<p>`.
- **8. Generic storage keys in the customer's origin.** The widget writes `userId` and `saleszium_visitor_returning` to localStorage on the host site. A customer's own `userId` key would collide. Namespace the keys (`rhinon:vid`), and migrate the old key once so returning visitors keep their ID.
- **9. Short cache on the hosted script.** `/widget/rhinon-chat.js` is gzipped but cached for only `max-age=600`. Serve versioned file names with `Cache-Control: immutable, max-age=31536000`, plus a short-lived loader.
- **10. Dead code holding a leaked credential.** `bot-sdk/src/hooks/useWebRTC.ts` is unused (it isn't in any bundle) but still contains the old Saleszium TURN username and password. Delete the file and treat that credential as burned.
- **11. Live sites are behind.** Both run 1.1.1 (Oct 23). The 1.1.2 mic-error and pop-up fixes aren't published to npm yet.

### Not problems (checked)

- **Indexing:** the closed widget exposes a single labelled button and alt text on rhinonlabs.com. There are no links, so no sitewide-link risk; the "Powered by" footer is an image only.
- **Console:** no errors during load. There are a few `console.log`s, which Lighthouse doesn't penalise.
- **Back/forward cache:** the page is restored with the widget's sockets open.
- **Compression:** the hosted script is served gzipped.
- **Microphone:** `Permissions-Policy: microphone=(self)` is live on both sites, so calls can use the mic.

## Suggested order

1. Items 1–3: fonts, the rhinonlabs loader, and the mobile card and GIF. About a day. They remove the CLS regression, about 1.1 MB on rhinontech.com and the interstitial risk.
2. Item 4 interim dependency trims, then release 1.1.3 and bump both sites.
3. Launcher/app split (4), one socket (5), lazy data (6).
4. Items 7–11 along the way.

## Sources

- [Lighthouse: Lazy load third-party resources with facades](https://developer.chrome.com/docs/lighthouse/performance/third-party-facades)
- [Google Search Central: Avoid intrusive interstitials and dialogs](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials?authuser=1)
- [Search Engine Roundtable: chat boxes and the mobile interstitial penalty](https://www.seroundtable.com/chat-boxes-google-intrusive-mobile-interstitials-23629.html)
- [Search Engine Land: pop-ups, safe vs risky](https://searchengineland.com/pop-ups-seo-safe-risky-fix-498357)
