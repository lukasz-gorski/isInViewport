# **isInViewport()**

> Small script to check element is on the viewport.

# **USAGE**

Install package by npm

```npm
npm i @roghz/isinviewport
```

Install package by yarn

```yarn
yarn add @roghz/isinviewport
```

### Usage Example

```javascript
import { isInViewport } from '@roghz/isinviewport';

const section = document.querySelectorAll('section');
section.forEach(item => {
    if (isInViewport(item)) {
        console.log(item);
    }
});
```

### API

```javascript
isInViewport(el);
isInViewport(el, { mode: 'reached', offset: 0 });
```

With one argument it answers as 1.0.0 did: `true` once the page has been scrolled far enough for
the element's top edge to reach the bottom of the window. It stays `true` after the element has
been scrolled past.

The optional second argument (new in 1.1.0):

- `mode: 'reached'` (default): as above.
- `mode: 'visible'`: some part of the element is inside the window right now.
- `mode: 'full'`: the whole element is inside the window right now.
- `offset`: pixels taken off the top and bottom of the window before the test.

### onInViewport (new in 1.1.0)

Watches an element with `IntersectionObserver`, so no scroll listener is needed.

```javascript
import { onInViewport } from '@roghz/isinviewport';

const stop = onInViewport(item, el => el.classList.add('in-view'));
```

- `once` (default `true`): stop after the first time.
- `rootMargin`, `threshold`: as `IntersectionObserver` takes them.
- `onLeave(el, entry)`: called when the element leaves again, with `once: false`.

It returns a function that stops watching.

### With swup

`isInViewport` keeps nothing between page visits, so it works with [swup](https://swup.js.org/)
as it is. With `onInViewport`, watch the new elements after each visit and stop the old watchers:

```javascript
let stops = [];
const init = () => {
    stops.forEach(stop => stop());
    stops = [...document.querySelectorAll('#swup section')].map(item =>
        onInViewport(item, el => el.classList.add('in-view'))
    );
};

init();
swup.hooks.on('page:view', init);
```

# **LICENSE**

[MIT](LICENSE). Free to use, change and share, in private and commercial projects.
