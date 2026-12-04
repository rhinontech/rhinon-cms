/**
 * ICE (STUN/TURN) servers for voice calls.
 *
 * TURN credentials are never built into the widget: the backend mints
 * short-lived ones (services/turnCredentials.ts) and only for a visitor who
 * has a call ringing or live. If that request fails twice, the call still
 * tries with public STUN, which works only when the two sides can reach each
 * other directly. `fallback` says so, and goes into the call's diagnostics.
 */
import { serverApi } from '@/services/api';

const STUN_ONLY: RTCIceServer[] = [{ urls: ['stun:stun.l.google.com:19302'] }];

export interface IceConfig {
  iceServers: RTCIceServer[];
  /** True when the TURN request failed and only public STUN is available. */
  fallback: boolean;
}

export async function fetchIceServers(visitorId: string): Promise<IceConfig> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await serverApi.get('/call/ice-servers', { params: { visitor_id: visitorId } });
      const servers = res.data?.iceServers;
      if (Array.isArray(servers) && servers.length) return { iceServers: servers, fallback: false };
    } catch {
      // Retried once below; a 403 (the call already ended) fails the same way twice.
    }
  }
  console.warn('[Call] Could not get relay servers; the call may not connect across networks.');
  return { iceServers: STUN_ONLY, fallback: true };
}
