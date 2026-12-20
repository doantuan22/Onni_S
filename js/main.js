{
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const MQ_MOBILE = matchMedia('(max-width: 960px)'); /* đồng bộ breakpoint 960px với css/style.css */
  const root = document.documentElement;
  root.classList.add('js');
  const $ = id => document.getElementById(id);

  /* Hiện dần khi cuộn tới; gỡ .rv sau khi xong */
  const finishRv = el => el.classList.remove('rv', 'in');
  const rvEls = document.querySelectorAll('.rv');
  if (rvEls.length) {
    if (RM.matches || !('IntersectionObserver' in window)) {
      rvEls.forEach(finishRv);
    } else {
      const io = new IntersectionObserver(es => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          io.unobserve(el);
          el.classList.add('in');
          const d = parseFloat(getComputedStyle(el).transitionDelay) || 0;
          const tid = setTimeout(() => finishRv(el), d * 1000 + 450);
          el.addEventListener('transitionend', ev => {
            if (ev.target === el && ev.propertyName === 'opacity') {
              clearTimeout(tid);
              finishRv(el);
            }
          }, { once: true });
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      rvEls.forEach(el => io.observe(el));
    }
  }

  /* Header + menu di động */
  const hdr = $('hdr');
  const mb = $('mb');
  const nav = $('nav');
  if (hdr && mb) {
    const setMenu = o => {
      hdr.classList.toggle('open', o);
      mb.setAttribute('aria-expanded', String(o));
      mb.setAttribute('aria-label', o ? 'Đóng menu' : 'Mở menu');
      document.body.classList.toggle('lock', o && MQ_MOBILE.matches);
    };
    mb.addEventListener('click', () => setMenu(!hdr.classList.contains('open')));
    if (nav) {
      nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    }
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && hdr.classList.contains('open')) {
        setMenu(false);
        mb.focus();
      }
    });
    document.addEventListener('click', e => {
      if (hdr.classList.contains('open') && !e.target.closest('header')) setMenu(false);
    });
    MQ_MOBILE.addEventListener('change', e => {
      if (!e.matches) setMenu(false);
    });
  }

  /* Chủ đề sáng / tối */
  const tg = $('tg');
  if (tg) {
    const getTheme = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const syncTg = () => {
      const dark = getTheme() === 'dark';
      tg.setAttribute('aria-pressed', String(dark));
      tg.setAttribute('aria-label', dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    };
    syncTg();
    tg.addEventListener('click', () => {
      const next = getTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch {}
      syncTg();
    });
  }

  /* Cuộn trang: thu gọn header và hiện nút lên đầu trang */
  const topBtn = $('totop');
  if (hdr || topBtn) {
    let scrollRaf = 0;
    const applyScroll = () => {
      scrollRaf = 0;
      const y = scrollY;
      const sc = y > 16;
      root.classList.toggle('hs', sc);
      if (hdr) hdr.classList.toggle('s', sc);
      if (topBtn) topBtn.classList.toggle('on', y > 600);
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScroll);
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('load', applyScroll);
    applyScroll();
    if (topBtn) {
      topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: RM.matches ? 'auto' : 'smooth' }));
    }
  }

  /* Sao chép email, số điện thoại */
  document.querySelectorAll('[data-copy]').forEach(b => {
    const initText = b.textContent;
    const initAria = b.getAttribute('aria-label');
    let timer = 0;
    b.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(b.dataset.copy || '');
        b.textContent = 'Đã sao chép';
        if (initAria) b.setAttribute('aria-label', 'Đã sao chép');
      } catch {
        b.textContent = 'Sao chép thủ công';
        if (initAria) b.setAttribute('aria-label', 'Hãy sao chép thủ công');
      }
      timer = setTimeout(() => {
        b.textContent = initText;
        if (initAria) b.setAttribute('aria-label', initAria);
      }, 1800);
    });
  });

  /* Màn cảm ứng rộng: chạm lần đầu mở menu con, chạm lần hai chuyển trang */
  const ddA = document.querySelector('.dd>a');
  if (ddA && ddA.parentElement) {
    const dd = ddA.parentElement;
    ddA.setAttribute('aria-haspopup', 'true');
    ddA.addEventListener('click', e => {
      if (!MQ_MOBILE.matches && matchMedia('(hover: none)').matches && !dd.classList.contains('open')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        dd.classList.add('open');
      }
    }, true);
    document.addEventListener('click', e => {
      if (!e.target.closest('.dd')) dd.classList.remove('open');
    });
  }

  /* FAQ mở mượt (tắt khi reduced-motion) */
  if (!RM.matches) {
    document.querySelectorAll('.faq details').forEach(det => {
      const sum = det.querySelector('summary');
      const ans = sum ? sum.nextElementSibling : null;
      if (!sum || !ans) return;
      let anim = null;
      sum.addEventListener('click', e => {
        if (RM.matches) return;
        e.preventDefault();
        if (anim) { anim.cancel(); anim = null; det.style.height = ''; }
        if (det.open) {
          const h = det.offsetHeight;
          const sh = sum.offsetHeight;
          det.style.height = h + 'px';
          anim = det.animate({ height: [h + 'px', sh + 'px'] }, { duration: 220, easing: 'cubic-bezier(.22,.7,.2,1)' });
          ans.animate({ opacity: [1, 0] }, { duration: 150, easing: 'ease-out' });
          anim.onfinish = () => { det.open = false; det.style.height = ''; anim = null; };
        } else {
          const sh = det.offsetHeight;
          det.open = true;
          const eh = det.offsetHeight;
          det.style.height = sh + 'px';
          anim = det.animate({ height: [sh + 'px', eh + 'px'] }, { duration: 250, easing: 'cubic-bezier(.22,.7,.2,1)' });
          ans.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease-out' });
          anim.onfinish = () => { det.style.height = ''; anim = null; };
        }
      });
    });
  }

  /* Hook đếm số [data-n] (giữ tương thích nếu trang dùng) */
  const numEls = document.querySelectorAll('[data-n]');
  if (numEls.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver(es => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        const b = e.target;
        const n = Number(b.dataset.n);
        const suf = b.dataset.s || '';
        const pre = b.dataset.p || '';
        cio.unobserve(b);
        if (!Number.isFinite(n)) continue;
        if (RM.matches) { b.textContent = pre + n + suf; continue; }
        const t0 = performance.now();
        const dur = 900;
        const tick = t => {
          const p = Math.min(1, (t - t0) / dur);
          const v = Math.round(n * (1 - Math.pow(1 - p, 3)));
          b.textContent = pre + v + suf;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.6 });
    numEls.forEach(b => {
      if (RM.matches) b.textContent = (b.dataset.p || '') + b.dataset.n + (b.dataset.s || '');
      cio.observe(b);
    });
  }

  /* Thanh điều hướng trong trang: đánh dấu mục đang xem */
  const sn = $('subnav');
  if (sn && 'IntersectionObserver' in window) {
    const links = [...sn.querySelectorAll('a[href^="#"]')];
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const so = new IntersectionObserver(es => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        links.forEach(l => l.classList.remove('on'));
        const a = map.get(e.target.id);
        if (a && a.parentElement) {
          a.classList.add('on');
          const nv = a.parentElement;
          const ar = a.getBoundingClientRect();
          const nr = nv.getBoundingClientRect();
          nv.scrollTo({
            left: nv.scrollLeft + ar.left - nr.left - (nv.clientWidth - ar.width) / 2,
            behavior: RM.matches ? 'auto' : 'smooth'
          });
        }
      }
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((a, id) => {
      const t = document.getElementById(id);
      if (t) so.observe(t);
    });
  }
}
