/**
 * Turns a getUserMedia failure into a message that tells the visitor what actually went
 * wrong. Every failure used to show "Please allow microphone access", which was misleading
 * when the mic was already allowed but the host page's Permissions-Policy header blocked it.
 */
export function describeMicError(err: unknown): string {
  const name = err instanceof DOMException ? err.name : '';

  if (name === 'NotAllowedError' || name === 'SecurityError') {
    if (!pageAllowsMicrophone()) {
      return "This website's settings block microphone use, so the call can't be answered here. Please let the site owner know.";
    }
    return 'Microphone access is blocked for this site. Click the lock icon in the address bar, allow the microphone, then try again.';
  }
  if (name === 'NotFoundError' || name === 'OverconstrainedError') {
    return 'No microphone was found. Connect one and try again.';
  }
  if (name === 'NotReadableError' || name === 'AbortError') {
    return 'Your microphone is being used by another app (for example a video call). Close it and try again.';
  }
  return "Couldn't start your microphone. Please try again.";
}

/** False when the host page's Permissions-Policy forbids the microphone (Chromium exposes this). */
function pageAllowsMicrophone(): boolean {
  const doc = document as Document & {
    featurePolicy?: { allowsFeature(feature: string): boolean };
    permissionsPolicy?: { allowsFeature(feature: string): boolean };
  };
  const policy = doc.permissionsPolicy ?? doc.featurePolicy;
  return policy ? policy.allowsFeature('microphone') : true;
}
