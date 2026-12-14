/**
 * How a call's ICE connected, or why it didn't, read from getStats() and sent
 * to the backend (`call_diagnostics`), which logs it next to the call. A copy
 * of bot-sdk/src/utils/callDiagnostics.ts: the widget is the other side.
 *
 * The question it answers: "did this visitor get relay candidates, and which
 * relay carried the call?" No relay candidates at all means their network
 * blocked every TURN server we offered.
 */

type CandidateCounts = Record<string, number>;

/** The getStats() fields read here; the DOM typings don't cover all of them. */
interface Stat {
  type: string;
  candidateType?: string;
  protocol?: string;
  relayProtocol?: string;
  url?: string;
  selectedCandidatePairId?: string;
  localCandidateId?: string;
  remoteCandidateId?: string;
  state?: string;
  nominated?: boolean;
  selected?: boolean;
  currentRoundTripTime?: number;
}

export interface CallDiagnostics {
  outcome: "connected" | "failed";
  elapsedMs: number;
  iceFallback: boolean;
  restarted: boolean;
  local: CandidateCounts;
  remote: CandidateCounts;
  selected?: {
    local?: string;
    localProtocol?: string;
    relayProtocol?: string;
    relayServer?: string;
    remote?: string;
    remoteProtocol?: string;
    rttMs?: number;
  };
  network?: string;
  ua: string;
}

/** Reads the peer connection's stats. Never throws. */
async function summarize(pc: RTCPeerConnection): Promise<Pick<CallDiagnostics, "local" | "remote" | "selected">> {
  const local: CandidateCounts = {};
  const remote: CandidateCounts = {};
  try {
    const stats = await pc.getStats();
    const get = (id?: string): Stat | undefined => (id ? (stats.get(id) as Stat | undefined) : undefined);
    let pair: Stat | undefined;
    stats.forEach((r: Stat) => {
      const kind = r.candidateType ?? "unknown";
      if (r.type === "local-candidate") local[kind] = (local[kind] || 0) + 1;
      else if (r.type === "remote-candidate") remote[kind] = (remote[kind] || 0) + 1;
      else if (r.type === "transport" && r.selectedCandidatePairId) pair = get(r.selectedCandidatePairId) ?? pair;
    });
    // Firefox has no selectedCandidatePairId; it marks the pair itself.
    if (!pair) {
      stats.forEach((r: Stat) => {
        if (!pair && r.type === "candidate-pair" && r.state === "succeeded" && (r.selected || r.nominated)) pair = r;
      });
    }
    if (!pair) return { local, remote };
    const found: Stat = pair;
    const lc = get(found.localCandidateId);
    const rc = get(found.remoteCandidateId);
    return {
      local,
      remote,
      selected: {
        local: lc?.candidateType,
        localProtocol: lc?.protocol,
        relayProtocol: lc?.relayProtocol,
        relayServer: lc?.candidateType === "relay" ? lc?.url : undefined,
        remote: rc?.candidateType,
        remoteProtocol: rc?.protocol,
        rttMs: typeof found.currentRoundTripTime === "number" ? found.currentRoundTripTime * 1000 : undefined,
      },
    };
  } catch {
    return { local, remote };
  }
}

export async function collectCallDiagnostics(
  pc: RTCPeerConnection,
  info: { outcome: CallDiagnostics["outcome"]; startedAt: number; iceFallback: boolean; restarted?: boolean },
): Promise<CallDiagnostics> {
  return {
    outcome: info.outcome,
    elapsedMs: Date.now() - info.startedAt,
    iceFallback: info.iceFallback,
    restarted: Boolean(info.restarted),
    ...(await summarize(pc)),
    network: (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType,
    ua: navigator.userAgent,
  };
}
