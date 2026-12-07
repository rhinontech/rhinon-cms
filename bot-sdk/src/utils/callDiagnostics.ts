/**
 * How a call's ICE connected, or why it didn't, read from getStats() and sent
 * to the backend (`call_diagnostics`), which logs it next to the call.
 *
 * The question it answers: "did this visitor get relay candidates, and which
 * relay carried the call?" No relay candidates at all means their network
 * blocked every TURN server we offered.
 */

type CandidateCounts = Record<string, number>;

export interface CallDiagnostics {
  outcome: 'connected' | 'failed';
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
async function summarize(pc: RTCPeerConnection): Promise<Pick<CallDiagnostics, 'local' | 'remote' | 'selected'>> {
  const local: CandidateCounts = {};
  const remote: CandidateCounts = {};
  try {
    const stats = await pc.getStats();
    let pair: any = null;
    stats.forEach((r: any) => {
      if (r.type === 'local-candidate') local[r.candidateType] = (local[r.candidateType] || 0) + 1;
      else if (r.type === 'remote-candidate') remote[r.candidateType] = (remote[r.candidateType] || 0) + 1;
      else if (r.type === 'transport' && r.selectedCandidatePairId) pair = stats.get(r.selectedCandidatePairId) ?? pair;
    });
    // Firefox has no selectedCandidatePairId; it marks the pair itself.
    if (!pair) {
      stats.forEach((r: any) => {
        if (!pair && r.type === 'candidate-pair' && r.state === 'succeeded' && (r.selected || r.nominated)) pair = r;
      });
    }
    if (!pair) return { local, remote };
    const lc: any = stats.get(pair.localCandidateId);
    const rc: any = stats.get(pair.remoteCandidateId);
    return {
      local,
      remote,
      selected: {
        local: lc?.candidateType,
        localProtocol: lc?.protocol,
        relayProtocol: lc?.relayProtocol,
        relayServer: lc?.candidateType === 'relay' ? lc?.url : undefined,
        remote: rc?.candidateType,
        remoteProtocol: rc?.protocol,
        rttMs: typeof pair.currentRoundTripTime === 'number' ? pair.currentRoundTripTime * 1000 : undefined,
      },
    };
  } catch {
    return { local, remote };
  }
}

export async function collectCallDiagnostics(
  pc: RTCPeerConnection,
  info: { outcome: CallDiagnostics['outcome']; startedAt: number; iceFallback: boolean; restarted?: boolean },
): Promise<CallDiagnostics> {
  return {
    outcome: info.outcome,
    elapsedMs: Date.now() - info.startedAt,
    iceFallback: info.iceFallback,
    restarted: Boolean(info.restarted),
    ...(await summarize(pc)),
    network: (navigator as any).connection?.effectiveType,
    ua: navigator.userAgent,
  };
}
