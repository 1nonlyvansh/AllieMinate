export function mountScrollStory(story: HTMLElement, sticky: HTMLElement, track: HTMLElement) {
  const chapters = Array.from(track.querySelectorAll('article'));
  const nav = Array.from(sticky.querySelectorAll<HTMLAnchorElement>('nav a'));
  const pins = matchMedia('(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)');
  let active = -1;
  let frame = 0;

  function select(index: number) {
    if (index === active) return;
    if (active >= 0) story.setAttribute('data-story-transition', '');
    active = index;
    chapters.forEach((chapter, i) => {
      chapter.toggleAttribute('data-active', i === index);
      chapter.inert = i !== index;
    });
    nav.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }

  function scrollRange() {
    return story.offsetHeight - sticky.offsetHeight;
  }

  function render() {
    frame = 0;
    if (!pins.matches) return;
    const inset = parseFloat(getComputedStyle(sticky).top);
    const fraction = Math.max(0, Math.min(1, (inset - story.getBoundingClientRect().top) / Math.max(1, scrollRange())));
    const progress = fraction * chapters.length;
    story.style.setProperty('--story-progress', String(fraction));
    select(Math.min(chapters.length - 1, Math.floor(progress)));
    const beat = Math.min(1, Math.max(0, progress - active));
    chapters[active]?.style.setProperty('--chapter-progress', String(beat));
    story.style.setProperty('--signal-position', String(beat));
  }

  function schedule() {
    if (pins.matches && !frame) frame = requestAnimationFrame(render);
  }

  function jump(index: number) {
    if (index < 0) return;
    select(index);
    if (pins.matches) {
      const inset = parseFloat(getComputedStyle(sticky).top);
      const start = window.scrollY + story.getBoundingClientRect().top - inset;
      window.scrollTo({ top: start + scrollRange() * (index + .1) / chapters.length, behavior: 'instant' });
      schedule();
    } else {
      sticky.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  function followHash() {
    jump(chapters.findIndex((chapter) => `#${chapter.id}` === window.location.hash));
  }

  story.setAttribute('data-enhanced', '');
  track.removeAttribute('tabindex');
  select(0);
  schedule();
  followHash();

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    const index = chapters.findIndex((chapter) => `#${chapter.id}` === link.hash);
    if (index < 0) return;
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      jump(index);
      if (!sticky.contains(link) && event.detail === 0) nav[index].focus({ preventScroll: true });
    });
  });

  pins.addEventListener('change', schedule);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('hashchange', followHash);
}
