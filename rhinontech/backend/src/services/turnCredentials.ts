import crypto from "node:crypto";

/**
 * ICE servers (STUN/TURN) for a voice or video call, minted per request.
 *
 * Two relays, used side by side; the browser's ICE picks whichever works:
 *
 * 1. Our coturn (TURN_SECRET / TURN_HOST) uses the "TURN REST API" scheme coturn
 *    implements with `use-auth-secret`:
 *      username   = "<unix expiry>:<label>"
 *      credential = base64(HMAC-SHA1(TURN_SECRET, username))
 *    It sits in Hyderabad and listens on 3478 (UDP and TCP) only.
 *
 * 2. Cloudflare Realtime TURN (CF_TURN_KEY_ID / CF_TURN_KEY_API_TOKEN), when
 *    configured. It is anycast, so a visitor abroad relays through a nearby
 *    city, and it offers TURN over TLS on 443. Office, hospital and hotel
 *    networks that allow nothing but 443 can still connect through it. Calls
 *    from India to the US failed without it.
 *
 * Nothing reusable ships to clients: both kinds of credential expire.
 */

/** Long enough for a call, short enough that a copied credential soon dies. */
const TTL_SECONDS = 4 * 60 * 60;
const CLOUDFLARE_TIMEOUT_MS = 2500;

/**
 * The Cloudflare URLs we pass on. Its response lists six; with ours that
 * would be ten, and every extra server slows candidate gathering. UDP 3478 is
 * the fast path; TLS on 443 is the one that gets through locked-down networks.
 */
const CLOUDFLARE_URLS = ["turn:turn.cloudflare.com:3478?transport=udp", "turns:turn.cloudflare.com:443?transport=tcp"];

export interface RTCIceServerLike {
  urls: string[];
  username?: string;
  credential?: string;
}

export const turnConfigured = () => Boolean(process.env.TURN_SECRET || cloudflareConfigured());

const cloudflareConfigured = () => Boolean(process.env.CF_TURN_KEY_ID && process.env.CF_TURN_KEY_API_TOKEN);

/** coturn's entries: its STUN, plus a TURN credential when TURN_SECRET is set. */
function coturnServers(label: string): RTCIceServerLike[] {
  const host = process.env.TURN_HOST || "turn.rhinontech.in";
  const secret = process.env.TURN_SECRET;
  // Without any relay, a second public STUN server is a cheap extra chance.
  const stun = secret || cloudflareConfigured() ? [`stun:${host}:3478`] : ["stun:stun.l.google.com:19302", `stun:${host}:3478`];
  const servers: RTCIceServerLike[] = [{ urls: stun }];
  if (!secret) return servers;
  const expiry = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const username = `${expiry}:${label.replace(/[^\w.-]/g, "").slice(0, 40) || "user"}`;
  const credential = crypto.createHmac("sha1", secret).update(username).digest("base64");
  servers.push({ urls: [`turn:${host}:3478?transport=udp`, `turn:${host}:3478?transport=tcp`], username, credential });
  return servers;
}

let lastCloudflareWarning = 0;
function warnCloudflare(message: string) {
  // At most once a minute: a Cloudflare outage shouldn't flood the logs on every call.
  if (Date.now() - lastCloudflareWarning < 60_000) return;
  lastCloudflareWarning = Date.now();
  console.warn(`[TURN] Cloudflare credentials unavailable, using coturn only: ${message}`);
}

/** Cloudflare's TURN entry, or null if it isn't configured or doesn't answer in time. */
async function cloudflareServer(): Promise<RTCIceServerLike | null> {
  if (!cloudflareConfigured()) return null;
  try {
    const res = await fetch(
      `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(process.env.CF_TURN_KEY_ID!)}/credentials/generate-ice-servers`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.CF_TURN_KEY_API_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({ ttl: TTL_SECONDS }),
        signal: AbortSignal.timeout(CLOUDFLARE_TIMEOUT_MS),
      }
    );
    if (!res.ok) {
      warnCloudflare(`HTTP ${res.status}`);
      return null;
    }
    const body = (await res.json()) as { iceServers?: { urls?: string | string[]; username?: string; credential?: string }[] };
    const turn = (body.iceServers ?? []).find((s) => s.username && s.credential);
    if (!turn) {
      warnCloudflare("no TURN entry in the response");
      return null;
    }
    const offered = new Set(Array.isArray(turn.urls) ? turn.urls : [turn.urls]);
    const urls = CLOUDFLARE_URLS.filter((u) => offered.has(u));
    if (!urls.length) {
      warnCloudflare("none of the expected URLs were offered");
      return null;
    }
    return { urls, username: turn.username, credential: turn.credential };
  } catch (err) {
    warnCloudflare(err instanceof Error ? err.message : String(err));
    return null;
  }
}

/**
 * ICE servers for one participant. `label` only tags our coturn username (for
 * its logs). Never throws: if Cloudflare fails, coturn's entries are returned.
 */
export async function iceServersFor(label: string): Promise<RTCIceServerLike[]> {
  const servers = coturnServers(label);
  const cloudflare = await cloudflareServer();
  if (cloudflare) servers.push(cloudflare);
  return servers;
}
