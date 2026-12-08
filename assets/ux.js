/**
 * Dr. Midhun Physiotherapy - Progressive Enhancement UX Suite
 * Pure vanilla ES5/ES6 module (zero build tools, zero external runtime dependencies).
 * Respects prefers-reduced-motion and preserves semantic HTML & WCAG accessibility.
 */
(function () {
  'use strict';

  const reducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  function createSvgIcon(paths, size) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(size || 16));
    svg.setAttribute('height', String(size || 16));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    paths.forEach((d) => {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  // Fallback light-dismiss for Safari (browsers without <dialog closedby>)
  function enableDialogLightDismissFallback(dialogEl) {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    dialogEl.addEventListener('click', (event) => {
      if (event.target !== dialogEl) return;
      const rect = dialogEl.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (isDialogContent) return;
      dialogEl.close();
    });
  }

  /* ------------------------------------------------------------------------
     1. Stacked Toast Notifications (Sonner UX)
     ------------------------------------------------------------------------ */
  const toaster = document.createElement('div');
  toaster.className = 'ux-toaster';
  toaster.setAttribute('aria-live', 'polite');
  toaster.setAttribute('aria-atomic', 'false');
  document.body.appendChild(toaster);

  function showToast(message) {
    if (!message) return;
    while (toaster.children.length >= 3) {
      toaster.firstElementChild.remove();
    }
    const toast = document.createElement('div');
    toast.className = 'ux-toast';
    const icon = createSvgIcon(['M20 6L9 17l-5-5'], 16);
    icon.classList.add('ux-toast-icon');
    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(icon);
    toast.appendChild(text);
    toaster.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 200);
    }, 2400);
  }

  function copyWithToast(value, label) {
    if (!value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => {
        showToast((label || 'Copied') + ': ' + value);
      }).catch(() => {
        showToast('Ready to copy: ' + value);
      });
      return;
    }
    showToast(value);
  }

  /* ------------------------------------------------------------------------
     2. Hover Link Prefetching (Instant Multi-Page Transitions)
     ------------------------------------------------------------------------ */
  const prefetchedUrls = new Set();
  function prefetchUrl(href) {
    if (!href || prefetchedUrls.has(href)) return;
    if (href.startsWith('#') || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return;
    }
    prefetchedUrls.add(href);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = href;
    document.head.appendChild(link);
  }

  document.querySelectorAll('a[href$=".html"]').forEach((a) => {
    const href = a.getAttribute('href');
    a.addEventListener('mouseenter', () => prefetchUrl(href), { passive: true, once: true });
    a.addEventListener('focus', () => prefetchUrl(href), { passive: true, once: true });
  });

  /* ------------------------------------------------------------------------
     3. Scroll Progress Bar, Native Scroll-State FABs & Smooth Anchor Scroll
     ------------------------------------------------------------------------ */
  const progressWrap = document.createElement('div');
  progressWrap.className = 'ux-scroll-progress';
  progressWrap.setAttribute('aria-hidden', 'true');
  const progressBar = document.createElement('div');
  progressBar.className = 'ux-scroll-progress-bar';
  progressWrap.appendChild(progressBar);
  document.body.appendChild(progressWrap);

  const floatActions = document.createElement('div');
  floatActions.className = 'ux-floating-actions';

  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'ux-top-btn';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.appendChild(createSvgIcon(['M18 15l-6-6-6 6'], 18));
  floatActions.appendChild(topBtn);

  const mobileBookFab = document.createElement('button');
  mobileBookFab.type = 'button';
  mobileBookFab.className = 'ux-mobile-book-fab';
  mobileBookFab.setAttribute('aria-label', 'Quick book or contact Dr. Midhun');
  mobileBookFab.appendChild(createSvgIcon([
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'
  ], 15));
  const fabText = document.createElement('span');
  fabText.textContent = 'Book / Contact';
  mobileBookFab.appendChild(fabText);
  floatActions.appendChild(mobileBookFab);
  document.body.appendChild(floatActions);

  function smoothScrollToY(targetY) {
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamped = Math.max(0, Math.min(maxY, targetY));
    if (reducedMotion) {
      window.scrollTo(0, clamped);
      return;
    }
    window.scrollTo({ top: clamped, behavior: 'smooth' });
  }

  // Fallback for scroll-driven progress bar when animation-timeline: scroll() is unsupported
  const supportsScrollTimeline = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline', 'scroll()');
  if (!supportsScrollTimeline && !reducedMotion) {
    const updateScrollProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // Fallback for @container scroll-state(scrollable: top) via IntersectionObserver top sentinel
  const supportsScrollState = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('container-type', 'scroll-state');
  if (!supportsScrollState) {
    if ('IntersectionObserver' in window) {
      const sentinel = document.createElement('div');
      sentinel.className = 'ux-scroll-sentinel';
      sentinel.setAttribute('aria-hidden', 'true');
      document.body.prepend(sentinel);
      const sentinelObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const showFloat = !entry.isIntersecting;
          topBtn.classList.toggle('is-visible', showFloat);
          mobileBookFab.classList.toggle('is-visible', showFloat);
        });
      });
      sentinelObserver.observe(sentinel);
    } else {
      topBtn.classList.add('is-visible');
      mobileBookFab.classList.add('is-visible');
    }
  }

  // Return focus to main region if a scroll-dependent floating control hides while focused
  [topBtn, mobileBookFab].forEach((btn) => {
    btn.addEventListener('focusout', (e) => {
      if (e.relatedTarget) return;
      if (window.getComputedStyle(btn).visibility === 'hidden') {
        const focusTarget = document.getElementById('main-content') || document.querySelector('main') || document.body;
        if (focusTarget && focusTarget !== document.body && !focusTarget.hasAttribute('tabindex')) {
          focusTarget.setAttribute('tabindex', '-1');
        }
        if (focusTarget && typeof focusTarget.focus === 'function') {
          focusTarget.focus({ preventScroll: true });
        }
      }
    });
  });

  topBtn.addEventListener('click', () => {
    smoothScrollToY(0);
  });

  // Sticky-header offset compensation for in-page hash links
  document.addEventListener('click', (e) => {
    const anchor = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!anchor) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    const header = document.getElementById('siteHeader');
    const offset = header ? header.getBoundingClientRect().height + 14 : 88;
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    smoothScrollToY(y);
    if (history.replaceState) {
      history.replaceState(null, '', hash);
    }
  });

  /* ------------------------------------------------------------------------
     4. Choreographed Scroll Reveals & Pointer Spotlight Cards
     ------------------------------------------------------------------------ */
  const revealSelectors = [
    '.blog-card',
    '.infographic-wrap'
  ];

  const revealTargets = Array.from(document.querySelectorAll(revealSelectors.join(', ')));

  if (!reducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    const viewportCutoff = window.innerHeight * 0.92;
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportCutoff) {
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.setProperty('--ux-delay', Math.min(idx * 55, 280) + 'ms');
        el.classList.add('ux-reveal');
      }
    });

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -48px 0px', threshold: 0.06 });

    revealTargets.forEach((el) => {
      if (el.classList.contains('ux-reveal')) {
        revealObserver.observe(el);
      }
    });
  }

  const spotlightSelectors = [
    '.blog-card'
  ];

  document.querySelectorAll(spotlightSelectors.join(', ')).forEach((card) => {
    card.classList.add('ux-spotlight-card');
    let rafPending = false;
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--ux-mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--ux-my', (e.clientY - rect.top) + 'px');
        rafPending = false;
      });
    }, { passive: true });
  });

  /* ------------------------------------------------------------------------
     5. Smooth FAQ Accordion Animation (details/summary)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('details.faq-item').forEach((details) => {
    const summary = details.querySelector('summary');
    const body = details.querySelector('p');
    if (!summary || !body || reducedMotion || typeof details.animate !== 'function') return;

    let anim = null;
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      if (anim) anim.cancel();
      const isOpen = details.hasAttribute('open');
      const startHeight = details.offsetHeight;

      if (isOpen) {
        const summaryHeight = summary.offsetHeight + 36;
        details.style.overflow = 'hidden';
        anim = details.animate(
          { height: [startHeight + 'px', summaryHeight + 'px'] },
          { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        anim.onfinish = () => {
          details.removeAttribute('open');
          details.style.height = '';
          details.style.overflow = '';
          anim = null;
        };
      } else {
        details.setAttribute('open', '');
        const endHeight = details.offsetHeight;
        details.style.overflow = 'hidden';
        anim = details.animate(
          { height: [startHeight + 'px', endHeight + 'px'] },
          { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        anim.onfinish = () => {
          details.style.height = '';
          details.style.overflow = '';
          anim = null;
        };
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Medical Figure & Portrait Lightbox Zoom (medium-zoom UX)
     ------------------------------------------------------------------------ */
  const zoomImages = Array.from(
    document.querySelectorAll('.infographic-wrap img, .about-portrait-frame img')
  );

  if (zoomImages.length > 0) {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'ux-lightbox';
    lightbox.setAttribute('closedby', 'any');
    lightbox.setAttribute('aria-label', 'Enlarged clinical figure viewer');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ux-lightbox-close';
    closeBtn.setAttribute('aria-label', 'Close zoomed image');
    closeBtn.appendChild(createSvgIcon(['M18 6L6 18', 'M6 6l12 12'], 20));

    const stage = document.createElement('div');
    stage.className = 'ux-lightbox-stage';

    const stageImg = document.createElement('img');
    stageImg.className = 'ux-lightbox-img';
    stageImg.alt = '';

    const stageCaption = document.createElement('div');
    stageCaption.className = 'ux-lightbox-caption';

    stage.appendChild(stageImg);
    stage.appendChild(stageCaption);
    lightbox.appendChild(closeBtn);
    lightbox.appendChild(stage);
    document.body.appendChild(lightbox);
    enableDialogLightDismissFallback(lightbox);

    function closeLightbox() {
      if (lightbox.open) lightbox.close();
    }

    function openLightbox(img) {
      stageImg.src = img.currentSrc || img.src;
      stageImg.alt = img.alt || 'Clinical image';
      const wrap = img.closest('.infographic-wrap');
      const capEl = wrap ? wrap.querySelector('.infographic-caption') : null;
      stageCaption.textContent = capEl ? capEl.textContent : (img.alt || '');
      if (!lightbox.open) {
        lightbox.showModal();
        closeBtn.focus();
      }
    }

    zoomImages.forEach((img) => {
      img.classList.add('ux-zoom-target');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Zoom image: ' + (img.alt || 'clinical figure'));

      const wrap = img.closest('.infographic-wrap');
      if (wrap && !wrap.querySelector('.ux-zoom-badge')) {
        const badge = document.createElement('span');
        badge.className = 'ux-zoom-badge';
        badge.setAttribute('aria-hidden', 'true');
        badge.appendChild(createSvgIcon(['M15 3h6v6', 'M9 21H3v-6', 'M21 3l-7 7', 'M3 21l7-7'], 13));
        const txt = document.createElement('span');
        txt.textContent = 'Zoom';
        badge.appendChild(txt);
        wrap.appendChild(badge);
      }

      img.addEventListener('click', () => openLightbox(img));
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img);
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    stageImg.addEventListener('click', closeLightbox);
  }

  /* ------------------------------------------------------------------------
     7. Blog Search, Category Counts & Animated Reflow (blog.html)
     ------------------------------------------------------------------------ */
  const blogGrid = document.querySelector('.blog-grid');
  const blogFilters = document.querySelector('.blog-filters');

  if (blogGrid && blogFilters) {
    const cards = Array.from(blogGrid.querySelectorAll('.blog-card[data-category]'));
    const filterBtns = Array.from(blogFilters.querySelectorAll('.filter-tag[data-filter]'));

    // Wrap filter bar with live search input
    const toolbar = document.createElement('div');
    toolbar.className = 'ux-blog-toolbar';
    blogFilters.parentNode.insertBefore(toolbar, blogFilters);
    toolbar.appendChild(blogFilters);

    const searchWrap = document.createElement('div');
    searchWrap.className = 'ux-blog-search-wrap';
    searchWrap.appendChild(createSvgIcon(['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35'], 16));
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'ux-blog-search';
    searchInput.placeholder = 'Search articles by topic...';
    searchInput.setAttribute('aria-label', 'Search blog articles');
    searchWrap.appendChild(searchInput);
    toolbar.appendChild(searchWrap);

    // Add category counts to pills
    filterBtns.forEach((btn) => {
      const cat = btn.dataset.filter;
      const count = cat === 'all'
        ? cards.length
        : cards.filter((c) => c.dataset.category === cat).length;
      const countSpan = document.createElement('span');
      countSpan.className = 'ux-filter-count';
      countSpan.textContent = '(' + count + ')';
      btn.appendChild(countSpan);
    });

    const emptyNotice = document.createElement('div');
    emptyNotice.className = 'ux-blog-empty';
    emptyNotice.hidden = true;
    emptyNotice.textContent = 'No articles match that filter yet.';

    let activeCategory = 'all';
    let searchTerm = '';

    function applyBlogFilter() {
      let visibleCount = 0;
      cards.forEach((card) => {
        const catMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
        const text = (card.textContent || '').toLowerCase();
        const queryMatch = !searchTerm || text.includes(searchTerm);
        const shouldShow = catMatch && queryMatch;

        if (shouldShow) {
          visibleCount += 1;
          if (card.hidden) {
            card.hidden = false;
            card.classList.add('ux-card-animating', 'ux-card-hidden-anim');
            requestAnimationFrame(() => {
              card.classList.remove('ux-card-hidden-anim');
            });
          }
        } else if (!card.hidden) {
          card.hidden = true;
        }
      });

      emptyNotice.hidden = visibleCount > 0;
      if (!emptyNotice.parentNode) {
        blogGrid.appendChild(emptyNotice);
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.filter || 'all';
        filterBtns.forEach((other) => {
          const isAct = other === btn;
          other.classList.toggle('active', isAct);
          other.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        applyBlogFilter();
      });
    });

    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      applyBlogFilter();
    });
  }

  /* ------------------------------------------------------------------------
     8. Mobile Swipeable Reviews Carousel (embla-carousel UX on < 768px)
     ------------------------------------------------------------------------ */
  const reviewsGrid = document.querySelector('#reviews .reviews-grid');
  if (reviewsGrid) {
    const slides = Array.from(reviewsGrid.querySelectorAll('.review-item'));
    if (slides.length > 1) {
      reviewsGrid.classList.add('ux-carousel-ready');
      const controls = document.createElement('div');
      controls.className = 'ux-reviews-controls';
      controls.setAttribute('aria-label', 'Patient reviews navigation');

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ux-carousel-btn';
      prevBtn.setAttribute('aria-label', 'Previous patient review');
      prevBtn.appendChild(createSvgIcon(['M15 18l-6-6 6-6'], 16));

      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'ux-carousel-dots';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ux-carousel-btn';
      nextBtn.setAttribute('aria-label', 'Next patient review');
      nextBtn.appendChild(createSvgIcon(['M9 18l6-6-6-6'], 16));

      const dots = slides.map((slide, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'ux-carousel-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Go to review ' + (idx + 1));
        dot.addEventListener('click', () => {
          reviewsGrid.scrollTo({ left: slide.offsetLeft - reviewsGrid.offsetLeft, behavior: 'smooth' });
        });
        dotsWrap.appendChild(dot);
        return dot;
      });

      function activeSlideIndex() {
        const center = reviewsGrid.scrollLeft + reviewsGrid.clientWidth / 2;
        let bestIdx = 0;
        let bestDist = Infinity;
        slides.forEach((slide, idx) => {
          const slideCenter = (slide.offsetLeft - reviewsGrid.offsetLeft) + slide.offsetWidth / 2;
          const dist = Math.abs(slideCenter - center);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });
        return bestIdx;
      }

      function syncDots() {
        const idx = activeSlideIndex();
        dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      }

      reviewsGrid.addEventListener('scroll', syncDots, { passive: true });
      prevBtn.addEventListener('click', () => {
        const nextIdx = Math.max(0, activeSlideIndex() - 1);
        const s = slides[nextIdx];
        reviewsGrid.scrollTo({ left: s.offsetLeft - reviewsGrid.offsetLeft, behavior: 'smooth' });
      });
      nextBtn.addEventListener('click', () => {
        const nextIdx = Math.min(slides.length - 1, activeSlideIndex() + 1);
        const s = slides[nextIdx];
        reviewsGrid.scrollTo({ left: s.offsetLeft - reviewsGrid.offsetLeft, behavior: 'smooth' });
      });

      controls.appendChild(prevBtn);
      controls.appendChild(dotsWrap);
      controls.appendChild(nextBtn);
      reviewsGrid.parentNode.insertBefore(controls, reviewsGrid.nextSibling);
    }
  }

  /* ------------------------------------------------------------------------
     9. Article Table of Contents & Share Action (degenerative-changes-mri.html)
     ------------------------------------------------------------------------ */
  const articleContent = document.querySelector('.article-content');
  if (articleContent) {
    const headings = Array.from(articleContent.querySelectorAll('h2')).filter((h) => h.textContent.trim().length > 0);
    if (headings.length >= 3) {
      const toc = document.createElement('nav');
      toc.className = 'ux-article-toc';
      toc.setAttribute('aria-label', 'On this page');

      const tocHead = document.createElement('div');
      tocHead.className = 'ux-article-toc-head';

      const tocTitle = document.createElement('span');
      tocTitle.className = 'ux-article-toc-title';
      tocTitle.textContent = 'On This Page (' + headings.length + ' sections)';

      const totalWords = (articleContent.textContent || '').trim().split(/\s+/).length;
      const totalMins = Math.max(2, Math.round(totalWords / 210));
      const readMeta = document.createElement('div');
      readMeta.className = 'ux-toc-remaining';
      readMeta.textContent = totalMins + ' min read remaining';

      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'ux-share-btn';
      shareBtn.appendChild(createSvgIcon(['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'], 14));
      const shareLabel = document.createElement('span');
      shareLabel.textContent = 'Copy Guide Link';
      shareBtn.appendChild(shareLabel);
      shareBtn.addEventListener('click', () => copyWithToast(window.location.href, 'Guide link copied'));

      tocHead.appendChild(tocTitle);
      tocHead.appendChild(shareBtn);

      const list = document.createElement('ul');
      list.className = 'ux-article-toc-list';

      const tocLinks = [];
      headings.forEach((h, i) => {
        if (!h.id) {
          const slug = h.textContent
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
          h.id = slug || 'sec-' + (i + 1);
        }
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + h.id;
        a.className = 'ux-article-toc-link';
        a.textContent = h.textContent.trim();
        li.appendChild(a);
        list.appendChild(li);
        tocLinks.push({ id: h.id, el: h, link: a });
      });

      toc.appendChild(tocHead);
      toc.appendChild(readMeta);
      toc.appendChild(list);

      window.addEventListener('scroll', () => {
        const rect = articleContent.getBoundingClientRect();
        const scrolled = Math.max(0, -rect.top);
        const totalH = Math.max(1, articleContent.scrollHeight - window.innerHeight * 0.6);
        const pct = Math.min(1, scrolled / totalH);
        const rem = Math.max(1, Math.ceil(totalMins * (1 - pct)));
        readMeta.textContent = pct >= 0.92 ? 'Finished reading guide' : rem + ' min read remaining';
      }, { passive: true });

      const firstTakeaway = articleContent.querySelector('.callout-box');
      if (firstTakeaway) {
        articleContent.insertBefore(toc, firstTakeaway);
      } else {
        articleContent.prepend(toc);
      }

      const supportsScrollTargetGroup = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('scroll-target-group', 'auto');
      if (!supportsScrollTargetGroup && 'IntersectionObserver' in window) {
        const tocObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            tocLinks.forEach((item) => {
              const active = item.el === entry.target;
              item.link.classList.toggle('target-current', active);
              item.link.classList.toggle('is-active', active);
              if (active) {
                item.link.setAttribute('aria-current', 'location');
              } else {
                item.link.removeAttribute('aria-current');
              }
            });
          });
        }, { rootMargin: '-18% 0px -65% 0px' });
        tocLinks.forEach((item) => tocObserver.observe(item.el));
      }
    }
  }

  /* ------------------------------------------------------------------------
     10. Contact Section 1-Click Copy Chips + Selection Toast Bridge
     ------------------------------------------------------------------------ */
  const contactGrid = document.querySelector('#contact .contact-cards');
  if (contactGrid && !document.querySelector('.ux-contact-copy-row')) {
    const copyRow = document.createElement('div');
    copyRow.className = 'ux-contact-copy-row';

    const copyPhoneBtn = document.createElement('button');
    copyPhoneBtn.type = 'button';
    copyPhoneBtn.className = 'ux-copy-chip';
    copyPhoneBtn.appendChild(createSvgIcon(['M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1', 'M16 3h5v5', 'M10 14L21 3'], 13));
    const phoneTxt = document.createElement('span');
    phoneTxt.textContent = 'Copy +91-9895365932';
    copyPhoneBtn.appendChild(phoneTxt);
    copyPhoneBtn.addEventListener('click', () => copyWithToast('+91-9895365932', 'Phone copied'));

    const copyEmailBtn = document.createElement('button');
    copyEmailBtn.type = 'button';
    copyEmailBtn.className = 'ux-copy-chip';
    copyEmailBtn.appendChild(createSvgIcon(['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', 'M22 6l-10 7L2 6'], 13));
    const emailTxt = document.createElement('span');
    emailTxt.textContent = 'Copy Email';
    copyEmailBtn.appendChild(emailTxt);
    copyEmailBtn.addEventListener('click', () => copyWithToast('drmidhunphysio@gmail.com', 'Email copied'));

    copyRow.appendChild(copyPhoneBtn);
    copyRow.appendChild(copyEmailBtn);
    contactGrid.parentNode.insertBefore(copyRow, contactGrid.nextSibling);
  }

  const copyPill = document.querySelector('.agy-copy-pill');
  if (copyPill) {
    copyPill.addEventListener('click', () => {
      showToast('Copied selection to clipboard');
    });
  }

  /* ------------------------------------------------------------------------
     11. Viewport-Clamped Floating Tooltips (floating-ui UX)
     ------------------------------------------------------------------------ */
  const credTooltips = {
    'DPT': 'Doctor of Physical Therapy, University of Montana (USA)',
    'Certified MDT': 'Credentialed in Mechanical Diagnosis & Therapy (McKenzie Institute)',
    'Mulligan Trained': 'Mobilization-with-Movement (MWM) joint rehabilitation',
    'MSc Yoga': 'Master of Science in Yoga for posture, breath, and mobility',
    'Video Consults': 'Worldwide online physiotherapy consultations via video call'
  };

  document.querySelectorAll('.hero-cred-item').forEach((item) => {
    const text = (item.textContent || '').trim();
    Object.keys(credTooltips).forEach((key) => {
      if (text.includes(key)) {
        item.setAttribute('data-ux-tooltip', credTooltips[key]);
        if (!item.hasAttribute('tabindex')) item.setAttribute('tabindex', '0');
      }
    });
  });

  document.querySelectorAll('.social-icon[aria-label], .ux-cmdk-trigger').forEach((el) => {
    if (!el.getAttribute('data-ux-tooltip')) {
      el.setAttribute('data-ux-tooltip', el.classList.contains('ux-cmdk-trigger') ? 'Quick Jump (Ctrl+K)' : el.getAttribute('aria-label'));
    }
  });

  const tooltipEl = document.createElement('div');
  tooltipEl.className = 'ux-tooltip';
  tooltipEl.setAttribute('role', 'tooltip');
  document.body.appendChild(tooltipEl);

  function showTooltipFor(target) {
    const msg = target.getAttribute('data-ux-tooltip');
    if (!msg) return;
    tooltipEl.textContent = msg;
    tooltipEl.classList.add('is-visible');
    const tr = target.getBoundingClientRect();
    const tt = tooltipEl.getBoundingClientRect();
    const x = Math.max(10, Math.min(window.innerWidth - tt.width - 10, tr.left + tr.width / 2 - tt.width / 2));
    const preferTop = tr.top - tt.height - 10;
    const y = preferTop >= 8 ? preferTop : Math.min(window.innerHeight - tt.height - 10, tr.bottom + 10);
    tooltipEl.style.left = x + 'px';
    tooltipEl.style.top = y + 'px';
  }

  function hideTooltip() {
    tooltipEl.classList.remove('is-visible');
  }

  document.querySelectorAll('[data-ux-tooltip]').forEach((target) => {
    target.addEventListener('mouseenter', () => showTooltipFor(target));
    target.addEventListener('mouseleave', hideTooltip);
    target.addEventListener('focus', () => showTooltipFor(target));
    target.addEventListener('blur', hideTooltip);
  });
  window.addEventListener('scroll', hideTooltip, { passive: true });

  /* ------------------------------------------------------------------------
     12. Command Palette Modal (Cmd/Ctrl+K)
     ------------------------------------------------------------------------ */
  const cmdItems = [
    { group: 'Book & Contact', title: 'Call Dr. Midhun (+91-9895365932)', sub: 'Direct phone call', href: 'tel:+919895365932' },
    { group: 'Book & Contact', title: 'Message on WhatsApp', sub: 'Book in-person or video consult', href: 'https://wa.me/919895365932', external: true },
    { group: 'Book & Contact', title: 'Contact & Booking Hub', sub: 'Both hospitals & worldwide video consults', href: 'contact.html' },
    { group: 'Book & Contact', title: 'Copy Phone Number (+91-9895365932)', sub: 'Copy to clipboard', action: () => copyWithToast('+91-9895365932', 'Phone copied') },
    { group: 'Book & Contact', title: 'Copy Email (drmidhunphysio@gmail.com)', sub: 'Copy to clipboard', action: () => copyWithToast('drmidhunphysio@gmail.com', 'Email copied') },
    { group: 'Locations & Maps', title: 'Physiotherapist in JP Nagar (GVG InVivo Hospital)', sub: 'JP Nagar 7th Phase clinic guide & directions', href: 'physiotherapist-jp-nagar.html' },
    { group: 'Locations & Maps', title: 'Physiotherapist in Jayanagar (Adhventha Hospital)', sub: 'Jayanagar 8th Block clinic guide & directions', href: 'physiotherapist-jayanagar.html' },
    { group: 'Locations & Maps', title: 'Directions: Adhventha Hospital (Jayanagar)', sub: 'Get Google Maps directions', href: 'https://www.google.com/maps/dir/?api=1&destination=12.9177546,77.5772003', external: true },
    { group: 'Locations & Maps', title: 'Directions: GVG InVivo Hospital (JP Nagar)', sub: 'Get Google Maps directions', href: 'https://www.google.com/maps/dir/?api=1&destination=12.8918876,77.5797124', external: true },
    { group: 'Pages & Care', title: 'About Dr. Midhun (Curriculum Vitae & Training)', sub: '15+ years orthopaedic & MDT experience', href: 'about.html' },
    { group: 'Pages & Care', title: 'Expertise: McKenzie MDT, Mulligan MWM & Sports Rehab', sub: 'All 6 evidence-based methods', href: 'expertise.html' },
    { group: 'Pages & Care', title: 'Conditions Treated (Spine, Sciatica, Sports, TMJ)', sub: 'Detailed clinical condition guide', href: 'conditions.html' },
    { group: 'Pages & Care', title: 'Clinical Approach (4-Step Process & Philosophy)', sub: 'Biopsychosocial assessment & self-management', href: 'approach.html' },
    { group: 'Pages & Care', title: 'Patient Reviews (5.0 on Google) & Clinic Shorts', sub: 'Verified patient outcomes & video stories', href: 'reviews.html' },
    { group: 'Pages & Care', title: 'Frequently Asked Questions (FAQ)', sub: 'Search referrals, session plans & video consults', href: 'faq.html' },
    { group: 'Guides & Articles', title: 'Degenerative Changes on Spine MRI Guide', sub: 'Evidence-based clinical article', href: 'degenerative-changes-mri.html' },
    { group: 'Guides & Articles', title: 'All Physiotherapy Articles & Blog', sub: 'Browse articles by topic', href: 'blog.html' }
  ];

  const cmdDialog = document.createElement('dialog');
  cmdDialog.className = 'ux-cmdk-dialog';
  cmdDialog.setAttribute('closedby', 'any');
  cmdDialog.setAttribute('aria-label', 'Quick search and booking menu');

  const cmdHead = document.createElement('div');
  cmdHead.className = 'ux-cmdk-head';
  cmdHead.appendChild(createSvgIcon(['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35'], 18));

  const cmdInput = document.createElement('input');
  cmdInput.type = 'text';
  cmdInput.className = 'ux-cmdk-input';
  cmdInput.placeholder = 'Search conditions, treatments, locations, or book...';
  cmdInput.setAttribute('aria-label', 'Search commands');

  const cmdEsc = document.createElement('button');
  cmdEsc.type = 'button';
  cmdEsc.className = 'ux-cmdk-esc';
  cmdEsc.textContent = 'ESC';

  cmdHead.appendChild(cmdInput);
  cmdHead.appendChild(cmdEsc);

  const cmdList = document.createElement('div');
  cmdList.className = 'ux-cmdk-list';

  cmdDialog.appendChild(cmdHead);
  cmdDialog.appendChild(cmdList);
  document.body.appendChild(cmdDialog);
  enableDialogLightDismissFallback(cmdDialog);

  let selectedCmdIndex = 0;
  let visibleCmdButtons = [];

  function closeCmdk() {
    if (cmdDialog.open) cmdDialog.close();
  }

  function runCmdItem(item) {
    closeCmdk();
    if (item.action) {
      item.action();
      return;
    }
    if (item.external) {
      window.open(item.href, '_blank', 'noopener');
      return;
    }
    if (item.href && item.href.startsWith('#')) {
      const target = document.getElementById(item.href.slice(1));
      if (target) {
        const header = document.getElementById('siteHeader');
        const offset = header ? header.getBoundingClientRect().height + 14 : 88;
        smoothScrollToY(target.getBoundingClientRect().top + window.scrollY - offset);
        return;
      }
    }
    window.location.href = item.href;
  }

  function renderCmdList(query) {
    cmdList.textContent = '';
    visibleCmdButtons = [];
    const q = (query || '').trim().toLowerCase();
    const filtered = q
      ? cmdItems.filter((it) => (it.title + ' ' + it.sub + ' ' + it.group).toLowerCase().includes(q))
      : cmdItems;

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'ux-cmdk-empty';
      empty.textContent = 'No matching actions. Try "MRI", "Jayanagar", "WhatsApp", or "MDT".';
      cmdList.appendChild(empty);
      return;
    }

    let lastGroup = '';
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        const grp = document.createElement('div');
        grp.className = 'ux-cmdk-group';
        grp.textContent = item.group;
        cmdList.appendChild(grp);
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ux-cmdk-item' + (idx === 0 ? ' is-selected' : '');

      const titleSpan = document.createElement('span');
      titleSpan.textContent = item.title;
      const subSpan = document.createElement('span');
      subSpan.className = 'ux-cmdk-item-sub';
      subSpan.textContent = item.sub;

      btn.appendChild(titleSpan);
      btn.appendChild(subSpan);
      btn.addEventListener('click', () => runCmdItem(item));
      btn.addEventListener('mouseenter', () => {
        selectedCmdIndex = visibleCmdButtons.indexOf(btn);
        visibleCmdButtons.forEach((b, i) => b.classList.toggle('is-selected', i === selectedCmdIndex));
      });
      cmdList.appendChild(btn);
      visibleCmdButtons.push(btn);
    });
    selectedCmdIndex = 0;
  }

  function openCmdk() {
    cmdInput.value = '';
    renderCmdList('');
    if (!cmdDialog.open) {
      cmdDialog.showModal();
      cmdInput.focus();
    }
  }

  document.querySelectorAll('.ux-cmdk-trigger').forEach((trigger) => {
    trigger.addEventListener('click', openCmdk);
  });

  cmdEsc.addEventListener('click', closeCmdk);

  cmdInput.addEventListener('input', () => renderCmdList(cmdInput.value));
  cmdInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && visibleCmdButtons.length > 0) {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex + 1) % visibleCmdButtons.length;
      visibleCmdButtons.forEach((b, i) => b.classList.toggle('is-selected', i === selectedCmdIndex));
      visibleCmdButtons[selectedCmdIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp' && visibleCmdButtons.length > 0) {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex - 1 + visibleCmdButtons.length) % visibleCmdButtons.length;
      visibleCmdButtons.forEach((b, i) => b.classList.toggle('is-selected', i === selectedCmdIndex));
      visibleCmdButtons[selectedCmdIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && visibleCmdButtons[selectedCmdIndex]) {
      e.preventDefault();
      visibleCmdButtons[selectedCmdIndex].click();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdDialog.open) {
        closeCmdk();
      } else {
        openCmdk();
      }
    }
  });

  /* ------------------------------------------------------------------------
     13. Mobile Quick-Book Bottom Sheet (Native Top-Layer <dialog>)
     ------------------------------------------------------------------------ */
  const sheet = document.createElement('dialog');
  sheet.className = 'ux-sheet';
  sheet.setAttribute('closedby', 'any');
  sheet.setAttribute('aria-label', 'Book consultation options');

  const handle = document.createElement('div');
  handle.className = 'ux-sheet-handle';

  const sheetHeader = document.createElement('div');
  sheetHeader.className = 'ux-sheet-header';
  const sheetTitle = document.createElement('h3');
  sheetTitle.textContent = 'Book a Consultation';
  const sheetClose = document.createElement('button');
  sheetClose.type = 'button';
  sheetClose.className = 'ux-sheet-close';
  sheetClose.setAttribute('aria-label', 'Close booking drawer');
  sheetClose.appendChild(createSvgIcon(['M18 6L6 18', 'M6 6l12 12'], 16));
  sheetHeader.appendChild(sheetTitle);
  sheetHeader.appendChild(sheetClose);

  const sheetActions = document.createElement('div');
  sheetActions.className = 'ux-sheet-actions';

  const sheetLinks = [
    { label: 'Call +91-9895365932', meta: 'Direct clinic line', href: 'tel:+919895365932', primary: true },
    { label: 'Message on WhatsApp', meta: 'In-person or video consult', href: 'https://wa.me/919895365932', external: true },
    { label: 'Send an Email', meta: 'drmidhunphysio@gmail.com', href: 'mailto:drmidhunphysio@gmail.com' },
    { label: 'Directions: Adhventha Hospital', meta: 'Jayanagar, Bengaluru', href: 'https://www.google.com/maps/dir/?api=1&destination=12.9177546,77.5772003', external: true },
    { label: 'Directions: GVG InVivo Hospital', meta: 'JP Nagar, Bengaluru', href: 'https://www.google.com/maps/dir/?api=1&destination=12.8918876,77.5797124', external: true }
  ];

  sheetLinks.forEach((item) => {
    const a = document.createElement('a');
    a.className = 'ux-sheet-action' + (item.primary ? ' is-primary' : '');
    a.href = item.href;
    if (item.external) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    const left = document.createElement('span');
    left.textContent = item.label;
    const right = document.createElement('small');
    right.textContent = item.meta;
    a.appendChild(left);
    a.appendChild(right);
    sheetActions.appendChild(a);
  });

  sheet.appendChild(handle);
  sheet.appendChild(sheetHeader);
  sheet.appendChild(sheetActions);
  document.body.appendChild(sheet);
  enableDialogLightDismissFallback(sheet);

  function closeSheet() {
    if (sheet.open) sheet.close();
  }

  function openSheet() {
    if (!sheet.open) {
      sheet.showModal();
      sheetClose.focus();
    }
  }

  mobileBookFab.addEventListener('click', openSheet);
  sheetClose.addEventListener('click', closeSheet);
  sheet.addEventListener('close', () => {
    sheet.style.transform = '';
  });

  // Swipe-down gesture to dismiss mobile drawer
  let touchStartY = 0;
  let touchDeltaY = 0;
  sheet.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartY = e.touches[0].clientY;
      touchDeltaY = 0;
    }
  }, { passive: true });
  sheet.addEventListener('touchmove', (e) => {
    if (!touchStartY || e.touches.length !== 1) return;
    touchDeltaY = Math.max(0, e.touches[0].clientY - touchStartY);
    if (touchDeltaY > 0) {
      sheet.style.transform = 'translateY(' + touchDeltaY + 'px)';
    }
  }, { passive: true });
  sheet.addEventListener('touchend', () => {
    if (touchDeltaY > 85) {
      closeSheet();
    } else {
      sheet.style.transform = '';
    }
    touchStartY = 0;
    touchDeltaY = 0;
  }, { passive: true });

  /* ------------------------------------------------------------------------
     14. Mouse Pointer Follow Animation (Spring Ring + Morph + Magnetic CTAs)
     ------------------------------------------------------------------------ */
  const hasFinePointer = Boolean(
    window.matchMedia &&
    window.matchMedia('(pointer: fine) and (hover: hover)').matches
  );

  if (!reducedMotion && hasFinePointer) {
    const cursorRing = document.createElement('div');
    cursorRing.className = 'ux-cursor-ring';
    cursorRing.setAttribute('aria-hidden', 'true');
    const cursorLabel = document.createElement('span');
    cursorLabel.className = 'ux-cursor-label';
    cursorLabel.textContent = 'Zoom';
    cursorRing.appendChild(cursorLabel);

    const cursorDot = document.createElement('div');
    cursorDot.className = 'ux-cursor-dot';
    cursorDot.setAttribute('aria-hidden', 'true');

    document.body.appendChild(cursorRing);
    document.body.appendChild(cursorDot);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    let cursorScale = 1;
    let targetScale = 1;
    let cursorRaf = null;
    let cursorStarted = false;

    function tickCursor() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      dotX += (targetX - dotX) * 0.42;
      dotY += (targetY - dotY) * 0.42;
      cursorScale += (targetScale - cursorScale) * 0.25;

      cursorRing.style.transform =
        'translate3d(' + ringX.toFixed(2) + 'px, ' + ringY.toFixed(2) + 'px, 0) scale(' + cursorScale.toFixed(3) + ')';
      cursorDot.style.transform =
        'translate3d(' + dotX.toFixed(2) + 'px, ' + dotY.toFixed(2) + 'px, 0)';

      const dist = Math.abs(targetX - ringX) + Math.abs(targetY - ringY) + Math.abs(targetScale - cursorScale);
      if (dist > 0.12) {
        cursorRaf = requestAnimationFrame(tickCursor);
      } else {
        cursorRaf = null;
      }
    }

    function scheduleCursorTick() {
      if (!cursorRaf) {
        cursorRaf = requestAnimationFrame(tickCursor);
      }
    }

    function updateCursorState(target) {
      if (!target || !target.closest) return;
      const hiddenZone = target.closest('iframe, input, textarea, select, .loc-map-embed');
      if (hiddenZone) {
        cursorRing.classList.add('is-hidden');
        cursorDot.classList.add('is-hidden');
        return;
      }
      cursorRing.classList.remove('is-hidden');
      cursorDot.classList.remove('is-hidden');

      const isZoom = Boolean(target.closest('.ux-zoom-target'));
      const isInteractive = !isZoom && Boolean(
        target.closest('a, button, summary, .filter-tag, .ux-cmdk-item, [role="button"]')
      );

      cursorRing.classList.toggle('is-zoom', isZoom);
      cursorDot.classList.toggle('is-zoom', isZoom);
      cursorRing.classList.toggle('is-interactive', isInteractive);
    }

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!cursorStarted) {
        cursorStarted = true;
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
        cursorRing.classList.add('is-visible');
        cursorDot.classList.add('is-visible');
      }
      updateCursorState(e.target);
      scheduleCursorTick();
    }, { passive: true });

    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      targetScale = 0.82;
      cursorRing.classList.add('is-pressed');
      scheduleCursorTick();
    }, { passive: true });

    document.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse') return;
      targetScale = 1;
      cursorRing.classList.remove('is-pressed');
      scheduleCursorTick();
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('is-visible');
      cursorDot.classList.remove('is-visible');
    });

    document.addEventListener('mouseenter', () => {
      if (cursorStarted) {
        cursorRing.classList.add('is-visible');
        cursorDot.classList.add('is-visible');
      }
    });

    // Subtle magnetic attraction on key CTAs (max +/-4px)
    const magneticSelectors = [
      '.hero-main-cta',
      '.header-book-btn',
      '.ux-cmdk-trigger',
      '.ux-top-btn',
      '.spotlight-actions .btn-navy',
      '.contact-cta-stack .btn',
      '.ux-share-btn'
    ];
    document.querySelectorAll(magneticSelectors.join(', ')).forEach((el) => {
      el.classList.add('ux-magnetic');
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        el.style.transform = 'translate3d(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px, 0)';
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Subtle pointer-follow parallax on hero visual stage
    const heroStage = document.querySelector('.hero-visual-stage');
    const heroPhoto = heroStage ? heroStage.querySelector('.hero-banner-photo') : null;
    if (heroStage && heroPhoto) {
      heroStage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = heroStage.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width - 0.5) * -10;
        const py = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
        heroPhoto.style.transform = 'scale(1.03) translate3d(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px, 0)';
      }, { passive: true });
      heroStage.addEventListener('pointerleave', () => {
        heroPhoto.style.transform = '';
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. Lightweight Privacy-Enhanced YouTube Shorts Click-to-Play Facade
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.yt-short-btn');
    if (!btn) return;
    const card = btn.closest('.yt-short-card[data-yt-id]');
    if (!card) return;
    const ytId = card.getAttribute('data-yt-id');
    const title = card.getAttribute('data-yt-title') || 'YouTube Short video';
    if (!ytId) return;
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    card.replaceChildren(iframe);
  });

  /* ------------------------------------------------------------------------
     13. Progressive Section Tabs for Expertise & Conditions (#expertise, #areas)
     ------------------------------------------------------------------------ */
  const expMatrix = document.querySelector('#expertise .exp-matrix');
  if (expMatrix) {
    const cells = Array.from(expMatrix.querySelectorAll('.exp-cell'));
    if (cells.length >= 4) {
      const bar = document.createElement('div');
      bar.className = 'ux-section-tabs';
      bar.setAttribute('role', 'tablist');
      bar.setAttribute('aria-label', 'Filter clinical techniques');

      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'ux-section-tab is-active';
      allBtn.setAttribute('role', 'tab');
      allBtn.setAttribute('aria-selected', 'true');
      allBtn.textContent = 'All Techniques';
      bar.appendChild(allBtn);

      const tabs = [{ btn: allBtn, idx: -1 }];
      cells.forEach((cell, idx) => {
        const code = cell.querySelector('.exp-code');
        const label = code ? code.textContent.trim() : 'Technique ' + (idx + 1);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ux-section-tab';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', 'false');
        btn.textContent = label;
        bar.appendChild(btn);
        tabs.push({ btn, idx });
      });

      tabs.forEach(({ btn, idx }) => {
        btn.addEventListener('click', () => {
          tabs.forEach((t) => {
            const active = t.idx === idx;
            t.btn.classList.toggle('is-active', active);
            t.btn.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          cells.forEach((c, cIdx) => {
            c.classList.toggle('is-highlighted', idx !== -1 && cIdx === idx);
            c.classList.toggle('is-dimmed', idx !== -1 && cIdx !== idx);
          });
        });
      });

      bar.addEventListener('keydown', (ev) => {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
        const cur = tabs.findIndex((t) => t.btn === document.activeElement);
        if (cur === -1) return;
        ev.preventDefault();
        const next = (cur + (ev.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].btn.focus();
        tabs[next].btn.click();
      });

      expMatrix.parentNode.insertBefore(bar, expMatrix);

      if (window.location.hash) {
        const targetId = window.location.hash.slice(1);
        const matchIdx = cells.findIndex((c) => c.id === targetId);
        if (matchIdx !== -1 && tabs[matchIdx + 1]) {
          tabs[matchIdx + 1].btn.click();
        }
      }
    }
  }

  const areaList = document.querySelector('#areas .area-index-list');
  if (areaList) {
    const rows = Array.from(areaList.querySelectorAll('.area-row'));
    const groups = [
      { key: 'all', label: 'All (7)' },
      { key: 'spine', label: 'Spine & Headaches', match: /spinal|cervicogenic|tmj/i },
      { key: 'sports', label: 'Sports & Joints', match: /sports|joint|extremity/i },
      { key: 'chronic', label: 'Chronic Pain', match: /chronic/i },
    ];
    if (rows.length >= 4) {
      const bar = document.createElement('div');
      bar.className = 'ux-section-tabs';
      bar.style.marginBottom = '18px';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Filter conditions treated');

      const btns = groups.map((g, gi) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-section-tab' + (gi === 0 ? ' is-active' : '');
        b.setAttribute('aria-pressed', gi === 0 ? 'true' : 'false');
        b.textContent = g.label;
        b.addEventListener('click', () => {
          btns.forEach((other, oi) => {
            const act = oi === gi;
            other.classList.toggle('is-active', act);
            other.setAttribute('aria-pressed', act ? 'true' : 'false');
          });
          rows.forEach((row) => {
            const h3 = row.querySelector('h3');
            const title = h3 ? h3.textContent : '';
            const show = !g.match || g.match.test(title);
            row.classList.toggle('is-hidden-filter', !show);
          });
        });
        bar.appendChild(b);
        return b;
      });

      areaList.parentNode.insertBefore(bar, areaList);

      if (window.location.hash) {
        const hid = window.location.hash.slice(1);
        const hRow = rows.find((r) => r.id === hid);
        if (hRow) {
          const title = (hRow.querySelector('h3') || {}).textContent || '';
          const matchGroup = groups.findIndex((g) => g.match && g.match.test(title));
          if (matchGroup > 0) btns[matchGroup].click();
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     14. Dedicated Subpages & Site-Wide Progressive UX Controls
     ------------------------------------------------------------------------ */
  const faqDirectory = document.getElementById('faq-directory');
  if (faqDirectory) {
    const searchInput = faqDirectory.querySelector('.sp-faq-search');
    const topicBtns = Array.from(faqDirectory.querySelectorAll('.sp-topic-btn[data-topic]'));
    const faqItems = Array.from(faqDirectory.querySelectorAll('details.faq-item'));
    const countBadge = faqDirectory.querySelector('.sp-faq-count');
    let activeTopic = 'all';

    // Wrap count + Expand All button cleanly
    if (countBadge && countBadge.parentNode) {
      const metaRow = document.createElement('div');
      metaRow.className = 'sp-faq-meta-row';
      countBadge.parentNode.insertBefore(metaRow, countBadge);
      metaRow.appendChild(countBadge);

      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'ux-faq-expand-btn';
      expandBtn.textContent = 'Expand All';
      let expanded = false;
      expandBtn.addEventListener('click', () => {
        expanded = !expanded;
        faqItems.forEach((item) => {
          if (!item.hidden) item.open = expanded;
        });
        expandBtn.textContent = expanded ? 'Collapse All' : 'Expand All';
      });
      metaRow.appendChild(expandBtn);
    }

    const applyFaqFilter = () => {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let visible = 0;
      faqItems.forEach((item) => {
        const topic = item.getAttribute('data-topic') || 'all';
        const text = item.textContent.toLowerCase();
        const topicMatch = activeTopic === 'all' || topic === activeTopic;
        const textMatch = !q || text.includes(q);
        const show = topicMatch && textMatch;
        item.hidden = !show;
        if (show) visible++;
      });
      if (countBadge) {
        countBadge.textContent = visible + ' of ' + faqItems.length + ' questions shown';
      }
    };

    topicBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.getAttribute('data-topic') || 'all';
        topicBtns.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        applyFaqFilter();
      });
    });

    if (searchInput) {
      const urlQ = new URLSearchParams(window.location.search).get('q');
      if (urlQ) searchInput.value = urlQ;
      searchInput.addEventListener('input', applyFaqFilter);
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchInput.value) {
          searchInput.value = '';
          applyFaqFilter();
        }
      });
    }
    applyFaqFilter();
  }

  // About CV Ledger Category Filter (about.html #credentials)
  const cvLedger = document.querySelector('#credentials .sp-cv-ledger');
  if (cvLedger) {
    const cvRows = Array.from(cvLedger.querySelectorAll('.sp-cv-row'));
    const cvGroups = [
      { label: 'All (' + cvRows.length + ')', match: null },
      { label: 'Degrees (DPT, BPT, MSc)', match: /doctoral|foundation|postgraduate yoga/i },
      { label: 'McKenzie MDT', match: /mckenzie|mdt/i },
      { label: 'Joint & Soft Tissue', match: /mulligan|dry needling|sports/i },
    ];
    if (cvRows.length >= 4) {
      const bar = document.createElement('div');
      bar.className = 'ux-filter-bar';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Filter academic and clinical credentials');
      const btns = cvGroups.map((g, gi) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-filter-pill' + (gi === 0 ? ' is-active' : '');
        b.setAttribute('aria-pressed', gi === 0 ? 'true' : 'false');
        b.textContent = g.label;
        b.addEventListener('click', () => {
          btns.forEach((o, oi) => {
            o.classList.toggle('is-active', oi === gi);
            o.setAttribute('aria-pressed', oi === gi ? 'true' : 'false');
          });
          cvRows.forEach((row) => {
            const tag = row.querySelector('.sp-cv-tag');
            const title = row.querySelector('h3');
            const txt = ((tag ? tag.textContent : '') + ' ' + (title ? title.textContent : ''));
            row.classList.toggle('ux-is-filtered-out', Boolean(g.match && !g.match.test(txt)));
          });
        });
        bar.appendChild(b);
        return b;
      });
      cvLedger.parentNode.insertBefore(bar, cvLedger);
    }
  }

  // Interactive Clinical Process Stepper (index.html #clinical-approach & approach.html #process)
  const stepRail = document.querySelector('#clinical-approach .clinical-grid, #process .sp-process-rail');
  if (stepRail) {
    const steps = Array.from(stepRail.querySelectorAll('.clinical-item, .sp-step-item'));
    if (steps.length >= 2) {
      let curIdx = 0;
      const setStep = (idx) => {
        curIdx = (idx + steps.length) % steps.length;
        steps.forEach((s, i) => {
          s.classList.toggle('is-step-active', i === curIdx);
        });
      };
      steps.forEach((step, idx) => {
        step.setAttribute('tabindex', '0');
        step.setAttribute('role', 'button');
        step.addEventListener('click', () => setStep(idx));
        step.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setStep(idx);
          } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            setStep(idx + 1);
            steps[(idx + 1) % steps.length].focus();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            setStep(idx - 1);
            steps[(idx - 1 + steps.length) % steps.length].focus();
          }
        });
      });
      setStep(0);

      if (stepRail.id === 'process' || stepRail.closest('#process')) {
        const navBar = document.createElement('div');
        navBar.className = 'ux-step-nav';
        const prevB = document.createElement('button');
        prevB.type = 'button';
        prevB.className = 'ux-step-nav-btn';
        prevB.textContent = 'Previous Phase';
        prevB.addEventListener('click', () => setStep(curIdx - 1));
        const nextB = document.createElement('button');
        nextB.type = 'button';
        nextB.className = 'ux-step-nav-btn';
        nextB.textContent = 'Next Phase';
        nextB.addEventListener('click', () => setStep(curIdx + 1));
        navBar.appendChild(prevB);
        navBar.appendChild(nextB);
        stepRail.parentNode.appendChild(navBar);
      }
    }
  }

  // Reviews Condition Filter (reviews.html #patient-stories)
  const reviewWire = document.querySelector('#patient-stories .sp-review-wire');
  if (reviewWire) {
    const revItems = Array.from(reviewWire.querySelectorAll('.sp-review-item'));
    const revGroups = [
      { label: 'All Outcomes (' + revItems.length + ')', match: null },
      { label: 'Sciatica & Spine', match: /sciatica|lumbar/i },
      { label: 'Shoulder Pain', match: /shoulder/i },
      { label: 'Headaches & Neck', match: /headache|neck/i },
    ];
    if (revItems.length >= 2) {
      const bar = document.createElement('div');
      bar.className = 'ux-filter-bar';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Filter patient reviews by condition');
      const btns = revGroups.map((g, gi) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-filter-pill' + (gi === 0 ? ' is-active' : '');
        b.setAttribute('aria-pressed', gi === 0 ? 'true' : 'false');
        b.textContent = g.label;
        b.addEventListener('click', () => {
          btns.forEach((o, oi) => {
            o.classList.toggle('is-active', oi === gi);
            o.setAttribute('aria-pressed', oi === gi ? 'true' : 'false');
          });
          revItems.forEach((it) => {
            it.classList.toggle('ux-is-filtered-out', Boolean(g.match && !g.match.test(it.textContent)));
          });
        });
        bar.appendChild(b);
        return b;
      });
      reviewWire.parentNode.insertBefore(bar, reviewWire);
    }
  }

  // 1-Tap Smart WhatsApp Consultation Builder (contact.html #booking-hub)
  const contactInfo = document.querySelector('#booking-hub .sp-contact-info');
  if (contactInfo) {
    const builder = document.createElement('div');
    builder.className = 'ux-wa-builder';
    const bTitle = document.createElement('div');
    bTitle.className = 'ux-wa-builder-title';
    bTitle.textContent = 'Prepare a WhatsApp Appointment Message';
    builder.appendChild(bTitle);

    const locs = ['Jayanagar (Adhventha)', 'JP Nagar (GVG InVivo)', 'Online Video Consult'];
    const conds = ['Back / Sciatica', 'Neck / Headaches', 'Sports / Joint Rehab', 'Post-Surgery / Other'];
    let selLoc = locs[0];
    let selCond = conds[0];

    const waBtn = document.createElement('a');
    waBtn.className = 'btn btn-whatsapp ux-wa-launch';
    waBtn.target = '_blank';
    waBtn.rel = 'noopener';

    const syncWaHref = () => {
      const msg = 'Hello Dr. Midhun, I would like to book an evaluation (' + selLoc + ') for ' + selCond + '.';
      waBtn.href = 'https://wa.me/919895365932?text=' + encodeURIComponent(msg);
      waBtn.textContent = 'Send on WhatsApp: ' + selLoc;
    };

    const makeRow = (items, current, setter) => {
      const row = document.createElement('div');
      row.className = 'ux-wa-row';
      const chips = items.map((label, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ux-wa-chip' + (label === current ? ' is-selected' : '');
        btn.textContent = label;
        btn.addEventListener('click', () => {
          chips.forEach((c, ci) => c.classList.toggle('is-selected', ci === idx));
          setter(label);
          syncWaHref();
        });
        row.appendChild(btn);
        return btn;
      });
      return row;
    };

    builder.appendChild(makeRow(locs, selLoc, (v) => { selLoc = v; }));
    builder.appendChild(makeRow(conds, selCond, (v) => { selCond = v; }));
    syncWaHref();
    builder.appendChild(waBtn);
    contactInfo.appendChild(builder);
  }

  // Click-to-Interact Map Scroll Guard on all Google Maps embeds
  document.querySelectorAll('iframe[src*="google.com/maps"]').forEach((iframe) => {
    const parent = iframe.parentNode;
    if (!parent) return;
    let wrap = parent;
    if (!parent.classList.contains('loc-map-embed')) {
      wrap = document.createElement('div');
      wrap.className = 'ux-map-wrap';
      parent.insertBefore(wrap, iframe);
      wrap.appendChild(iframe);
    } else {
      wrap.classList.add('ux-map-wrap');
    }
    const guardBtn = document.createElement('button');
    guardBtn.type = 'button';
    guardBtn.className = 'ux-map-guard-btn';
    guardBtn.textContent = 'Click to pan map';
    guardBtn.addEventListener('click', () => {
      const active = wrap.classList.toggle('is-map-active');
      guardBtn.textContent = active ? 'Lock map scroll' : 'Click to pan map';
    });
    wrap.appendChild(guardBtn);
  });

  // Deep-Link Copy Buttons on Anchored Headings (.sp-anchor-block h3)
  document.querySelectorAll('.sp-anchor-block[id] h3').forEach((h3) => {
    const block = h3.closest('.sp-anchor-block[id]');
    if (!block) return;
    const anchorBtn = document.createElement('button');
    anchorBtn.type = 'button';
    anchorBtn.className = 'ux-anchor-btn';
    anchorBtn.setAttribute('aria-label', 'Copy direct link to ' + h3.textContent.trim());
    anchorBtn.title = 'Copy section link';
    anchorBtn.appendChild(createSvgIcon(['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'], 14));
    anchorBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const url = window.location.origin + window.location.pathname + '#' + block.id;
      copyWithToast(url, 'Section link copied');
    });
    h3.appendChild(anchorBtn);
  });

  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.sp-copy-btn[data-copy]');
    if (!copyBtn) return;
    const val = copyBtn.getAttribute('data-copy');
    const msg = copyBtn.getAttribute('data-copy-label') || 'Copied';
    if (val) copyWithToast(val, msg);
  });

  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const hashTarget = document.getElementById(targetId);
    if (hashTarget && hashTarget.matches('.sp-anchor-block, .exp-cell, .area-row')) {
      hashTarget.classList.add('is-hash-focus');
    }
  }
})();
