/**
 * LT-1022: the strips of a product page, cards that a finger moves sideways
 * on a phone: the long dot under them stands for the card in view, a strip
 * that has more to its side can be reached with the keyboard, and its pictures
 * come together, before the finger does. On a wide page the cards stand in
 * rows and there are no dots.
 */
export const followStrips = (page: HTMLElement): (() => void) => {
  const watchers: { disconnect: () => void }[] = [];
  for (const strip of page.querySelectorAll<HTMLElement>('[data-strip]')) {
    const cards = [...strip.children];
    const dots = [...(strip.nextElementSibling?.children ?? [])];
    // A card is the one in view when most of it is: only one can be.
    const inView = new IntersectionObserver(
      (seen) => {
        const now = seen.find(({ isIntersecting }) => isIntersecting);
        if (now) dots.forEach((dot, at) => dot.classList.toggle('is-here', cards[at] === now.target));
      },
      { root: strip, threshold: 0.75 },
    );
    cards.forEach((card) => inView.observe(card));
    // A browser holds back a lazy picture to the side of a strip until it is seen.
    const near = new IntersectionObserver(
      (seen) => {
        if (!seen.some(({ isIntersecting }) => isIntersecting)) return;
        for (const picture of strip.querySelectorAll('img')) picture.loading = 'eager';
        near.disconnect();
      },
      { rootMargin: '100% 0%' },
    );
    near.observe(strip);
    const fit = new ResizeObserver(() => {
      if (strip.scrollWidth > strip.clientWidth + 1) strip.tabIndex = 0;
      else strip.removeAttribute('tabindex');
    });
    fit.observe(strip);
    watchers.push(inView, near, fit);
  }
  return () => watchers.forEach((watcher) => watcher.disconnect());
};
