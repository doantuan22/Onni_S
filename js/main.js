{
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const MQ_MOBILE = matchMedia('(max-width: 960px)');
  const root = document.documentElement;
  root.classList.add('js');
  const $ = id => document.getElementById(id);

  /* Gỡ lớp .rv cũ nếu còn trên trang chưa sửa để nội dung hiện ngay */
  document.querySelectorAll('.rv').forEach(el => el.classList.remove('rv', 'in'));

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

  /* Nút lên đầu trang */
  const topBtn = $('totop');
  if (topBtn) {
    let scrollRaf = 0;
    const applyScroll = () => {
      scrollRaf = 0;
      topBtn.classList.toggle('on', scrollY > 600);
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScroll);
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('load', applyScroll);
    applyScroll();
    topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: RM.matches ? 'auto' : 'smooth' }));
  }

  /* Sao chép email, số điện thoại */
  document.querySelectorAll('[data-copy]').forEach(b => {
    const initText = b.textContent;
    const initAria = b.getAttribute('aria-label');
    const container = b.closest('address, .channels, section, main') || document;
    const statusEl = container.querySelector('[role="status"]');
    let timer = 0;
    b.addEventListener('click', async () => {
      clearTimeout(timer);
      const val = b.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(val);
        b.textContent = 'Đã sao chép';
        if (initAria) b.setAttribute('aria-label', 'Đã sao chép');
        if (statusEl) statusEl.textContent = `Đã sao chép ${val}.`;
      } catch {
        b.textContent = 'Sao chép thủ công';
        if (initAria) b.setAttribute('aria-label', 'Hãy sao chép thủ công');
        if (statusEl) statusEl.textContent = 'Không sao chép được. Bạn hãy chọn và sao chép trực tiếp thông tin bên trên.';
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

  /* Hook đếm số [data-n] (giữ tương thích nếu trang dùng) */
  const numEls = document.querySelectorAll('[data-n]');
  if (numEls.length) {
    numEls.forEach(b => {
      const n = Number(b.dataset.n);
      if (Number.isFinite(n)) {
        b.textContent = (b.dataset.p || '') + n + (b.dataset.s || '');
      }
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
