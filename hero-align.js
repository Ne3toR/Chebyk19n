(() => {
  const main = document.querySelector('main');
  if (!main) return;
  let previous, observed;
  const syncHero = () => {
    const hero = main.querySelector('.hero');
    if (hero === previous) return;
    if (observed) observed.disconnect();
    previous = hero;
    if (!hero) return;
    const row = hero.querySelector('.hero-top');
    const reel = hero.querySelector('.showreel');
    if (!row || !reel) return;
    let last = 0;
    const useVideoWidth = () => {
      if (!reel.isConnected) return;
      const width = reel.getBoundingClientRect().width;
      if (width > 0 && Math.abs(last - width) > .05) {
        row.style.setProperty('--hero-grid-width', width+'px');
        row.classList.add('hero-grid-aligned');
        last = width;
      }
    };
    observed = new ResizeObserver(useVideoWidth);
    observed.observe(reel);
    useVideoWidth();
  };
  new MutationObserver(syncHero).observe(main,{childList:true});
  syncHero();
})();
