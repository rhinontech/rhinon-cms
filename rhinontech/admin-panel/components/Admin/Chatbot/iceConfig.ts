/**
 * ICE (STUN/TURN) servers for the agent's side of a voice call.
 *
 * TURN credentials are never built into the admin bundle: the backend mints
 * short-lived ones for signed-in agents (services/turnCredentials.ts). If that
 * fails twice the call still tries with public STUN, and `fallback` says so in
 * the call's diagnostics.
 */
import { apiFetch } from "@/lib/api";

const STUN_ONLY: RTCIceServer[] = [{ urls: ["stun:stun.l.google.com:19302"] }];

export interface IceConfig {
  iceServers: RTCIceServer[];
  /** True when the TURN request failed and only public STUN is available. */
  fallback: boolean;
}

export async function fetchIceServers(): Promise<IceConfig> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { iceServers } = await apiFetch<{ iceServers: RTCIceServer[] }>("/chatbots/ice-servers");
      if (iceServers?.length) return { iceServers, fallback: false };
    } catch {
      // Retried once.
    }
  }
  return { iceServers: STUN_ONLY, fallback: true };
}
