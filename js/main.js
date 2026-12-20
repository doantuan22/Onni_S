/* ==========================================================================
   Onni_S — Xưởng pixel Interactive Engine
   Mỗi hiệu ứng tự kiểm tra phần tử tồn tại để dùng chung an toàn cho trang con.
   Tôn trọng prefers-reduced-motion: reduce. Không có chế độ tối.
   ========================================================================== */
(() => {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  const MQ_MOBILE = window.matchMedia('(max-width: 960px)');
  const FINE_HOVER = window.matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  root.classList.add('js');

  const $ = id => document.getElementById(id);

  // Pixelify and the system monospace fallback have different glyph widths.
  const wordmark = document.querySelector('.ftr-wm');
  if (wordmark && document.fonts && CSS.supports('font-size', '1cqi')) {
    document.fonts.ready.then(() => {
      const range = document.createRange();
      range.selectNodeContents(wordmark);
      const width = range.getBoundingClientRect().width;
      if (width) {
        const em = parseFloat(getComputedStyle(wordmark).fontSize);
        wordmark.style.setProperty('--wordmark-size', `${100 * em / width}cqi`);
      }
    });
  }

  /* Dọn lớp .rv cũ nếu trang con chưa nâng cấp vẫn dùng js/main.js mới */
  document.querySelectorAll('.rv').forEach(el => el.classList.remove('rv', 'in'));

  /* ------------------------------------------------------------------------
     1. HEADER, THANH TIẾN TRÌNH PIXEL & MENU DI ĐỘNG LẤP Ô
     ------------------------------------------------------------------------ */
  const hdr = $('hdr');
  const mb = $('mb');
  const nav = $('nav');
  const mobTiles = $('mob-tiles');

  if (mobTiles && !mobTiles.children.length) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 48; i++) {
      const tile = document.createElement('span');
      const col = i % 6;
      const row = Math.floor(i / 6);
      tile.style.transitionDelay = `${((col + row) * 14)}ms`;
      frag.appendChild(tile);
    }
    mobTiles.appendChild(frag);
  }

  if (hdr && mb && nav) {
    const links = [...nav.querySelectorAll('a[href]')];
    const background = new Set();
    const setMenu = open => {
      if (open === hdr.classList.contains('open')) return;
      hdr.classList.toggle('open', open);
      mb.setAttribute('aria-expanded', String(open));
      mb.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
      document.body.classList.toggle('lock', open);
      if (open) {
        const outside = document.querySelectorAll(
          'body > :not(header, script, style), #hdr .mark, #hdr .hd-act > :not(#mb)'
        );
        for (const el of outside) {
          if (el.inert) continue;
          background.add(el);
          el.inert = true;
        }
        nav.scrollTop = 0;
        links[0]?.focus({ preventScroll: true });
      } else {
        for (const el of background) el.inert = false;
        background.clear();
        if (MQ_MOBILE.matches) mb.focus({ preventScroll: true });
      }
    };

    mb.addEventListener('click', () => setMenu(!hdr.classList.contains('open')));
    links.forEach(a => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('keydown', e => {
      if (!hdr.classList.contains('open')) return;
      if (e.key === 'Escape') {
        setMenu(false);
      } else if (e.key === 'Tab') {
        const items = [...links.filter(a => a.getClientRects().length), mb];
        const i = items.indexOf(document.activeElement);
        e.preventDefault();
        items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
      }
    });
    document.addEventListener('click', e => {
      if (hdr.classList.contains('open') && !e.target.closest('header')) setMenu(false);
    });
    MQ_MOBILE.addEventListener('change', e => {
      if (!e.matches) setMenu(false);
    });
  }

  /* Dropdown cảm ứng */
  const ddA = document.querySelector('.dd > a');
  if (ddA && ddA.parentElement) {
    const dd = ddA.parentElement;
    ddA.setAttribute('aria-haspopup', 'true');
    ddA.addEventListener('click', e => {
      if (!MQ_MOBILE.matches && window.matchMedia('(hover: none)').matches && !dd.classList.contains('open')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        dd.classList.add('open');
      }
    }, true);
    document.addEventListener('click', e => {
      if (!e.target.closest('.dd')) dd.classList.remove('open');
    });
  }

  /* Thanh tiến trình đọc bằng ô pixel ở mép dưới header */
  const prog = $('hdr-progress');
  const topBtn = $('totop');
  let progCells = [];
  if (prog) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 24; i++) {
      const cell = document.createElement('span');
      frag.appendChild(cell);
      progCells.push(cell);
    }
    prog.appendChild(frag);
  }

  if (progCells.length || topBtn) {
    let scrollRaf = 0;
    const applyScrollUi = () => {
      scrollRaf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      if (progCells.length) {
        const activeCount = Math.round(ratio * progCells.length);
        for (let i = 0; i < progCells.length; i++) {
          progCells[i].classList.toggle('on', i < activeCount);
          progCells[i].classList.toggle('head', activeCount > 0 && i === activeCount - 1);
        }
      }
      if (topBtn) {
        topBtn.classList.toggle('on', window.scrollY > 560);
      }
    };
    const queueScrollUi = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScrollUi);
    };
    window.addEventListener('scroll', queueScrollUi, { passive: true });
    window.addEventListener('resize', queueScrollUi, { passive: true });
    window.addEventListener('load', applyScrollUi);
    applyScrollUi();

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: RM.matches ? 'auto' : 'smooth' });
      });
    }
  }

  /* Subnav trang con (giữ tương thích) */
  const sn = $('subnav');
  if (sn && 'IntersectionObserver' in window) {
    const links = [...sn.querySelectorAll('a[href^="#"]')];
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const visible = new Set();
    const so = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const link = map.get(entry.target.id);
        if (entry.isIntersecting) visible.add(link);
        else visible.delete(link);
      }
      const a = [...visible].pop();
      links.forEach(l => l.classList.toggle('on', l === a));
      if (!a) return;
      const nv = a.parentElement;
      const ar = a.getBoundingClientRect();
      const nr = nv.getBoundingClientRect();
      nv.scrollTo({
        left: nv.scrollLeft + ar.left - nr.left - (nv.clientWidth - ar.width) / 2,
        behavior: RM.matches ? 'auto' : 'smooth'
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => {
      const target = document.getElementById(id);
      if (target) so.observe(target);
    });
  }

  /* ------------------------------------------------------------------------
     2. HIỆU ỨNG 1 — HERO CANVAS "LOGO TỰ RÁP" (41 ô x 4x4 = 656 hạt)
     ------------------------------------------------------------------------ */
  const heroCanvas = $('hero-canvas');
  if (heroCanvas && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    const LOGO_CELLS = [
      // Row 0
      [2, 0, '#38bdf8', 0], [3, 0, '#38bdf8', 0], [4, 0, '#2563eb', 0], [5, 0, '#2563eb', 0], [7, 0, '#f59e0b', 1],
      // Row 1
      [1, 1, '#38bdf8', 0], [2, 1, '#38bdf8', 0], [3, 1, '#2563eb', 0], [4, 1, '#2563eb', 0], [5, 1, '#2563eb', 0], [6, 1, '#2563eb', 0],
      // Row 2
      [0, 2, '#38bdf8', 0], [1, 2, '#38bdf8', 0], [2, 2, '#2563eb', 0], [5, 2, '#2563eb', 0], [6, 2, '#2563eb', 0], [7, 2, '#2563eb', 0],
      // Row 3
      [0, 3, '#38bdf8', 0], [1, 3, '#2563eb', 0], [6, 3, '#2563eb', 0], [7, 3, '#2563eb', 0],
      // Row 4
      [0, 4, '#2563eb', 0], [1, 4, '#2563eb', 0], [6, 4, '#1d4ed8', 0], [7, 4, '#1d4ed8', 0],
      // Row 5
      [0, 5, '#2563eb', 0], [1, 5, '#2563eb', 0], [2, 5, '#2563eb', 0], [5, 5, '#1d4ed8', 0], [6, 5, '#1d4ed8', 0], [7, 5, '#1d4ed8', 0],
      // Row 6
      [1, 6, '#2563eb', 0], [2, 6, '#2563eb', 0], [3, 6, '#2563eb', 0], [4, 6, '#2563eb', 0], [5, 6, '#1d4ed8', 0], [6, 6, '#1d4ed8', 0],
      // Row 7
      [2, 7, '#2563eb', 0], [3, 7, '#2563eb', 0], [4, 7, '#2563eb', 0], [5, 7, '#1d4ed8', 0]
    ];

    const particles = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 0;
    let cellSize = 8;
    let isCanvasVisible = true;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const layoutParticles = () => {
      const scatter = !RM.matches;
      let index = 0;
      const logoSpan = Math.min(width, height) * 0.64;
      const subStep = logoSpan / 32; // 8 cells * 4 sub-cells = 32
      cellSize = Math.max(3, Math.ceil(subStep - 1));
      const offsetX = (width - logoSpan) / 2;
      const offsetY = (height - logoSpan) / 2;

      for (let c = 0; c < LOGO_CELLS.length; c++) {
        const [gx, gy, color, spark] = LOGO_CELLS[c];
        for (let sy = 0; sy < 4; sy++) {
          for (let sx = 0; sx < 4; sx++) {
            const tx = offsetX + (gx * 4 + sx) * subStep;
            const ty = offsetY + (gy * 4 + sy) * subStep;
            const idx = index++;
            const particle = particles[idx];
            if (particle) {
              particle.tx = tx;
              particle.ty = ty;
              continue;
            }
            const angle = (idx * 2.39996) % (Math.PI * 2);
            const dist = scatter ? (90 + ((idx * 37) % 140)) : 0;
            particles.push({
              x: scatter ? tx + Math.cos(angle) * dist : tx,
              y: scatter ? ty + Math.sin(angle) * dist : ty,
              vx: 0,
              vy: 0,
              tx,
              ty,
              color,
              spark: Boolean(spark),
              phase: (sx + sy) * 0.45
            });
          }
        }
      }
    };

    const resizeCanvas = () => {
      const rect = heroCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (rect.width === width && rect.height === height && dpr === pixelRatio) return;
      pixelRatio = dpr;
      width = rect.width;
      height = rect.height;
      heroCanvas.width = Math.round(width * dpr);
      heroCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layoutParticles();
      if (RM.matches) drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.tx), Math.round(p.ty), cellSize, cellSize);
      }
    };

    const tick = (now) => {
      rafId = 0;
      if (!isCanvasVisible || document.hidden || RM.matches) return;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.005;
      const repulseR = 88;
      const repulseR2 = repulseR * repulseR;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Lò xo kéo về vị trí đích (ráp logo <= 1.2s)
        let ax = (p.tx - p.x) * 0.14;
        let ay = (p.ty - p.y) * 0.14;

        // Né con trỏ
        if (pointer.active) {
          const dx = p.x + cellSize * 0.5 - pointer.x;
          const dy = p.y + cellSize * 0.5 - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < repulseR2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const force = ((repulseR - d) / repulseR) * 14;
            ax += (dx / d) * force;
            ay += (dy / d) * force;
          }
        }

        p.vx = (p.vx + ax) * 0.72;
        p.vy = (p.vy + ay) * 0.72;
        p.x += p.vx;
        p.y += p.vy;

        if (p.spark) {
          const pulse = Math.sin(t + p.phase);
          ctx.fillStyle = pulse > 0.35 ? '#fbbf24' : p.color;
          const extra = pulse > 0.55 ? 1 : 0;
          ctx.fillRect(Math.round(p.x) - extra, Math.round(p.y) - extra, cellSize + extra * 2, cellSize + extra * 2);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), cellSize, cellSize);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const startCanvasLoop = () => {
      if (!rafId && isCanvasVisible && !document.hidden && !RM.matches) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopCanvasLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const explodeLogo = (cx, cy) => {
      if (RM.matches) return;
      const ox = cx ?? width * 0.5;
      const oy = cy ?? height * 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - ox;
        const dy = p.y - oy;
        const d = Math.hypot(dx, dy) || 1;
        const kick = 18 + ((i * 13) % 16);
        p.vx += (dx / d) * kick + Math.cos(i) * 4;
        p.vy += (dy / d) * kick + Math.sin(i) * 4;
      }
      startCanvasLoop();
    };

    heroCanvas.addEventListener('pointermove', e => {
      const rect = heroCanvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    heroCanvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
    heroCanvas.addEventListener('click', e => {
      const rect = heroCanvas.getBoundingClientRect();
      explodeLogo(e.clientX - rect.left, e.clientY - rect.top);
    });
    heroCanvas.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (!e.repeat) explodeLogo();
    });

    if ('IntersectionObserver' in window) {
      const co = new IntersectionObserver(entries => {
        isCanvasVisible = entries[0].isIntersecting;
        if (isCanvasVisible) startCanvasLoop();
        else stopCanvasLoop();
      }, { threshold: 0.05 });
      co.observe(heroCanvas);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopCanvasLoop();
      else startCanvasLoop();
    });

    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeCanvas).observe(heroCanvas);
    } else {
      window.addEventListener('resize', resizeCanvas, { passive: true });
    }

    resizeCanvas();
    const syncMotion = () => {
      heroCanvas.classList.toggle('is-interactive', !RM.matches);
      heroCanvas.tabIndex = RM.matches ? -1 : 0;
      heroCanvas.setAttribute('role', RM.matches ? 'img' : 'button');
      heroCanvas.setAttribute('aria-label', RM.matches ? 'Logo pixel Onni_S' : 'Tách hạt logo Onni_S');
      if (RM.matches) {
        stopCanvasLoop();
        drawStatic();
      } else {
        startCanvasLoop();
      }
    };
    syncMotion();
    RM.addEventListener('change', syncMotion);
  }

  /* ------------------------------------------------------------------------
     3. HIỆU ỨNG 2 — TÁCH TỪ TIÊU ĐỀ TRỒI LÊN ([data-split], giữ dấu TV)
     ------------------------------------------------------------------------ */
  const splitEls = [...document.querySelectorAll('[data-split]')];
  if (splitEls.length) {
    const splitNode = (el, counter) => {
      const children = [...el.childNodes];
      for (const node of children) {
        if (node.nodeType === Node.TEXT_NODE) {
          const parts = node.textContent.split(/([ \t\n\r]+)/);
          const frag = document.createDocumentFragment();
          for (const part of parts) {
            if (!part) continue;
            if (/^[ \t\n\r]+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const mask = document.createElement('span');
              mask.className = 'w-mask';
              const inner = document.createElement('span');
              inner.className = 'w-inner';
              inner.style.setProperty('--d', `${Math.min(counter.i * 40, 600)}ms`);
              inner.textContent = part;
              counter.i += 1;
              mask.appendChild(inner);
              frag.appendChild(mask);
            }
          }
          node.replaceWith(frag);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
          splitNode(node, counter);
        }
      }
    };

    splitEls.forEach(el => {
      if (!RM.matches) {
        splitNode(el, { i: 0 });
      }
      if (el.dataset.split === 'immediate' || RM.matches || !('IntersectionObserver' in window)) {
        requestAnimationFrame(() => el.classList.add('is-in'));
      }
    });

    const lazySplits = splitEls.filter(el => el.dataset.split !== 'immediate');
    if (lazySplits.length && !RM.matches) {
      const revealSplit = el => el.classList.add('is-in');
      if ('IntersectionObserver' in window) {
        const so = new IntersectionObserver((entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            revealSplit(entry.target);
            obs.unobserve(entry.target);
          }
        }, { threshold: 0.01 });
        lazySplits.forEach(el => so.observe(el));
      }
      const checkSplits = () => {
        for (const el of lazySplits) {
          if (el.classList.contains('is-in')) continue;
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.98 && r.bottom > 0) revealSplit(el);
        }
      };
      window.addEventListener('scroll', checkSplits, { passive: true });
      checkSplits();
    }
  }

  /* ------------------------------------------------------------------------
     4. HIỆU ỨNG 3 — HIỆN THEO CUỘN & MẶT NẠ PIXEL ([data-rv])
     ------------------------------------------------------------------------ */
  const rvEls = [...document.querySelectorAll('[data-rv]')];
  if (rvEls.length) {
    if (RM.matches || !('IntersectionObserver' in window)) {
      rvEls.forEach(el => el.classList.add('is-in'));
    } else {
      rvEls.forEach(el => {
        if (el.dataset.rv === 'pixel') {
          const mask = document.createElement('div');
          mask.className = 'px-mask';
          mask.setAttribute('aria-hidden', 'true');
          const frag = document.createDocumentFragment();
          for (let i = 0; i < 32; i++) {
            const tile = document.createElement('i');
            if (i % 11 === 3) tile.className = 'alt';
            else if (i === 7 || i === 22) tile.className = 'spk';
            const order = ((i * 7) % 12) * 18;
            tile.style.setProperty('--pd', `${order}ms`);
            frag.appendChild(tile);
          }
          mask.appendChild(frag);
          el.appendChild(mask);
        }
      });

      const revealEl = (el) => {
        if (el.classList.contains('is-in')) return;
        el.classList.add('is-in');
        if (el.dataset.rv === 'pixel') {
          setTimeout(() => el.classList.add('is-done'), 420);
        }
      };

      const ro = new IntersectionObserver((entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealEl(entry.target);
          obs.unobserve(entry.target);
        }
      }, { threshold: 0.01 });
      const checkRv = () => {
        for (const el of rvEls) {
          if (el.classList.contains('is-in')) continue;
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.98 && r.bottom > 0) revealEl(el);
        }
      };
      rvEls.forEach(el => ro.observe(el));
      window.addEventListener('scroll', checkRv, { passive: true });
      checkRv();
    }
  }

  /* ------------------------------------------------------------------------
     5. HIỆU ỨNG 4 — THẺ DỊCH VỤ CHỒNG STICKY (SCALE + DIM)
     ------------------------------------------------------------------------ */
  const svcStack = $('svc-stack');
  if (svcStack && !RM.matches) {
    const cards = [...svcStack.querySelectorAll('.svc-card')];
    if (cards.length > 1) {
      let stackActive = false;
      let stackRaf = 0;

      const updateStack = () => {
        stackRaf = 0;
        if (window.innerWidth <= 900) {
          cards.forEach(c => {
            c.style.transform = '';
            c.style.setProperty('--dim', '0');
          });
          return;
        }
        for (let i = 0; i < cards.length - 1; i++) {
          const cur = cards[i];
          const nxt = cards[i + 1];
          const curRect = cur.getBoundingClientRect();
          const nxtRect = nxt.getBoundingClientRect();
          const overlapStart = curRect.top + curRect.height * 0.88;
          const progress = Math.min(1, Math.max(0, (overlapStart - nxtRect.top) / (curRect.height * 0.55)));
          const scale = 1 - progress * 0.06; // 1 -> 0.94
          const dim = progress * 0.18;
          cur.style.transform = `scale(${scale.toFixed(4)})`;
          cur.style.setProperty('--dim', dim.toFixed(3));
        }
      };

      const onStackScroll = () => {
        if (stackActive && !stackRaf) stackRaf = requestAnimationFrame(updateStack);
      };

      if ('IntersectionObserver' in window) {
        const stObs = new IntersectionObserver(entries => {
          stackActive = entries[0].isIntersecting;
          if (stackActive) onStackScroll();
        }, { rootMargin: '120px 0px' });
        stObs.observe(svcStack);
      } else {
        stackActive = true;
      }

      window.addEventListener('scroll', onStackScroll, { passive: true });
      window.addEventListener('resize', onStackScroll, { passive: true });
      updateStack();
    }
  }

  /* ------------------------------------------------------------------------
     6. HIỆU ỨNG 6 — CÔNG TẮC NHẬN / KHÔNG NHẬN (LẬT Ô PIXEL)
     ------------------------------------------------------------------------ */
  const groups = document.querySelectorAll('.yesno[data-group]');
  const yesnoBtns = [...document.querySelectorAll('.yesno-btn[data-mode]')];
  if (groups.length && yesnoBtns.length) {

    const applyMode = (mode, animate) => {
      yesnoBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.mode === mode));
      });
      groups.forEach(group => {
        group.hidden = group.dataset.group !== mode;
        if (group.hidden || !animate || RM.matches) return;
        group.querySelectorAll('.yesno-item').forEach((item, i) => {
          item.style.setProperty('--fd', `${i * 45}ms`);
          item.classList.add('is-flipping');
        });
      });
    };

    applyMode('yes', false);
    yesnoBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('aria-pressed') === 'true') return;
        applyMode(btn.dataset.mode, true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. HIỆU ỨNG 7 — BẢNG ĐIỂM A+ (ĐÓNG MỘC SO LE)
     ------------------------------------------------------------------------ */
  const gradeBoxes = [...document.querySelectorAll('[data-grades]')];
  if (gradeBoxes.length) {
    gradeBoxes.forEach(box => {
      box.querySelectorAll('.grade-stamp').forEach((stamp, idx) => {
        stamp.style.setProperty('--sd', `${idx * 45}ms`);
      });
    });
    if (RM.matches || !('IntersectionObserver' in window)) {
      gradeBoxes.forEach(box => box.classList.add('is-in'));
    } else {
      const go = new IntersectionObserver((entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      }, { threshold: 0.01 });
      const checkGrades = () => {
        for (const box of gradeBoxes) {
          if (box.classList.contains('is-in')) continue;
          const r = box.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.98 && r.bottom > 0) box.classList.add('is-in');
        }
      };
      gradeBoxes.forEach(box => go.observe(box));
      window.addEventListener('scroll', checkGrades, { passive: true });
      checkGrades();
    }
  }

  /* ------------------------------------------------------------------------
     8. HIỆU ỨNG 8 — ĐƯỜNG RAY QUY TRÌNH THEO CUỘN (FALLBACK KHI CẦN)
     ------------------------------------------------------------------------ */
  const stepsWrap = $('steps-wrap');
  const supportsScrollTimeline = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: view()');
  if (stepsWrap && !RM.matches && !supportsScrollTimeline) {
    let stepsActive = false;
    let stepsRaf = 0;
    const updateRail = () => {
      stepsRaf = 0;
      const rect = stepsWrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const p = Math.min(1, Math.max(0.05, (vh * 0.85 - rect.top) / (vh * 0.55)));
      stepsWrap.style.setProperty('--rail-p', p.toFixed(3));
    };
    const onRailScroll = () => {
      if (stepsActive && !stepsRaf) stepsRaf = requestAnimationFrame(updateRail);
    };
    if ('IntersectionObserver' in window) {
      const rObs = new IntersectionObserver(entries => {
        stepsActive = entries[0].isIntersecting;
        if (stepsActive) onRailScroll();
      });
      rObs.observe(stepsWrap);
    } else {
      stepsActive = true;
    }
    window.addEventListener('scroll', onRailScroll, { passive: true });
    updateRail();
  }

  /* ------------------------------------------------------------------------
     9. HIỆU ỨNG 9 — BIÊN LAI GIÁ ĐẾM SỐ KHI HIỆN
     ------------------------------------------------------------------------ */
  const receiptEl = $('receipt');
  const countEls = [...document.querySelectorAll('[data-count]')];
  if (countEls.length) {
    const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const runCount = () => {
      countEls.forEach(el => {
        const target = Number(el.dataset.count);
        if (!Number.isFinite(target)) return;
        if (RM.matches) {
          el.textContent = fmt(target);
          return;
        }
        const dur = 360;
        const start = performance.now();
        const step = now => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = fmt(target * eased);
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = fmt(target);
        };
        requestAnimationFrame(step);
      });
    };

    if (receiptEl && !RM.matches && 'IntersectionObserver' in window) {
      let counted = false;
      const triggerCount = () => {
        if (counted) return;
        counted = true;
        runCount();
      };
      const rcObs = new IntersectionObserver((entries, obs) => {
        if (!entries[0].isIntersecting) return;
        triggerCount();
        obs.unobserve(receiptEl);
      }, { threshold: 0.01 });
      rcObs.observe(receiptEl);
      const checkReceipt = () => {
        if (counted) return;
        const r = receiptEl.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98 && r.bottom > 0) triggerCount();
      };
      window.addEventListener('scroll', checkReceipt, { passive: true });
      checkReceipt();
    } else {
      runCount();
    }
  }

  /* ------------------------------------------------------------------------
     10. HIỆU ỨNG 10 — NÚT NAM CHÂM & CON TRỎ PIXEL (GIỮ CON TRỎ HỆ THỐNG)
     ------------------------------------------------------------------------ */
  if (FINE_HOVER.matches && !RM.matches) {
    document.querySelectorAll('.magnet').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    const cursor = document.createElement('div');
    cursor.className = 'px-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let curRaf = 0;

    const moveCursor = () => {
      curRaf = 0;
      cx += (tx - cx) * 0.35;
      cy += (ty - cy) * 0.35;
      const offset = cursor.classList.contains('hover') ? 13 : 5;
      cursor.style.transform = `translate3d(${(cx - offset).toFixed(1)}px, ${(cy - offset).toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
        curRaf = requestAnimationFrame(moveCursor);
      }
    };

    window.addEventListener('pointermove', e => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add('on');
      const over = e.target && e.target.closest('a, button, summary, [role="button"]');
      cursor.classList.toggle('hover', Boolean(over));
      if (!curRaf) curRaf = requestAnimationFrame(moveCursor);
    }, { passive: true });

    document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
  }

  /* ------------------------------------------------------------------------
     11. HIỆU ỨNG 11 — CHUYỂN TRANG PIXEL
     ------------------------------------------------------------------------ */
  if (!RM.matches) {
    const TX_KEY = 'onni_px_tx';
    const buildCurtain = (startCovered) => {
      let c = document.querySelector('.px-curtain');
      if (c) return c;
      c = document.createElement('div');
      c.className = startCovered ? 'px-curtain cover' : 'px-curtain';
      c.setAttribute('aria-hidden', 'true');
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 60; i++) {
        const tile = document.createElement('i');
        const col = i % 10;
        const row = Math.floor(i / 10);
        tile.style.setProperty('--td', `${(col + row) * 10}ms`);
        frag.appendChild(tile);
      }
      c.appendChild(frag);
      document.body.appendChild(c);
      return c;
    };

    try {
      if (sessionStorage.getItem(TX_KEY) === '1') {
        sessionStorage.removeItem(TX_KEY);
        const curtain = buildCurtain(true);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => curtain.classList.remove('cover'));
        });
      }
    } catch {}

    window.addEventListener('pageshow', () => {
      const c = document.querySelector('.px-curtain.cover');
      if (c) c.classList.remove('cover');
    });

    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank' || a.hasAttribute('download')) return;

      let dest;
      try {
        dest = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.hash) return;

      e.preventDefault();
      try { sessionStorage.setItem(TX_KEY, '1'); } catch {}
      const curtain = buildCurtain(false);
      void curtain.offsetWidth;
      curtain.classList.add('cover');
      let pending = true;
      const navigate = () => {
        if (!pending) return;
        pending = false;
        clearTimeout(deadline);
        window.location.href = dest.href;
      };
      const deadline = setTimeout(navigate, 450);
      const lastTile = curtain.lastElementChild;
      lastTile.getAnimations?.()[0]?.finished.then(navigate, () => {});
    });
  }

  /* ------------------------------------------------------------------------
     12. HIỆU ỨNG 12 — CTA EMAIL VỠ Ô PIXEL & SAO CHÉP CON DẤU
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-scatter]').forEach(el => {
    if (RM.matches) return;
    const text = el.textContent;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.className = 'ch';
      span.textContent = text[i];
      const tx = ((i * 7) % 9) - 4;
      const ty = ((i * 11) % 13) - 6;
      span.style.setProperty('--tx', `${tx}px`);
      span.style.setProperty('--ty', `${ty}px`);
      frag.appendChild(span);
    }
    el.textContent = '';
    el.appendChild(frag);
  });

  document.querySelectorAll('[data-copy]').forEach(btn => {
    const initText = btn.textContent;
    const initAria = btn.getAttribute('aria-label');
    const container = btn.closest('section, address, .channels, main') || document;
    const statusEl = container.querySelector('[role="status"]');
    let timer = 0;

    btn.addEventListener('click', async () => {
      clearTimeout(timer);
      const val = btn.dataset.copy || '';
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(val);
          copied = true;
        }
      } catch {}

      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = val;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          copied = document.execCommand('copy');
          ta.remove();
        } catch {}
      }

      if (copied) {
        btn.textContent = 'ĐÃ CHÉP ✓';
        btn.classList.add('is-stamped');
        if (initAria) btn.setAttribute('aria-label', 'Đã chép');
        if (statusEl) statusEl.textContent = `Đã chép ${val}.`;
      } else {
        btn.textContent = 'CHÉP THỦ CÔNG';
        if (statusEl) statusEl.textContent = `Hãy chọn và sao chép trực tiếp: ${val}.`;
      }

      timer = setTimeout(() => {
        btn.textContent = initText;
        btn.classList.remove('is-stamped');
        if (initAria) btn.setAttribute('aria-label', initAria);
      }, 1800);
    });
  });
})();
