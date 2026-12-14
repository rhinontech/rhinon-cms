# Voice calls: why India → Minnesota fails, and how to fix it

*2026-12-04. Agent (admin panel, India) calls a website visitor (chat widget, Minnesota, USA).*

## Status (2026-12-05)

Built locally; not committed or deployed:
- **Cloudflare TURN alongside coturn.** `services/turnCredentials.ts` mints Cloudflare credentials when the env is set.
  - It passes on `turn:…:3478?transport=udp` and `turns:turn.cloudflare.com:443?transport=tcp`.
  - Timeout 2.5 s. If Cloudflare fails, it falls back to coturn only and warns at most once a minute.
  - Used by every caller of `iceServersFor` (widget calls, agent calls, team chat, guest meet links).
- **Call diagnostics.** Both sides send `call_diagnostics` from `getStats()` on connect and on failure.
  - The backend logs one line per report: `[Call] <id> diag {"side":…,"outcome":…,"local":{"relay":2,…},"selected":{"local":"relay","relayServer":"turns:turn.cloudflare.com:443?transport=tcp",…}}`.
  - Find them with `pm2 logs rhinontech-backend | grep diag`.
- **ICE restart.** The agent restarts ICE once: after 4 s in `disconnected`, or on the first `failed`, with 12 s to recover. The widget waits 15 s after a failure for that restart before hanging up.
- **No silent STUN-only fallback.** Both sides retry the TURN request once and report `iceFallback`.
- **Slow-connect hint.** After 15 s of "Connecting…", the visitor is told their network may be blocking calls.
- **Removed:** the old Saleszium TURN credential from the repo (dead code).

**To turn Cloudflare on:**
1. Cloudflare dashboard → Realtime → TURN Server → create a key. Note its ID and API token; the token is shown once.
2. Add to `~/rhinon-cms/rhinontech/backend/.env` on the server:
   ```
   CF_TURN_KEY_ID=<key id>
   CF_TURN_KEY_API_TOKEN=<key api token>
   ```
   Add them to beta's .env too, which also lacks `TURN_SECRET`.
3. Deploy the backend, then `pm2 restart rhinontech-backend`. The widget and admin need no change for Cloudflare: they use whatever `/ice-servers` returns.
4. The diagnostics, restart and hint need the new widget (npm 1.1.2 on the sites, plus the rebuilt `public/widget/rhinon-chat.js`) and the new admin build.

## Short answer

- **The app code is not the problem.** Signaling, credential minting and candidate handling all check out (details below).
- **The weak point is the TURN relay.** It is reachable only on **port 3478 over UDP or TCP**:
  - There is **no TURN-over-TLS**. Port 5349 refuses connections, and 443 is nginx serving the API certificate.
  - There is **one relay, in Hyderabad**.
- **Why India-to-India tests pass:** both sides are usually on networks where a direct or STUN path works, so the relay is barely used.
- **Why the US caller fails:** a US visitor on an office, hospital, university or hotel network, or on a carrier's NAT, often needs a relay. Many of those networks allow outbound traffic only on 80/443.
  - With only 3478 offered, ICE fails.
  - The agent sees "The call couldn't connect — no audio route to the visitor."
  - The visitor sees "Connecting…" and then the call ends.

The fix is a TURN server reachable over **TLS on port 443**, ideally with a point of presence near the visitor, plus call diagnostics so the next report isn't guesswork.

## What was verified

| Check | Result |
|---|---|
| Live widget code (rhinontech.com and rhinonlabs.com chunks, plus the hosted `/widget/rhinon-chat.js`) | All fetch per-call TURN credentials (`/call/ice-servers`). None carries the old hardcoded Saleszium TURN server. |
| `Permissions-Policy` on both sites | `microphone=(self)`, so visitors can grant the mic. |
| Signaling (`backend/src/services/chatbot/callSignaling.ts`) | Rings every visitor socket, relays offer, answer and ICE only between the two peers, 30 s ring timeout. Sound. |
| Widget peer setup (`bot-sdk/src/Messenger/Messenger.tsx` ~506–600) | Asks for the mic, then fetches ICE servers while ringing, then `call_accepted`. Queues an early offer and early candidates. Sound. |
| Agent peer setup (`admin-panel/components/Admin/Chatbot/CallContext.tsx`) | Fetches ICE servers, makes the offer, queues candidates, ends on ICE `failed`. Sound. |
| Visitor ID used for the credential check | The widget's `localStorage.userId` is the same ID the server keys calls by. No silent 403. |
| `turn.rhinontech.in` → 16.112.50.215 (Hyderabad), coturn 4.6.1 | STUN answers on **UDP 3478** and **TCP 3478**. |
| TURN auth | An Allocate without credentials gets `401` with realm `rhinontech.in` and a nonce over both UDP and TCP, so long-term auth is active. |
| TURN over TLS | **5349: connection refused. 443: nginx with the API certificate.** No `turns:` URI is offered. |
| ICE servers returned (`services/turnCredentials.ts`) | `stun:stun.l.google.com:19302`, `stun:turn.rhinontech.in:3478`, `turn:…:3478?transport=udp`, `turn:…:3478?transport=tcp` |

