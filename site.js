const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');
if (menuButton && menu) {
  const closeMenu = () => {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = menuButton.dataset.openLabel;
  };
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? menuButton.dataset.closeLabel : menuButton.dataset.openLabel;
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });
}

const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    cards.forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
      if (!card.hidden) visible++;
    });
    const count = document.getElementById('result-count');
    if (count) count.textContent = count.dataset.countTemplate.replace('{count}', visible);
  });
});

const languageSwitch = document.querySelector('.language-switch');
if (languageSwitch) {
  document.addEventListener('click', event => {
    if (!languageSwitch.contains(event.target)) languageSwitch.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && languageSwitch.open) {
      languageSwitch.open = false;
      languageSwitch.querySelector('summary').focus();
    }
  });
  languageSwitch.querySelectorAll('a').forEach(link => {
    if (location.hash) link.hash = location.hash;
  });
}

const hero = document.querySelector('.company-hero');
if (hero) {
  const slides = [...hero.querySelectorAll('.hero-slide')];
  let current = 0;
  let loading = false;
  const show = async index => {
    const next = (index + slides.length) % slides.length;
    if (loading || next === current) return;
    const picture = slides[next].querySelector('img');
    loading = true;
    if (picture.dataset.src) {
      if (picture.dataset.srcset) picture.srcset = picture.dataset.srcset;
      picture.src = picture.dataset.src;
      try { await picture.decode(); } catch { loading = false; return; }
      delete picture.dataset.src;
      delete picture.dataset.srcset;
    }
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === next);
      slide.setAttribute('aria-hidden', String(i !== next));
    });
    current = next;
    hero.querySelector('.hero-counter').textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    hero.querySelector('.hero-scene').textContent = slides[next].dataset.caption;
    loading = false;
  };
  hero.querySelector('.hero-prev').addEventListener('click', () => show(current - 1));
  hero.querySelector('.hero-next').addEventListener('click', () => show(current + 1));
}

document.querySelectorAll('.concept-toggle').forEach(button => {
  const picture = button.parentElement.querySelector('img');
  if (picture.srcset) picture.dataset.stillSrcset = picture.srcset;
  button.addEventListener('click', () => {
    const playing = button.getAttribute('aria-pressed') !== 'true';
    if (playing) picture.removeAttribute('srcset');
    else if (picture.dataset.stillSrcset) picture.srcset = picture.dataset.stillSrcset;
    picture.src = playing ? picture.dataset.motion : picture.dataset.still;
    button.setAttribute('aria-pressed', String(playing));
    button.textContent = playing ? button.dataset.stopLabel + ' Ⅱ' : button.dataset.playLabel + ' ▶';
  });
});

document.querySelectorAll('[data-copy-email]').forEach(button => {
  const feedback = button.parentElement.querySelector('[role="status"]');
  button.addEventListener('click', async () => {
    button.disabled = true;
    feedback.textContent = '';
    let copied = false;
    let timer;
    try {
      await Promise.race([
        navigator.clipboard.writeText(button.dataset.copyEmail),
        new Promise((_, reject) => { timer = setTimeout(reject, 1500); })
      ]);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = button.dataset.copyEmail;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      button.focus({preventScroll: true});
    } finally { clearTimeout(timer); }
    feedback.textContent = copied ? button.dataset.copiedLabel : button.dataset.copyErrorLabel;
    button.disabled = false;
  });
});

document.querySelectorAll('.case-video').forEach(section => {
  section.addEventListener('toggle', () => {
    const frame = section.querySelector('iframe');
    if (section.open) frame.src = frame.dataset.src;
    else frame.removeAttribute('src');
  });
});

document.querySelectorAll('.location-tabs').forEach(tablist => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const select = tab => {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !active;
      const frame = panel.querySelector('iframe[data-src]');
      if (active && frame && !frame.hasAttribute('src')) {
        frame.hidden = false;
        frame.src = frame.dataset.src;
      }
    });
  };
  tabs.forEach(tab => tab.addEventListener('click', () => select(tab)));
  tablist.addEventListener('keydown', event => {
    const index = tabs.indexOf(document.activeElement);
    if (index < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
      (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    select(tabs[next]);
    tabs[next].focus();
  });
});
