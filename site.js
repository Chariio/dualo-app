(() => {
  const video = document.getElementById('preview');
  const toggle = document.getElementById('video-toggle');
  if (video && toggle) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let userPaused = reduce.matches;
    const sync = () => { toggle.textContent = video.paused ? 'Play preview' : 'Pause preview'; };
    const play = () => { const p = video.play(); if (p) p.catch(sync); };
    video.muted = true;
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    if (userPaused) video.pause(); else play();
    toggle.addEventListener('click', () => {
      if (video.paused) { userPaused = false; play(); }
      else { userPaused = true; video.pause(); }
      sync();
    });
    sync();
  }

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function selectTab(tab) {
    tabs.forEach(t => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(i + 1) % tabs.length];
        selectTab(next); next.focus();
      }
    });
  });
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    const rail = [...document.querySelectorAll('.rail')].find(r => !r.hidden);
    if (rail) rail.scrollBy({left: Number(btn.dataset.scroll) * rail.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }));

  const dialog = document.getElementById('lightbox');
  if (dialog && dialog.showModal) {
    document.querySelectorAll('[data-full]').forEach(btn => btn.addEventListener('click', () => {
      const im = dialog.querySelector('img');
      im.src = btn.dataset.full;
      im.alt = btn.querySelector('img').alt;
      dialog.showModal();
    }));
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  }

  const sizes = [...document.querySelectorAll('[data-size]')];
  sizes.forEach(btn => btn.addEventListener('click', () => {
    document.getElementById('text-sample').style.fontSize = btn.dataset.size + 'px';
    sizes.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  }));
  const apps = {
    notes: ['Notes','Weekend plans','Write a note, check your files, or jump to another app from the Dock.'],
    browser: ['Browser','Explore Old San Juan','Open your favorite websites on your Mac and browse from anywhere.'],
    files: ['Files','Recent documents','Find your documents and switch back to another app with one tap.']
  };
  document.querySelectorAll('[data-app]').forEach(btn => btn.addEventListener('click', () => {
    const a = apps[btn.dataset.app];
    document.getElementById('split-title').textContent = a[0];
    document.getElementById('split-heading').textContent = a[1];
    document.getElementById('split-text').textContent = a[2];
    document.querySelectorAll('[data-app]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  }));

  const copy = document.getElementById('copy-link');
  if (copy) copy.addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try { await navigator.clipboard.writeText(copy.dataset.copy); status.textContent = 'Copied'; }
    catch { status.textContent = 'Select the link above to copy it.'; }
    setTimeout(() => status.textContent = '', 3000);
  });
})();