### Not verified (two gaps)

1. **Whether relay allocations actually work, and which address they advertise.** On EC2, coturn must advertise the Elastic IP (`external-ip=16.112.50.215/<private-ip>`). Otherwise relay candidates carry the 172.31.x.x private address and fail for remote peers. This needs a real credential or server access. SSH from this session was blocked, so the checks are written out for you below.
2. **What the Minnesota visitor actually saw.** The symptom map below narrows it down.

## Symptom → cause

| What the US visitor or agent saw | Likely cause | Where to look |
|---|---|---|
| Widget never rang | Visitor socket not connected (proxy blocking WebSocket), or the visitor left | Backend log `[Call] <id> <agent> → visitor … (N socket(s))`. `call_error` "This visitor has left the site." |
| Widget showed a mic error | iPhone in-app browser (LinkedIn, Instagram and others block audio capture in WKWebView), or a denied permission | Widget alert text from `micError.ts` |
| Accepted → "Connecting…" → ended; agent toast "no audio route" | **ICE failed: no reachable relay** | Backend log `[Call] <id> failed`, coturn log (below) |
| Connected, timer running, but silence | Output or autoplay issue, rare once the mic is granted | Ask which browser and device |

The third row is the usual pattern on locked-down US networks. It fits the report "it's not calling".

## Fixes, in order

### 1. Confirm the diagnosis (15 minutes)

