export interface InViewportOptions {
    /**
     * 'reached' (default): the top edge is at or above the bottom of the window; stays true once scrolled past.
     * 'visible': some part of the element is inside the window right now.
     * 'full': the whole element is inside the window right now.
     */
    mode?: 'reached' | 'visible' | 'full';
    /** Pixels taken off the window's top and bottom edges before the test. */
    offset?: number;
}

export interface OnInViewportOptions {
    once?: boolean;
    rootMargin?: string;
    threshold?: number | number[];
    onLeave?: (el: Element, entry: IntersectionObserverEntry) => void;
}

export function isInViewport(el: Element, options?: InViewportOptions): boolean;
/** Watches with IntersectionObserver. Returns a function that stops watching. */
export function onInViewport(
    el: Element,
    callback: (el: Element, entry: IntersectionObserverEntry | null) => void,
    options?: OnInViewportOptions
): () => void;
