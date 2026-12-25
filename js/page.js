/* ==========================================================================
   Onni_S — Chuyển trang bằng lưới ô vuông
   Nạp trong <head> để màn che có mặt ngay từ khung hình đầu của trang mới.
   Header nằm trên màn che nên đứng yên, chỉ phần nội dung bên dưới đổi.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const KEY = 'onni_px_tx';
  const TILE = 130;       // cạnh ô, px
  const SPREAD = 170;     // độ trễ từ góc trên trái tới góc dưới phải, ms
  const GROW = 260;       // khớp với transition của .px-curtain i
  const FONT_WAIT = 300;  // chờ font tối đa trước khi mở màn, ms
  const STUCK = 5000;     // tự mở lại nếu không sang được trang mới, ms

  let curtain = null;

  const buildCurtain = covered => {
    curtain?.remove();
    const cols = Math.max(3, Math.round(window.innerWidth / TILE));
    const rows = Math.max(4, Math.round(window.innerHeight / TILE));
    curtain = document.createElement('div');
    curtain.className = covered ? 'px-curtain cover' : 'px-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.style.gridTemplate = `repeat(${rows}, 1fr) / repeat(${cols}, 1fr)`;
    for (let i = 0; i < cols * rows; i++) {
      const tile = document.createElement('i');
      const along = ((i % cols) / (cols - 1) + Math.floor(i / cols) / (rows - 1)) / 2;
      tile.style.setProperty('--td', `${Math.round(along * SPREAD)}ms`);
      curtain.appendChild(tile);
    }
    root.appendChild(curtain);
  };

  const openCurtain = () => {
    const c = curtain;
    if (!c) return;
    curtain = null;
    c.classList.add('leave');
    c.classList.remove('cover');
    setTimeout(() => c.remove(), SPREAD + GROW + 80);
  };

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  /* Vào trang: màn đang che sẵn, chờ nội dung và font rồi mở */
  let entering = false;
  try {
    entering = sessionStorage.getItem(KEY) === '1';
    sessionStorage.removeItem(KEY);
  } catch {}

  if (entering) {
    buildCurtain(true);
    window.onniPageReady = new Promise(resolve => {
      document.addEventListener('DOMContentLoaded', async () => {
        await Promise.race([document.fonts?.ready, wait(FONT_WAIT)]);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          openCurtain();
          resolve();
        }));
      });
    });
  }

  /* Quay lại bằng nút Back: trang lấy từ bộ nhớ đệm có thể còn màn che */
  window.addEventListener('pageshow', e => {
    if (e.persisted) openCurtain();
  });

  const pagePath = url => url.pathname.replace(/index\.html$/, '');

  const internalLink = target => {
    const a = target.closest?.('a[href]');
    if (!a || a.hasAttribute('download') || (a.target && a.target !== '_self')) return null;
    const dest = new URL(a.href, location.href);
    return dest.protocol === location.protocol && dest.host === location.host ? dest : null;
  };

  /* Tải trước trang khi người dùng rê chuột hoặc chạm vào liên kết */
  if (location.protocol !== 'file:') {
    const fetched = new Set([pagePath(location)]);
    const prefetch = e => {
      const dest = internalLink(e.target);
      if (!dest || fetched.has(pagePath(dest))) return;
      fetched.add(pagePath(dest));
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = dest.pathname + dest.search;
      document.head.appendChild(link);
    };
    document.addEventListener('pointerover', prefetch, { passive: true });
    document.addEventListener('focusin', prefetch);
  }

  /* Rời trang: phủ kín rồi mới chuyển */
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const dest = internalLink(e.target);
    if (!dest) return;

    if (pagePath(dest) === pagePath(location) && dest.search === location.search) {
      if (dest.hash) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    e.preventDefault();
    if (curtain?.classList.contains('cover')) return;
    buildCurtain(false);
    void curtain.offsetWidth;
    curtain.classList.add('cover');
    setTimeout(() => {
      try { sessionStorage.setItem(KEY, '1'); } catch {}
      location.href = dest.href;
      setTimeout(openCurtain, STUCK);
    }, SPREAD + GROW);
  });
})();
