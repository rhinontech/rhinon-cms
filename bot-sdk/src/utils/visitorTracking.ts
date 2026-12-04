// Visitor tracking utilities for campaign targeting

let returningThisSession: boolean | null = null;

/**
 * Whether the visitor had been here before this browser session started.
 *
 * Decided once per session: initVisitorTracking marks the visitor as returning
 * 5 seconds in, so reading the flag live made a "first-time visitors, after 12
 * seconds" campaign impossible to match (it only showed when the widget
 * happened to start late).
 */
export const isReturningVisitor = (): boolean => {
    if (returningThisSession !== null) return returningThisSession;
    try {
        const session = sessionStorage.getItem('rhinon_visit_kind');
        if (session) {
            returningThisSession = session === 'returning';
        } else {
            returningThisSession = localStorage.getItem('saleszium_visitor_returning') === 'true';
            sessionStorage.setItem('rhinon_visit_kind', returningThisSession ? 'returning' : 'first');
        }
    } catch {
        returningThisSession = false;
    }
    return returningThisSession;
};

/**
 * Mark visitor as returning for future visits
 */
export const markVisitorAsReturning = (): void => {
    localStorage.setItem('saleszium_visitor_returning', 'true');
};

/**
 * Get time elapsed since page load in seconds
 */
export const getPageLoadTime = (): number => {
    if (typeof window === 'undefined' || !window.performance) {
        return 0;
    }
    return Math.floor((Date.now() - window.performance.timing.navigationStart) / 1000);
};

/**
 * Get current page URL
 */
export const getCurrentUrl = (): string => {
    if (typeof window === 'undefined') {
        return '';
    }
    return window.location.href;
};

/**
 * Get referrer URL
 */
export const getReferrerUrl = (): string => {
    if (typeof document === 'undefined') {
        return '';
    }
    return document.referrer || '';
};

/**
 * Initialize visitor tracking
 * Call this once when the chatbot loads
 */
export const initVisitorTracking = (): void => {
    // Decide first-time vs returning for this session before the flag changes.
    // Mark as returning visitor after first visit
    if (!isReturningVisitor()) {
        // Set a flag to mark as returning on next visit
        setTimeout(() => {
            markVisitorAsReturning();
        }, 5000); // Mark as returning after 5 seconds on site
    }
};