**a. Relay check from both ends.**
1. Signed in as an agent, open DevTools → Network on the admin panel.
2. Call `GET https://api.rhinontech.in/chatbots/ice-servers` and copy the TURN `username` and `credential`. They are valid for 4 hours.
3. Ask the Minnesota tester, and someone in India, to open the [Trickle ICE page](https://webrtc.github.io/samples/src/content/peerconnection/trickle-ice/).
4. Add `turn:turn.rhinontech.in:3478?transport=udp` and `turn:turn.rhinontech.in:3478?transport=tcp` with those credentials, then press "Gather candidates".
5. Read the result:
   - **No `relay` rows in Minnesota, but relay rows in India:** their network blocks 3478. Go to fix 2.
   - **A `relay` row showing 172.31.x.x:** coturn is missing `external-ip`. Fix the config (b).
   - **No relay anywhere, plus 401 errors:** the secret differs between coturn and `TURN_SECRET`.

**b. Server checks** (run on the box):
```bash
sudo grep -Ev '^\s*(#|$)' /etc/turnserver.conf | grep -Ev 'secret|password'
# expect: realm=rhinontech.in, use-auth-secret, external-ip=16.112.50.215/<private ip>,
#         listening-ip/relay-ip = private ip, min-port=49152, max-port=65535
#         if denied-peer-ip covers 172.16.0.0/12, add allowed-peer-ip=<private ip>
hostname -I                                     # private ip for the line above
sudo journalctl -u coturn --since "2026-12-0X 18:00" | grep -Ei "session|allocation|401|403|error" | tail -50
grep -c TURN_SECRET ~/rhinon-cms/rhinontech/backend/.env    # 1 on prod
```
- Also confirm the AWS security group `rhinon-app` allows **UDP 49152–65535** from 0.0.0.0/0, not only 3478.
- **Beta:** as of 2026-10-26, beta had no `TURN_SECRET`, so beta calls are STUN-only and will always fail across networks. Test on prod, or add the secret to beta.

### 2. Make TURN reachable on 443 over TLS (the real fix)

**Option A: Cloudflare Realtime TURN alongside coturn (recommended).**
- **Price:** $0.05/GB after **1,000 GB free per month**. A voice call relays roughly 0.5–1 MB a minute, so this stays free for a long time.
- **Coverage:** anycast, so a Minnesota visitor connects to a nearby Cloudflare location instead of crossing to Hyderabad. Quality improves too.
- **Ports:** returns `turns:turn.cloudflare.com:443?transport=tcp` and `:5349`, the ports locked-down networks allow.
- **Integration:**
  - Your backend mints short-lived credentials through Cloudflare's `generate-ice-servers` API with a TURN key kept server-side. That fits `services/turnCredentials.ts`; `iceServersFor()` becomes async.
  - Keep coturn's entries for India and add Cloudflare's. ICE uses whichever works.
  - Keep the list to about 4–5 URLs; more slows candidate gathering.
- **Effort:** about half a day, including both routes. Env: `CF_TURN_KEY_ID` and `CF_TURN_API_TOKEN`.

**Option B: coturn on 443 yourself.**
- **Clean way:** add a secondary private IP plus a second Elastic IP to the instance (about $3.60 a month for the extra public IPv4).
  - Point `turn.rhinontech.in` at it.
  - Get a Let's Encrypt certificate for that name.
  - Run coturn with `tls-listening-port=443` (and 5349) on that IP.
  - Add `turns:turn.rhinontech.in:443?transport=tcp` to `iceServers`.
- **Single-IP alternative:** nginx `stream` with `ssl_preread`, routing `turn.rhinontech.in` by SNI to coturn's TLS port. It works in some deployments, but it has known problems:
  - coturn sees 127.0.0.1 as the client unless you configure PROXY protocol or transparent mode;
  - browser behaviour for SNI on `turns:` isn't well documented, and Chrome and Firefox reportedly differ.
  - Treat this as the riskier path.
- Even then the relay stays in India, so US audio crosses about 250–300 ms of round trip.

**Option C: open only 5349 (TLS).** Cheap, but it doesn't help networks that allow only 443.

### 3. Hardening in the app (both sides)

- **Call diagnostics.**
  - On `connected` or `failed`, read `pc.getStats()` and send to the server (`call_diagnostics`, logged with the call id):
    - the selected candidate pair: local and remote type (`host`, `srflx`, `relay`), protocol, `relayProtocol`, RTT;
    - counts of gathered local candidates by type;
    - whether the ICE-server fetch fell back to STUN-only.
  - Do this on both the widget and the agent side.
  - This turns "it doesn't call" into "visitor gathered 0 relay candidates, UDP blocked".
- **No silent STUN-only fallback.** `bot-sdk/src/utils/iceConfig.ts` quietly returns STUN-only if `/call/ice-servers` fails. Retry once, log it, and include it in diagnostics. The agent side (`admin-panel/.../iceConfig.ts`) does the same.
- **ICE restart instead of hanging up.**
  - On `disconnected` for more than about 4 s, or on the first `failed`, have the agent call `pc.restartIce()` and send a fresh offer over `offer_manual`.
  - The widget already answers an offer when a peer exists.
  - Hang up only after the restart also fails. This helps on mobile networks and on long, lossy routes.
- **A better failure message for the visitor.** After about 15 s of "Connecting…", say the visitor's network may block calls and offer a fallback: "Ask us to call your phone" or WhatsApp, both of which the widget already knows.
- **Clean up.** Delete `bot-sdk/src/hooks/useWebRTC.ts`. It's dead code (not in any bundle) that still holds the old Saleszium TURN username and password.

## Recommended plan

1. Today: run fix 1a with the Minnesota tester, and fix 1b on the server. That confirms the cause in minutes.
2. This week: Option A (Cloudflare TURN on 443) plus call diagnostics and the STUN-fallback logging.
3. Next: ICE restart and the visitor fallback message.

## Sources

- [Cloudflare Realtime TURN: overview and ports](https://developers.cloudflare.com/realtime/turn/)
- [Cloudflare TURN: generate credentials](https://developers.cloudflare.com/realtime/turn/generate-credentials/index.md)
- [Cloudflare Realtime pricing](https://developers.cloudflare.com/realtime/pricing/)
- [Cloudflare blog: TURN and anycast](https://blog.cloudflare.com/webrtc-turn-using-anycast)
- [Jitsi handbook: TURN on 443 behind nginx (`ssl_preread`)](https://jitsi.github.io/handbook/docs/devops-guide/turn)
- [DEV: Run coturn behind nginx](https://dev.to/masanori_msl/run-coturn-behind-nginx-8fc)
- [discuss-webrtc: TURN server behind NGINX (Chrome vs Firefox, 127.0.0.1 source)](https://groups.google.com/g/discuss-webrtc/c/1GR78PyoApE)
- [coturn on EC2, relay data and external-ip](https://groups.google.com/g/turn-server-project-rfc5766-turn-server/c/TrcV2efaOJE)
- [pion/turn #82: AWS 1:1 NAT hairpinning](https://www.github.com/pion/turn/issues/82)
- [No Jitter: Know where to TURN when deploying WebRTC](https://www.nojitter.com/know-where-turn-when-deploying-webrtc)
- [fippo: what kind of TURN server is being used](https://medium.com/@fippo/what-kind-of-turn-server-is-being-used-d67dbfc2ff5d)
- [Apple forums: getUserMedia audio fails in iOS in-app browsers](https://developer.apple.com/forums/thread/699479)
- [WebKit bug 183201: WebRTC in in-app browsers](https://bugs.webkit.org/show_bug.cgi?id=183201)
