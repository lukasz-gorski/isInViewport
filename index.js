/*
 * isInViewport(el): has the page been scrolled far enough for this element?
 *
 * With one argument it answers exactly as 1.0.0 did: true once the element's
 * top edge is at or above the bottom edge of the window, and it stays true
 * after the element has been scrolled past. New in 1.1.0: an optional second
 * argument, and onInViewport() for watching without a scroll listener.
 */

const viewportHeight = () => window.innerHeight || document.documentElement.clientHeight;
const viewportWidth = () => window.innerWidth || document.documentElement.clientWidth;

const isInViewport = (el, options) => {
    if (!options) {
        return el.getBoundingClientRect().top <= (window.innerHeight || document.documentElement.clientHeight);
    }
    const mode = options.mode || 'reached';
    const offset = Number(options.offset) || 0;
    const rect = el.getBoundingClientRect();
    const height = viewportHeight();
    if (mode === 'reached') return rect.top <= height - offset;
    const width = viewportWidth();
    if (mode === 'full') {
        return rect.top >= offset && rect.bottom <= height - offset && rect.left >= 0 && rect.right <= width;
    }
    // 'visible': any part of the element is inside the window right now.
    return rect.top <= height - offset && rect.bottom >= offset && rect.left <= width && rect.right >= 0;
};

/*
 * Calls callback(el, entry) when the element comes into view, without a
 * scroll listener. Answers a function that stops watching.
 *   once        stop after the first time (default true)
 *   rootMargin  as IntersectionObserver takes it, for example '0px 0px -10% 0px'
 *   threshold   as IntersectionObserver takes it (default 0)
 *   onLeave     called when the element leaves again (only with once: false)
 */
const onInViewport = (el, callback, options = {}) => {
    const once = options.once !== false;
    if (typeof IntersectionObserver !== 'function') {
        callback(el, null);
        return () => {};
    }
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    callback(entry.target, entry);
                    if (once) observer.unobserve(entry.target);
                } else if (!once && typeof options.onLeave === 'function') {
                    options.onLeave(entry.target, entry);
                }
            });
        },
        { rootMargin: options.rootMargin || '0px', threshold: options.threshold || 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
};

export { isInViewport, onInViewport };
