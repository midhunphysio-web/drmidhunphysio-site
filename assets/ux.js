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
    '.blog-card'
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
    if (hashTarget && hashTarget.matches('details.faq-item')) {
      hashTarget.open = true;
    }
  }

  /* ------------------------------------------------------------------------
     15. Waves 1-3 Unique Clinical UI/UX Suite Across All Pages
     ------------------------------------------------------------------------ */
  const svgEl = (tag, attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
    }
    return el;
  };

  // Global 2px scroll-driven reading spine (CSS animation-timeline enhanced)
  if (!document.querySelector('.ux-scroll-spine')) {
    const spine = document.createElement('div');
    spine.className = 'ux-scroll-spine';
    spine.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spine);
  }

  // Wave 1: Home Hero Quick Clinical Triage Dock
  const heroCopy = document.querySelector('.hero-authority-panel .hero-cta-block');
  if (heroCopy) {
    const dock = document.createElement('div');
    dock.className = 'ux-triage-dock';
    const dLabel = document.createElement('span');
    dLabel.className = 'ux-triage-label';
    dLabel.textContent = 'Quick focus:';
    dock.appendChild(dLabel);

    const triages = [
      { label: 'Back / Sciatica', target: '#areas', msg: 'Hello Dr. Midhun, I would like an evaluation for lumbar pain / sciatica.' },
      { label: 'Neck / Headaches', target: '#expertise', msg: 'Hello Dr. Midhun, I would like an evaluation for neck pain / cervicogenic headaches.' },
      { label: 'Sports / Knee / Shoulder', target: '#expertise', msg: 'Hello Dr. Midhun, I would like an evaluation for sports or joint injury rehab.' },
      { label: 'Online Video Consult', target: '#contact', msg: 'Hello Dr. Midhun, I would like to book an online video physiotherapy consultation.' },
    ];
    const quickAction = document.createElement('a');
    quickAction.className = 'ux-faq-action-link';
    quickAction.href = 'contact.html';
    quickAction.textContent = 'Proceed with selection';

    triages.forEach((t, idx) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'ux-triage-pill' + (idx === 0 ? ' is-active' : '');
      pill.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      pill.textContent = t.label;
      pill.addEventListener('click', () => {
        dock.querySelectorAll('.ux-triage-pill').forEach((p, pi) => {
          p.classList.toggle('is-active', pi === idx);
          p.setAttribute('aria-pressed', pi === idx ? 'true' : 'false');
        });
        quickAction.href = 'https://wa.me/919895365932?text=' + encodeURIComponent(t.msg);
        quickAction.target = '_blank';
        quickAction.rel = 'noopener';
        quickAction.textContent = 'WhatsApp for ' + t.label;
      });
      dock.appendChild(pill);
    });
    quickAction.href = 'https://wa.me/919895365932?text=' + encodeURIComponent(triages[0].msg);
    quickAction.target = '_blank';
    quickAction.rel = 'noopener';
    quickAction.textContent = 'WhatsApp for ' + triages[0].label;
    dock.appendChild(quickAction);
    heroCopy.appendChild(dock);
  }

  // Wave 1: Interactive Anatomical Body Region Map (#areas on conditions.html & index.html)
  const areasSection = document.getElementById('areas');
  if (areasSection) {
    const areaRows = Array.from(areasSection.querySelectorAll('.area-row'));
    const areaFilterBtns = Array.from(areasSection.querySelectorAll('.ux-section-tab'));
    const homeAreaCards = Array.from(areasSection.querySelectorAll('.area-card, .areas-grid > article, .area-item'));
    const insertionAnchor = areasSection.querySelector('.ux-section-tabs') || areasSection.querySelector('.area-index-list') || areasSection.querySelector('.areas-grid');

    if (insertionAnchor && (areaRows.length >= 4 || homeAreaCards.length >= 3)) {
      const mapCard = document.createElement('div');
      mapCard.className = 'ux-diagram-card';
      const head = document.createElement('div');
      head.className = 'ux-diagram-head';
      const titleWrap = document.createElement('div');
      const kicker = document.createElement('span');
      kicker.className = 'ux-diagram-kicker';
      kicker.textContent = 'Anatomical Clinical Map';
      const h3 = document.createElement('h3');
      h3.className = 'ux-diagram-title';
      h3.textContent = 'Select a Body Region to Focus Conditions';
      titleWrap.appendChild(kicker);
      titleWrap.appendChild(h3);
      const status = document.createElement('span');
      status.className = 'ux-diagram-status';
      status.setAttribute('aria-live', 'polite');
      status.textContent = 'Showing all 7 clinical domains';
      head.appendChild(titleWrap);
      head.appendChild(status);
      mapCard.appendChild(head);

      const grid = document.createElement('div');
      grid.className = 'ux-body-map-grid';

      const svg = svgEl('svg', { viewBox: '0 0 220 315', class: 'ux-body-svg', role: 'img', 'aria-label': 'Interactive anatomical body region and ankle joint selector' });
      // Anatomical base silhouette (cranium, cervical/thoracic/lumbar spine, upper limbs, pelvis, legs & feet)
      svg.appendChild(svgEl('circle', { cx: 110, cy: 32, r: 19, fill: '#eaf3f8', stroke: '#34475a', 'stroke-width': 1.5 }));
      // Neck & torso contour
      svg.appendChild(svgEl('rect', { x: 103, y: 50, width: 14, height: 14, rx: 4, fill: '#eaf3f8', stroke: '#7b95ad', 'stroke-width': 1.2 }));
      svg.appendChild(svgEl('path', { d: 'M 74 68 C 82 62, 138 62, 146 68 L 138 148 C 134 156, 86 156, 82 148 Z', fill: '#f4f7f9', stroke: '#7b95ad', 'stroke-width': 1.3 }));
      // Central vertebral axis
      svg.appendChild(svgEl('line', { x1: 110, y1: 52, x2: 110, y2: 152, stroke: '#34475a', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }));
      // Upper arms & forearms (L/R)
      svg.appendChild(svgEl('path', { d: 'M 72 72 L 46 116 L 38 158', fill: 'none', stroke: '#7b95ad', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      svg.appendChild(svgEl('path', { d: 'M 148 72 L 174 116 L 182 158', fill: 'none', stroke: '#7b95ad', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      // Thighs, shins & feet (L/R)
      svg.appendChild(svgEl('rect', { x: 80, y: 156, width: 20, height: 110, rx: 9, fill: '#f4f7f9', stroke: '#7b95ad', 'stroke-width': 1.3 }));
      svg.appendChild(svgEl('rect', { x: 120, y: 156, width: 20, height: 110, rx: 9, fill: '#f4f7f9', stroke: '#7b95ad', 'stroke-width': 1.3 }));
      // Feet outlines
      svg.appendChild(svgEl('ellipse', { cx: 86, cy: 284, rx: 14, ry: 7, fill: '#eaf3f8', stroke: '#475b6e', 'stroke-width': 1.3 }));
      svg.appendChild(svgEl('ellipse', { cx: 134, cy: 284, rx: 14, ry: 7, fill: '#eaf3f8', stroke: '#475b6e', 'stroke-width': 1.3 }));
      // Subtle ankle joint label callout
      const ankLbl = svgEl('text', { x: 110, y: 304, 'text-anchor': 'middle', 'font-size': '10.5', 'font-weight': '700', fill: '#054d3f' });
      ankLbl.textContent = 'Knees (mid) · Ankle Joints (lower)';
      svg.appendChild(ankLbl);

      const regions = [
        {
          id: 'spine',
          title: 'Neck, Spine, Headaches & TMJ',
          sub: 'Lumbar sciatica, disc pain, neck & jaw',
          filterIdx: 1,
          focusId: 'spine',
          match: /spinal|radicular|cervicogenic|tmj|headache|neck|back/i,
          shapes: [
            ['rect', { x: 96, y: 16, width: 28, height: 34, rx: 8 }],
            ['rect', { x: 98, y: 64, width: 24, height: 84, rx: 8 }],
          ],
        },
        {
          id: 'shoulders',
          title: 'Shoulders, Elbows & Arms',
          sub: 'Rotator cuff, frozen shoulder & tennis elbow',
          filterIdx: 2,
          focusId: 'joints',
          match: /sports|joint|extremit|shoulder|elbow|wrist/i,
          shapes: [
            ['circle', { cx: 68, cy: 76, r: 13 }],
            ['circle', { cx: 152, cy: 76, r: 13 }],
            ['circle', { cx: 46, cy: 116, r: 9 }],
            ['circle', { cx: 174, cy: 116, r: 9 }],
          ],
        },
        {
          id: 'knees',
          title: 'Hips & Knee Joints',
          sub: 'ACL/meniscus recovery & knee stiffness',
          filterIdx: 2,
          focusId: 'joints',
          match: /sports|joint|extremit|hip|knee/i,
          shapes: [
            ['circle', { cx: 90, cy: 210, r: 12 }],
            ['circle', { cx: 130, cy: 210, r: 12 }],
          ],
        },
        {
          id: 'ankle',
          title: 'Ankle Joints, Feet & Achilles',
          sub: 'Ankle sprains, stiff ankle & tendon rehab',
          filterIdx: 2,
          focusId: 'extremities',
          match: /ankle|extremit|sports/i,
          shapes: [
            ['circle', { cx: 88, cy: 268, r: 12 }],
            ['circle', { cx: 132, cy: 268, r: 12 }],
          ],
        },
        {
          id: 'chronic',
          title: 'Persistent & Multi-Region Pain',
          sub: 'Pacing, neuro-sensitivity & graded yoga rehab',
          filterIdx: 3,
          focusId: 'chronic-pain',
          match: /chronic/i,
          shapes: [
            ['rect', { x: 82, y: 140, width: 56, height: 22, rx: 10 }],
          ],
        },
        {
          id: 'all',
          title: 'View All 7 Domains',
          sub: 'Reset region focus across full directory',
          filterIdx: 0,
          focusId: null,
          match: null,
          shapes: [],
        },
      ];

      const zoneBtns = [];
      const zoneShapeGroups = [];

      const selectZone = (zIdx) => {
        const z = regions[zIdx];
        zoneBtns.forEach((b, bi) => {
          b.classList.toggle('is-active', bi === zIdx);
          b.setAttribute('aria-pressed', bi === zIdx ? 'true' : 'false');
        });
        zoneShapeGroups.forEach((grp, gi) => {
          grp.forEach((sh) => sh.classList.toggle('is-active', gi === zIdx));
        });
        status.textContent = z.id === 'all' ? 'Showing all clinical domains' : 'Focused on: ' + z.title;
        if (areaFilterBtns.length && areaFilterBtns[z.filterIdx]) {
          areaFilterBtns[z.filterIdx].click();
          areaRows.forEach((r) => r.classList.remove('is-hash-focus'));
          if (z.focusId) {
            const targetRow = document.getElementById(z.focusId);
            if (targetRow) targetRow.classList.add('is-hash-focus');
          }
        } else if (homeAreaCards.length) {
          homeAreaCards.forEach((c) => {
            const matches = !z.match || z.match.test(c.textContent);
            c.style.opacity = matches ? '' : '0.45';
          });
        }
      };

      const zList = document.createElement('div');
      zList.className = 'ux-zone-list';

      regions.forEach((reg, idx) => {
        const grp = reg.shapes.map(([tag, attrs]) => {
          const sh = svgEl(tag, Object.assign({}, attrs, { class: 'ux-body-zone', tabindex: '0', role: 'button', 'aria-label': 'Focus ' + reg.title }));
          sh.addEventListener('click', () => selectZone(idx));
          sh.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectZone(idx); }
          });
          svg.appendChild(sh);
          return sh;
        });
        zoneShapeGroups.push(grp);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ux-zone-btn' + (reg.id === 'all' ? ' is-active' : '');
        btn.setAttribute('aria-pressed', reg.id === 'all' ? 'true' : 'false');
        const st = document.createElement('strong');
        st.textContent = reg.title;
        const sp = document.createElement('span');
        sp.textContent = reg.sub;
        btn.appendChild(st);
        btn.appendChild(sp);
        btn.addEventListener('click', () => selectZone(idx));
        zoneBtns.push(btn);
        zList.appendChild(btn);
      });

      grid.appendChild(svg);
      grid.appendChild(zList);
      mapCard.appendChild(grid);
      insertionAnchor.parentNode.insertBefore(mapCard, insertionAnchor);
    }
  }

  // Wave 1: Bidirectional 4-Phase Recovery Curve SVG (approach.html #process)
  const processRail = document.querySelector('#process .sp-process-rail');
  if (processRail) {
    const phaseSteps = Array.from(processRail.querySelectorAll('.sp-step-item'));
    if (phaseSteps.length === 4) {
      const card = document.createElement('div');
      card.className = 'ux-diagram-card';
      const head = document.createElement('div');
      head.className = 'ux-diagram-head';
      const tw = document.createElement('div');
      const kk = document.createElement('span');
      kk.className = 'ux-diagram-kicker';
      kk.textContent = 'Clinical Reasoning Trajectory';
      const tt = document.createElement('h3');
      tt.className = 'ux-diagram-title';
      tt.textContent = 'Click Any Milestone Along the Recovery Pathway';
      tw.appendChild(kk);
      tw.appendChild(tt);
      const status = document.createElement('span');
      status.className = 'ux-diagram-status';
      status.textContent = 'Phase 01: Clinical Assessment & Reasoning';
      head.appendChild(tw);
      head.appendChild(status);
      card.appendChild(head);

      const svg = svgEl('svg', { viewBox: '0 0 760 120', class: 'ux-curve-svg', role: 'img', 'aria-label': '4-step clinical recovery pathway diagram' });
      svg.appendChild(svgEl('path', { d: 'M 70 72 C 190 72, 210 38, 300 38 S 410 74, 510 56 S 620 26, 690 26', fill: 'none', stroke: '#3df2ce', 'stroke-width': '6', 'stroke-opacity': '0.45' }));
      svg.appendChild(svgEl('path', { d: 'M 70 72 C 190 72, 210 38, 300 38 S 410 74, 510 56 S 620 26, 690 26', fill: 'none', stroke: '#054d3f', 'stroke-width': '2.5', 'stroke-dasharray': '6 5' }));
      const coords = [[70, 72], [290, 38], [500, 56], [690, 26]];
      const labels = ['01 Assessment', '02 Loading', '03 Whole-Person', '04 Self-Manage'];
      const nodes = [];

      const syncCurve = (idx) => {
        nodes.forEach((n, ni) => n.classList.toggle('is-active', ni === idx));
        const h3 = phaseSteps[idx].querySelector('h3');
        if (h3) status.textContent = 'Phase 0' + (idx + 1) + ': ' + h3.textContent.trim();
      };

      coords.forEach(([x, y], idx) => {
        const g = svgEl('g', { class: 'ux-curve-node' + (idx === 0 ? ' is-active' : ''), tabindex: '0', role: 'button', 'aria-label': labels[idx] });
        g.appendChild(svgEl('circle', { cx: x, cy: y, r: 17 }));
        const tNum = svgEl('text', { x: x, y: y + 5, 'text-anchor': 'middle', 'font-size': '13', 'font-weight': '700', fill: '#074736', class: 'ux-node-num' });
        tNum.textContent = '0' + (idx + 1);
        g.appendChild(tNum);
        const tLbl = svgEl('text', { x: x, y: y + 34, 'text-anchor': 'middle', 'font-size': '12.5', 'font-weight': '700', fill: '#1b2a3a' });
        tLbl.textContent = labels[idx];
        g.appendChild(tLbl);
        const activate = () => { phaseSteps[idx].click(); syncCurve(idx); };
        g.addEventListener('click', activate);
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
        svg.appendChild(g);
        nodes.push(g);
      });

      phaseSteps.forEach((st, si) => st.addEventListener('click', () => syncCurve(si)));
      card.appendChild(svg);
      processRail.parentNode.insertBefore(card, processRail);
    }
  }

  // Wave 1 & Wave 2: degenerative-changes-mri.html (Brinjikji Interactive Age Curve + bolt-slides Deck Toggle)
  const articleBody = document.querySelector('.article-content');
  const brinjikjiTableWrap = articleBody ? articleBody.querySelector('.table-responsive') : null;
  if (brinjikjiTableWrap) {
    const mriCard = document.createElement('div');
    mriCard.className = 'ux-diagram-card';
    mriCard.setAttribute('aria-label', 'Interactive asymptomatic MRI age prevalence curve');

    const head = document.createElement('div');
    head.className = 'ux-diagram-head';
    const tw = document.createElement('div');
    const kk = document.createElement('span');
    kk.className = 'ux-diagram-kicker';
    kk.textContent = 'Interactive Evidence Chart · Brinjikji et al. (n = 3,110 pain-free)';
    const tt = document.createElement('h3');
    tt.className = 'ux-diagram-title';
    tt.textContent = 'Tap Your Age Bracket to See Pain-Free MRI Prevalence';
    tw.appendChild(kk);
    tw.appendChild(tt);
    head.appendChild(tw);
    mriCard.appendChild(head);

    const cohorts = [
      { age: '20s', degen: 37, bulge: 30, prot: 29, fiss: 19, facet: 4 },
      { age: '30s', degen: 52, bulge: 40, prot: 31, fiss: 20, facet: 9 },
      { age: '40s', degen: 68, bulge: 50, prot: 33, fiss: 22, facet: 18 },
      { age: '50s', degen: 80, bulge: 60, prot: 36, fiss: 23, facet: 32 },
      { age: '60s', degen: 88, bulge: 69, prot: 38, fiss: 25, facet: 50 },
      { age: '70s', degen: 93, bulge: 77, prot: 40, fiss: 27, facet: 69 },
      { age: '80+', degen: 96, bulge: 84, prot: 43, fiss: 29, facet: 83 },
    ];

    const btnRow = document.createElement('div');
    btnRow.className = 'ux-mri-ages';
    const chartSvg = svgEl('svg', { viewBox: '0 0 640 210', class: 'ux-curve-svg', role: 'img', 'aria-label': 'Age progression chart of disc degeneration and disc bulge in pain-free adults' });

    // Grid lines
    [0, 25, 50, 75, 100].forEach((pct) => {
      const y = 175 - pct * 1.45;
      chartSvg.appendChild(svgEl('line', { x1: 48, y1: y, x2: 616, y2: y, stroke: '#dce5ee', 'stroke-width': 1 }));
      const lbl = svgEl('text', { x: 40, y: y + 4, 'text-anchor': 'end', 'font-size': '11.5', fill: '#475b6e' });
      lbl.textContent = pct + '%';
      chartSvg.appendChild(lbl);
    });

    const xPos = (i) => 78 + i * 86;
    const ptsDegen = cohorts.map((c, i) => xPos(i) + ',' + (175 - c.degen * 1.45)).join(' ');
    const ptsBulge = cohorts.map((c, i) => xPos(i) + ',' + (175 - c.bulge * 1.45)).join(' ');
    chartSvg.appendChild(svgEl('polyline', { points: ptsDegen, fill: 'none', stroke: '#074736', 'stroke-width': 3 }));
    chartSvg.appendChild(svgEl('polyline', { points: ptsBulge, fill: 'none', stroke: '#1b6d8a', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }));

    const cursorLine = svgEl('line', { x1: xPos(3), y1: 20, x2: xPos(3), y2: 175, stroke: '#0d9e7a', 'stroke-width': 1.5 });
    chartSvg.appendChild(cursorLine);

    cohorts.forEach((c, i) => {
      const x = xPos(i);
      chartSvg.appendChild(svgEl('circle', { cx: x, cy: 175 - c.degen * 1.45, r: 5, fill: '#074736' }));
      chartSvg.appendChild(svgEl('circle', { cx: x, cy: 175 - c.bulge * 1.45, r: 4.5, fill: '#1b6d8a' }));
      const xl = svgEl('text', { x: x, y: 196, 'text-anchor': 'middle', 'font-size': '12', 'font-weight': '700', fill: '#1b2a3a' });
      xl.textContent = c.age;
      chartSvg.appendChild(xl);
    });

    const readout = document.createElement('div');
    readout.className = 'ux-mri-readout';
    readout.setAttribute('aria-live', 'polite');

    const ageBtns = cohorts.map((c, ci) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ux-mri-age-btn' + (ci === 3 ? ' is-active' : '');
      b.textContent = 'Age ' + c.age;
      b.addEventListener('click', () => {
        ageBtns.forEach((o, oi) => o.classList.toggle('is-active', oi === ci));
        cursorLine.setAttribute('x1', String(xPos(ci)));
        cursorLine.setAttribute('x2', String(xPos(ci)));
        readout.textContent = 'In pain-free adults in their ' + c.age + ': ' + c.degen + '% show disc degeneration, ' + c.bulge + '% show disc bulges, ' + c.prot + '% show protrusions, ' + c.fiss + '% show annular fissures, and ' + c.facet + '% show facet degeneration.';
      });
      btnRow.appendChild(b);
      return b;
    });
    readout.textContent = 'In pain-free adults in their 50s: 80% show disc degeneration, 60% show disc bulges, 36% show protrusions, 23% show annular fissures, and 32% show facet degeneration.';

    mriCard.appendChild(btnRow);
    mriCard.appendChild(chartSvg);
    mriCard.appendChild(readout);
    brinjikjiTableWrap.parentNode.insertBefore(mriCard, brinjikjiTableWrap.nextSibling);

    // bolt-slides Slide Summary Deck Toggle at top of article-content
    const slides = [
      { kicker: 'Slide 1 of 7 · Overview', title: 'MRI Findings Are Normal Internal Aging', body: 'Up to 80% of healthy, pain-free 50-year-olds show disc degeneration and 60% show disc bulges on MRI. Structural wear rarely equals pain.' },
      { kicker: 'Slide 2 of 7 · Pain vs. Scan', title: 'High Function Exists Alongside Severe Scans', body: 'In the Wakayama Spine Study, 95.4% of high-functioning individuals showed disc degeneration on MRI, proving scans alone do not dictate disability.' },
      { kicker: 'Slide 3 of 7 · Over-Imaging Risk', title: 'Avoid the Early "MRI Trap"', body: 'Guidelines show routine early imaging increases spinal surgery rates by 8.8x and raises medical costs nearly 5x without accelerating recovery.' },
      { kicker: 'Slide 4 of 7 · Diagnosis', title: 'Clinical Correlation Over Pixels', body: 'MRI only captures a static image. True diagnosis tests how repeated movements affect nerve symptoms and matches findings to exact dermatomes.' },
      { kicker: 'Slide 5 of 7 · Safety Triage', title: 'Over 95% Have No Surgical Red Flags', body: 'Urgent MRI is reserved for rare red-flag emergencies (progressive motor weakness or cauda equina symptoms). Most back pain responds cleanly to conservative loading.' },
      { kicker: 'Slide 6 of 7 · Natural Healing', title: 'Over 90% of Lumbar Herniations Heal Naturally', body: 'Discs are living tissues. Meta-analyses show 66.6% overall regression, rising to 70% in extrusions and 96% in sequestered fragments via immune resorption.' },
      { kicker: 'Slide 7 of 7 · Next Action', title: 'Move with Mechanical Guidance', body: 'Start with a hands-on DPT evaluation (Adhventha Jayanagar, GVG InVivo JP Nagar, or global video consult) focused on restoring function rather than fear.' },
    ];

    const deckBar = document.createElement('div');
    deckBar.className = 'ux-deck-bar';
    const dLabel = document.createElement('strong');
    dLabel.style.fontSize = '15px';
    dLabel.textContent = 'Reading Mode:';
    const modeGrp = document.createElement('div');
    modeGrp.className = 'ux-deck-mode-group';

    const btnFull = document.createElement('button');
    btnFull.type = 'button';
    btnFull.className = 'ux-filter-pill is-active';
    btnFull.textContent = 'Full Article (8 min)';
    const btnDeck = document.createElement('button');
    btnDeck.type = 'button';
    btnDeck.className = 'ux-filter-pill';
    btnDeck.textContent = 'Open 7-Slide Summary Deck';

    const deckShell = document.createElement('section');
    deckShell.className = 'ux-deck-shell';
    deckShell.hidden = true;
    deckShell.setAttribute('aria-label', '7-slide article summary deck');

    const sKicker = document.createElement('div');
    sKicker.className = 'ux-deck-kicker';
    const sTitle = document.createElement('h3');
    sTitle.className = 'ux-deck-slide-title';
    const sBody = document.createElement('p');
    sBody.className = 'ux-deck-slide-body';
    const sControls = document.createElement('div');
    sControls.className = 'ux-deck-controls';
    const prevSlideBtn = document.createElement('button');
    prevSlideBtn.type = 'button';
    prevSlideBtn.className = 'ux-deck-btn ux-deck-btn--ghost';
    prevSlideBtn.textContent = 'Previous Slide';
    const nextSlideBtn = document.createElement('button');
    nextSlideBtn.type = 'button';
    nextSlideBtn.className = 'ux-deck-btn';
    nextSlideBtn.textContent = 'Next Slide';

    let sIdx = 0;
    const renderSlide = (i) => {
      sIdx = (i + slides.length) % slides.length;
      sKicker.textContent = slides[sIdx].kicker;
      sTitle.textContent = slides[sIdx].title;
      sBody.textContent = slides[sIdx].body;
    };
    prevSlideBtn.addEventListener('click', () => renderSlide(sIdx - 1));
    nextSlideBtn.addEventListener('click', () => renderSlide(sIdx + 1));
    sControls.appendChild(prevSlideBtn);
    sControls.appendChild(nextSlideBtn);
    deckShell.appendChild(sKicker);
    deckShell.appendChild(sTitle);
    deckShell.appendChild(sBody);
    deckShell.appendChild(sControls);
    renderSlide(0);

    btnFull.addEventListener('click', () => {
      deckShell.hidden = true;
      btnFull.classList.add('is-active');
      btnDeck.classList.remove('is-active');
    });
    btnDeck.addEventListener('click', () => {
      deckShell.hidden = false;
      btnDeck.classList.add('is-active');
      btnFull.classList.remove('is-active');
    });

    modeGrp.appendChild(btnFull);
    modeGrp.appendChild(btnDeck);
    deckBar.appendChild(dLabel);
    deckBar.appendChild(modeGrp);
    articleBody.insertBefore(deckShell, articleBody.firstChild);
    articleBody.insertBefore(deckBar, deckShell);
  }

  // Wave 2: Side-by-Side Clinical Method Comparator (expertise.html #expertise)
  if (expMatrix && document.querySelector('.sp-hero')) {
    const expCells = Array.from(expMatrix.querySelectorAll('.exp-cell'));
    if (expCells.length >= 2) {
      const parsedMethods = expCells.map((cell) => {
        const title = (cell.querySelector('h3') || {}).textContent || '';
        const scope = (cell.querySelector('.exp-scope') || {}).textContent || '';
        const desc = (cell.querySelector('p') || {}).textContent || '';
        const bullets = Array.from(cell.querySelectorAll('.exp-meta-list li')).map((li) => li.textContent.trim());
        return { title: title.trim(), scope: scope.trim(), desc: desc.trim(), meta1: bullets[0] || '', meta2: bullets[1] || '' };
      });

      const compPanel = document.createElement('div');
      compPanel.className = 'ux-ledger-panel';
      const ch3 = document.createElement('h3');
      ch3.style.margin = '0 0 6px';
      ch3.style.fontSize = '20px';
      ch3.style.color = 'var(--teal-950)';
      ch3.textContent = 'Compare Any Two Clinical Techniques Side by Side';
      const csub = document.createElement('p');
      csub.style.margin = '0';
      csub.style.fontSize = '15.5px';
      csub.style.color = 'var(--slate)';
      csub.textContent = 'Select two methods below to compare target tissues, clinical role, and best-fit conditions.';

      const ctrls = document.createElement('div');
      ctrls.className = 'ux-compare-controls';
      const selA = document.createElement('select');
      selA.className = 'ux-select';
      selA.setAttribute('aria-label', 'First technique to compare');
      const selB = document.createElement('select');
      selB.className = 'ux-select';
      selB.setAttribute('aria-label', 'Second technique to compare');

      parsedMethods.forEach((m, idx) => {
        const oa = document.createElement('option');
        oa.value = String(idx);
        oa.textContent = m.title;
        const ob = oa.cloneNode(true);
        selA.appendChild(oa);
        selB.appendChild(ob);
      });
      selA.value = '0';
      selB.value = '1';

      const wrap = document.createElement('div');
      wrap.className = 'ux-compare-table-wrap';
      const table = document.createElement('table');
      table.className = 'ux-compare-table';
      const thead = document.createElement('thead');
      const trHead = document.createElement('tr');
      const th0 = document.createElement('th'); th0.textContent = 'Dimension';
      const th1 = document.createElement('th');
      const th2 = document.createElement('th');
      trHead.appendChild(th0); trHead.appendChild(th1); trHead.appendChild(th2);
      thead.appendChild(trHead);
      const tbody = document.createElement('tbody');
      table.appendChild(thead);
      table.appendChild(tbody);
      wrap.appendChild(table);

      const renderCompare = () => {
        const a = parsedMethods[Number(selA.value)] || parsedMethods[0];
        const b = parsedMethods[Number(selB.value)] || parsedMethods[1];
        th1.textContent = a.title;
        th2.textContent = b.title;
        tbody.replaceChildren();
        [
          ['Scope', a.scope, b.scope],
          ['How It Works', a.desc, b.desc],
          ['Best For', a.meta1, b.meta1],
          ['Clinical Credential / Role', a.meta2, b.meta2],
        ].forEach(([dim, va, vb]) => {
          const r = document.createElement('tr');
          const c0 = document.createElement('td');
          const st = document.createElement('strong');
          st.textContent = dim;
          c0.appendChild(st);
          const c1 = document.createElement('td'); c1.textContent = va;
          const c2 = document.createElement('td'); c2.textContent = vb;
          r.appendChild(c0); r.appendChild(c1); r.appendChild(c2);
          tbody.appendChild(r);
        });
      };

      selA.addEventListener('change', renderCompare);
      selB.addEventListener('change', renderCompare);
      renderCompare();

      ctrls.appendChild(selA);
      ctrls.appendChild(selB);
      compPanel.appendChild(ch3);
      compPanel.appendChild(csub);
      compPanel.appendChild(ctrls);
      compPanel.appendChild(wrap);
      expMatrix.parentNode.appendChild(compPanel);
    }
  }

  // Wave 2: Reviews Case Outcome Strip + Video Shorts Theater Modal (reviews.html & clinic shorts)
  const patientStories = document.getElementById('patient-stories');
  if (patientStories) {
    const revWire = patientStories.querySelector('.sp-review-wire');
    if (revWire) {
      const strip = document.createElement('div');
      strip.className = 'ux-outcome-strip';
      [
        ['Lumbar & Sciatica (5 yrs)', 'Pain reduced to near nil; returned to carrying 20L water weights.'],
        ['Advised Shoulder Surgery', 'Pain completely resolved after 6 focused physiotherapy sessions.'],
        ['3-Year Severe Headaches', 'Resolved medication-free by targeting upper cervical neck mechanics.'],
      ].forEach(([title, note]) => {
        const item = document.createElement('div');
        item.className = 'ux-outcome-item';
        const st = document.createElement('strong'); st.textContent = title;
        const sp = document.createElement('span'); sp.textContent = note;
        item.appendChild(st);
        item.appendChild(sp);
        strip.appendChild(item);
      });
      revWire.parentNode.insertBefore(strip, revWire);
    }
  }

  const allShortCards = Array.from(document.querySelectorAll('.yt-short-card[data-yt-id]'));
  if (allShortCards.length > 0) {
    const modal = document.createElement('dialog');
    modal.className = 'ux-video-modal';
    modal.setAttribute('aria-label', 'Clinic video theater viewer');

    const mHead = document.createElement('div');
    mHead.className = 'ux-video-modal-head';
    const mTitle = document.createElement('strong');
    mTitle.style.fontSize = '15px';
    const mClose = document.createElement('button');
    mClose.type = 'button';
    mClose.className = 'ux-deck-btn ux-deck-btn--ghost';
    mClose.textContent = 'Close';
    mHead.appendChild(mTitle);
    mHead.appendChild(mClose);

    const mFrame = document.createElement('div');
    mFrame.className = 'ux-video-modal-frame';

    const mFoot = document.createElement('div');
    mFoot.className = 'ux-video-modal-foot';
    const mPrev = document.createElement('button');
    mPrev.type = 'button';
    mPrev.className = 'ux-deck-btn ux-deck-btn--ghost';
    mPrev.textContent = 'Previous Short';
    const mNext = document.createElement('button');
    mNext.type = 'button';
    mNext.className = 'ux-deck-btn';
    mNext.textContent = 'Next Short';
    mFoot.appendChild(mPrev);
    mFoot.appendChild(mNext);

    modal.appendChild(mHead);
    modal.appendChild(mFrame);
    modal.appendChild(mFoot);
    document.body.appendChild(modal);
    enableDialogLightDismissFallback(modal);

    let vIdx = 0;
    const loadTheaterShort = (i) => {
      vIdx = (i + allShortCards.length) % allShortCards.length;
      const card = allShortCards[vIdx];
      const ytId = card.getAttribute('data-yt-id');
      const ytTitle = card.getAttribute('data-yt-title') || 'Clinic Short';
      mTitle.textContent = ytTitle + ' (' + (vIdx + 1) + '/' + allShortCards.length + ')';
      const ifr = document.createElement('iframe');
      ifr.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
      ifr.title = ytTitle;
      ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      ifr.referrerPolicy = 'strict-origin-when-cross-origin';
      ifr.allowFullscreen = true;
      mFrame.replaceChildren(ifr);
    };

    const closeModal = () => {
      mFrame.replaceChildren();
      if (modal.open) modal.close();
    };
    mClose.addEventListener('click', closeModal);
    modal.addEventListener('close', () => mFrame.replaceChildren());
    mPrev.addEventListener('click', () => loadTheaterShort(vIdx - 1));
    mNext.addEventListener('click', () => loadTheaterShort(vIdx + 1));

    allShortCards.forEach((card, idx) => {
      const tBtn = document.createElement('button');
      tBtn.type = 'button';
      tBtn.className = 'ux-theater-btn';
      tBtn.textContent = allShortCards.length > 1 ? 'Theater (' + (idx + 1) + '/' + allShortCards.length + ')' : 'Theater View';
      tBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        loadTheaterShort(idx);
        modal.showModal();
      });
      card.appendChild(tBtn);
    });
  }

  // Wave 2: Hospital Comparison Matrix (contact.html #locations) & First-Visit Checklist on Location Pages
  const contactLocs = document.querySelector('#locations .sp-hospitals-split');
  if (contactLocs) {
    const ledger = document.createElement('div');
    ledger.className = 'ux-ledger-panel';
    const lh3 = document.createElement('h3');
    lh3.style.margin = '0 0 12px';
    lh3.style.fontSize = '20px';
    lh3.style.color = 'var(--teal-950)';
    lh3.textContent = 'Compare Consultation Options at a Glance';

    const wrap = document.createElement('div');
    wrap.className = 'ux-compare-table-wrap';
    const tbl = document.createElement('table');
    tbl.className = 'ux-compare-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    ['Option', 'Location / Coverage', 'Best Suited For', 'Booking Policy'].forEach((h) => {
      const th = document.createElement('th'); th.textContent = h; hr.appendChild(th);
    });
    thead.appendChild(hr);
    const tbody = document.createElement('tbody');
    [
      ['Adhventha Hospital', 'No. 31, 45th Cross, Sangam Circle, Jayanagar 8th Block (560070)', 'Jayanagar 1st-9th Block, Basavanagudi, Banashankari, BTM Layout', 'No referral needed; Call/WhatsApp +91-9895365932'],
      ['GVG InVivo Hospital', 'No. 647, 5th Main Road, RBI Layout, JP Nagar 7th Phase (560078)', 'JP Nagar 1st-8th Phase, Puttenahalli, Bannerghatta Rd, Arekere', 'No referral needed; Call/WhatsApp +91-9895365932'],
      ['Online Video Consult', 'Worldwide remote video appointment', 'Mechanical screen, posture coaching, follow-ups outside Bengaluru', 'Same-day query response; Worldwide availability'],
    ].forEach((cols) => {
      const tr = document.createElement('tr');
      cols.forEach((val, ci) => {
        const td = document.createElement('td');
        if (ci === 0) { const s = document.createElement('strong'); s.textContent = val; td.appendChild(s); }
        else td.textContent = val;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    tbl.appendChild(thead);
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);
    ledger.appendChild(lh3);
    ledger.appendChild(wrap);
    contactLocs.parentNode.appendChild(ledger);
  }

  const localClinicBox = document.querySelector('#clinic-details .clinic-detail-list');
  if (localClinicBox) {
    const prep = document.createElement('div');
    prep.className = 'ux-mri-readout';
    prep.style.marginTop = '16px';
    const pst = document.createElement('strong');
    pst.textContent = 'First-Visit Checklist: ';
    const ptxt = document.createTextNode('No prior referral required. Bring recent MRI, X-ray, or surgical summaries if available so clinical correlation can be paired directly with hands-on movement testing.');
    prep.appendChild(pst);
    prep.appendChild(ptxt);
    localClinicBox.parentNode.appendChild(prep);
  }

  // Wave 2: FAQ Deep-Link & Micro-Actions across faq.html and index.html #faq
  document.querySelectorAll('details.faq-item').forEach((det, idx) => {
    if (!det.id) det.id = 'faq-q-' + (idx + 1);
    const sum = det.querySelector('summary');
    const qText = sum ? sum.textContent.trim() : 'this question';
    const act = document.createElement('div');
    act.className = 'ux-faq-actions';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'ux-faq-action-link';
    copyBtn.textContent = 'Copy direct link';
    copyBtn.addEventListener('click', () => {
      copyWithToast(window.location.origin + window.location.pathname + '#' + det.id, 'Question link copied');
    });

    const waAsk = document.createElement('a');
    waAsk.className = 'ux-faq-action-link';
    waAsk.href = 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I have a question about: ' + qText);
    waAsk.target = '_blank';
    waAsk.rel = 'noopener';
    waAsk.textContent = 'Ask this on WhatsApp';

    act.appendChild(copyBtn);
    act.appendChild(waAsk);
    det.appendChild(act);
  });

  // Wave 3: Lazy Interactive 3D Posture & Segmental Spine Kinematics Sandbox (expertise.html & approach.html)
  const sandboxMount = document.querySelector('#expertise .exp-matrix, #process .sp-process-rail');
  if (sandboxMount && document.querySelector('.sp-hero')) {
    const panel = document.createElement('details');
    panel.className = 'ux-3d-panel';
    const sum = document.createElement('summary');
    sum.style.cursor = 'pointer';
    sum.style.fontWeight = '700';
    sum.style.fontSize = '17px';
    sum.style.color = 'var(--teal-950)';
    sum.textContent = 'Interactive 3D Posture & Lumbar Segment Mechanics Visualizer';
    panel.appendChild(sum);

    const stage = document.createElement('div');
    stage.className = 'ux-3d-stage';
    const canvas = document.createElement('canvas');
    canvas.className = 'ux-3d-canvas';
    canvas.width = 380;
    canvas.height = 250;
    canvas.setAttribute('aria-label', 'Interactive 3D spine posture model');

    const ctrls = document.createElement('div');
    ctrls.className = 'ux-3d-controls';
    const readout = document.createElement('div');
    readout.className = 'ux-mri-readout';
    readout.setAttribute('aria-live', 'polite');

    const presets = [
      { id: 'slump', label: 'Slumped Desk Flexion', curve: 0.72, info: 'Sustained forward lumbar slump loads the posterior disc annulus and can irritate directional sensitivity during long desk hours.' },
      { id: 'neutral', label: 'Balanced Alignment', curve: -0.25, info: 'Balanced physiological lordosis distributes axial weight smoothly across intervertebral discs and facet joints.' },
      { id: 'extension', label: 'Controlled Extension (MDT)', curve: -0.78, info: 'Controlled repeated extension can centralize directional lumbar disc symptoms when clinically indicated in McKenzie MDT.' },
    ];

    let targetCurve = -0.25;
    let curCurve = -0.25;
    let yaw = 0.45;
    let initialized = false;

    const btnWrap = document.createElement('div');
    btnWrap.className = 'ux-wa-row';
    presets.forEach((p, pi) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ux-wa-chip' + (pi === 1 ? ' is-selected' : '');
      b.textContent = p.label;
      b.addEventListener('click', () => {
        btnWrap.querySelectorAll('.ux-wa-chip').forEach((c, ci) => c.classList.toggle('is-selected', ci === pi));
        targetCurve = p.curve;
        readout.textContent = p.info;
        draw3DSpine();
      });
      btnWrap.appendChild(b);
    });
    readout.textContent = presets[1].info;

    const sliderLabel = document.createElement('label');
    sliderLabel.style.fontSize = '13.5px';
    sliderLabel.style.fontWeight = '600';
    sliderLabel.style.color = 'var(--slate)';
    sliderLabel.textContent = 'Rotate 3D View Angle';
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '-180';
    slider.max = '180';
    slider.value = '26';
    slider.style.width = '100%';
    slider.addEventListener('input', () => {
      yaw = (Number(slider.value) * Math.PI) / 180;
      draw3DSpine();
    });

    ctrls.appendChild(btnWrap);
    ctrls.appendChild(sliderLabel);
    ctrls.appendChild(slider);
    ctrls.appendChild(readout);
    stage.appendChild(canvas);
    stage.appendChild(ctrls);
    panel.appendChild(stage);

    function draw3DSpine() {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      curCurve += (targetCurve - curCurve) * 0.45;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cx = canvas.width / 2;
      const numVert = 7;

      // Project 3D vertebrae rings from L5 up to T12
      for (let i = 0; i < numVert; i++) {
        const t = i / (numVert - 1);
        const y3 = 205 - t * 155;
        const zOffset = Math.sin(t * Math.PI) * curCurve * 38;
        const rotX = zOffset * sinY;
        const rotZ = zOffset * cosY;
        const scale = 1 + rotZ * 0.0022;
        const px = cx + rotX;
        const py = y3;
        const w = 44 * scale;
        const h = 13 * scale;

        // Intervertebral disc cushion below vertebra
        if (i < numVert - 1) {
          ctx.fillStyle = curCurve > 0.3 ? 'rgba(245, 158, 11, 0.55)' : 'rgba(13, 158, 122, 0.55)';
          ctx.fillRect(px - w * 0.42, py - h - 5, w * 0.84, 5);
        }

        // 3D vertebral body ellipse + bevel
        ctx.fillStyle = '#dce8f2';
        ctx.strokeStyle = '#607d99';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(px - w / 2, py - h / 2, w, h, 4);
        } else {
          ctx.rect(px - w / 2, py - h / 2, w, h);
        }
        ctx.fill();
        ctx.stroke();

        // Spinous process cue rotated by cosY
        ctx.fillStyle = '#0d9e7a';
        ctx.beginPath();
        ctx.arc(px + sinY * 22, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (Math.abs(targetCurve - curCurve) > 0.01 && panel.open) {
        requestAnimationFrame(draw3DSpine);
      }
    }

    let dragging = false;
    let lastX = 0;
    canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!dragging || !panel.open) return;
      yaw += (e.clientX - lastX) * 0.015;
      lastX = e.clientX;
      draw3DSpine();
    });

    panel.addEventListener('toggle', () => {
      if (panel.open) {
        if (!initialized) initialized = true;
        draw3DSpine();
      }
    });

    sandboxMount.parentNode.appendChild(panel);
  }

  // Wave 3: Mobile Floating Island CTA & Accessible Booking Sheet Dialog
  if (!document.querySelector('.ux-mobile-island')) {
    const island = document.createElement('button');
    island.type = 'button';
    island.className = 'ux-mobile-island';
    island.setAttribute('aria-haspopup', 'dialog');
    island.appendChild(createSvgIcon(['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'], 15));
    const itxt = document.createElement('span');
    itxt.textContent = 'Book Consult';
    island.appendChild(itxt);

    const sheet = document.createElement('dialog');
    sheet.className = 'ux-booking-sheet';
    sheet.setAttribute('aria-label', 'Quick appointment booking options');

    const sHead = document.createElement('div');
    sHead.style.display = 'flex';
    sHead.style.justifyContent = 'space-between';
    sHead.style.alignItems = 'center';
    const sh3 = document.createElement('h3');
    sh3.style.margin = '0';
    sh3.style.fontSize = '20px';
    sh3.textContent = 'Book with Dr. Midhun (PT, DPT)';
    const sClose = document.createElement('button');
    sClose.type = 'button';
    sClose.className = 'ux-wa-chip';
    sClose.textContent = 'Close';
    sClose.addEventListener('click', () => sheet.close());
    sHead.appendChild(sh3);
    sHead.appendChild(sClose);

    const sSub = document.createElement('p');
    sSub.style.margin = '8px 0 0';
    sSub.style.fontSize = '15px';
    sSub.style.color = 'var(--slate)';
    sSub.textContent = 'No prior referral required. Same-day responses via phone or WhatsApp.';

    const acts = document.createElement('div');
    acts.className = 'ux-sheet-actions';
    [
      ['Call Clinic: +91-9895365932', 'tel:+919895365932', 'btn btn-navy'],
      ['WhatsApp: Jayanagar (Adhventha Hospital)', 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I would like to book an appointment at Adhventha Hospital, Jayanagar.'), 'btn btn-whatsapp'],
      ['WhatsApp: JP Nagar (GVG InVivo Hospital)', 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I would like to book an appointment at GVG InVivo Hospital, JP Nagar.'), 'btn btn-navy-outline'],
      ['WhatsApp: Worldwide Video Consult', 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I would like to schedule an online video physiotherapy consultation.'), 'btn btn-navy-outline'],
    ].forEach(([label, href, cls]) => {
      const a = document.createElement('a');
      a.className = cls;
      a.href = href;
      if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
      a.textContent = label;
      acts.appendChild(a);
    });

    sheet.appendChild(sHead);
    sheet.appendChild(sSub);
    sheet.appendChild(acts);
    document.body.appendChild(island);
    document.body.appendChild(sheet);
    enableDialogLightDismissFallback(sheet);
    island.addEventListener('click', () => sheet.showModal());
  }

  /* ------------------------------------------------------------------------
     16. Wave 4 Clinical Widgets (Finder Combobox, Consult Questionnaire,
         MRI Jargon Flip Translator, Credential Popovers, Magellan Bar,
         Print Summary Mode & Reading Comfort Bar)
     ------------------------------------------------------------------------ */

  // 1. Neighbourhood & Clinic Finder Combobox (#locations on contact/index & #clinic-details on local pages)
  const finderAnchor = document.querySelector('#locations .loc-grid, #locations .sp-hospitals-split, #clinic-details .clinic-grid');
  if (finderAnchor) {
    const clinicData = {
      adhventha: {
        name: 'Adhventha Hospital (Jayanagar)',
        addr: 'No. 31, 45th Cross, Sangam Circle, Jayanagar 8th Block, Bengaluru 560070',
        guide: 'physiotherapist-jayanagar.html',
        maps: 'https://www.google.com/maps/dir/?api=1&destination=12.9177546,77.5772003',
        areas: ['Jayanagar 1st-9th Block', 'Sangam Circle', 'Basavanagudi', 'Banashankari', 'BTM Layout', 'JP Nagar North'],
      },
      gvg: {
        name: 'GVG InVivo Hospital (JP Nagar)',
        addr: 'No. 647, 5th Main Road, RBI Layout, JP Nagar 7th Phase, Bengaluru 560078',
        guide: 'physiotherapist-jp-nagar.html',
        maps: 'https://www.google.com/maps/dir/?api=1&destination=12.8918876,77.5797124',
        areas: ['JP Nagar 1st-8th Phase', 'RBI Layout', 'Puttenahalli', 'Brigade Millennium', 'Konanakunte', 'Bannerghatta Road', 'Arekere', 'Bilekahalli', 'Hulimavu'],
      },
      video: {
        name: 'Online Video Physiotherapy Consult',
        addr: 'Worldwide remote video appointment for posture, mechanical spine screen & guided rehab',
        guide: 'contact.html',
        maps: 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I would like to schedule an online video physiotherapy consultation.'),
        areas: ['Outside Bengaluru / Global Online'],
      },
    };

    const allHoods = [];
    Object.keys(clinicData).forEach((k) => {
      clinicData[k].areas.forEach((area) => allHoods.push({ area: area, key: k }));
    });

    const fBox = document.createElement('div');
    fBox.className = 'ux-finder-box';
    const fh3 = document.createElement('h3');
    fh3.className = 'ux-diagram-title';
    fh3.style.margin = '0';
    fh3.textContent = 'Find Your Closest Clinic by Bengaluru Neighbourhood';

    const ctrls = document.createElement('div');
    ctrls.className = 'ux-finder-controls';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'ux-finder-input';
    input.setAttribute('aria-label', 'Search Bengaluru neighbourhood or remote consult');
    input.placeholder = 'Type locality (e.g. Banashankari, RBI Layout, BTM, Bannerghatta, Online)...';

    const chips = document.createElement('div');
    chips.className = 'ux-finder-chips';

    const resCard = document.createElement('div');
    resCard.className = 'ux-finder-result';
    resCard.setAttribute('aria-live', 'polite');

    const resInfo = document.createElement('div');
    resInfo.className = 'ux-finder-result-info';
    const resStrong = document.createElement('strong');
    const resSpan = document.createElement('span');
    resInfo.appendChild(resStrong);
    resInfo.appendChild(resSpan);

    const resActions = document.createElement('div');
    resActions.style.display = 'flex';
    resActions.style.flexWrap = 'wrap';
    resActions.style.gap = '8px';
    const linkDir = document.createElement('a');
    linkDir.className = 'btn btn-navy';
    linkDir.target = '_blank';
    linkDir.rel = 'noopener';
    const linkGuide = document.createElement('a');
    linkGuide.className = 'btn btn-navy-outline';
    linkGuide.textContent = 'Clinic Guide';
    const linkWa = document.createElement('a');
    linkWa.className = 'btn btn-whatsapp';
    linkWa.target = '_blank';
    linkWa.rel = 'noopener';
    linkWa.textContent = 'Book via WhatsApp';

    resActions.appendChild(linkDir);
    resActions.appendChild(linkGuide);
    resActions.appendChild(linkWa);
    resCard.appendChild(resInfo);
    resCard.appendChild(resActions);

    const selectNeighborhood = (hood) => {
      const c = clinicData[hood.key];
      resStrong.textContent = hood.area + ' -> Closest Match: ' + c.name;
      resSpan.textContent = c.addr;
      linkDir.href = c.maps;
      linkDir.textContent = hood.key === 'video' ? 'Schedule Video Slot' : 'Get Map Directions';
      linkGuide.href = c.guide;
      linkGuide.hidden = hood.key === 'video';
      linkWa.href = 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I am near ' + hood.area + ' and would like to book at ' + c.name + '.');
    };

    const renderFinderChips = (query) => {
      const q = (query || '').trim().toLowerCase();
      chips.replaceChildren();
      const filtered = allHoods.filter((h) => !q || h.area.toLowerCase().includes(q) || clinicData[h.key].name.toLowerCase().includes(q));
      if (!filtered.length) {
        const none = document.createElement('span');
        none.style.fontSize = '14px';
        none.style.color = 'var(--slate)';
        none.textContent = 'No exact neighbourhood match. Showing Video & South Bengaluru clinics.';
        chips.appendChild(none);
        selectNeighborhood(allHoods[allHoods.length - 1]);
        return;
      }
      filtered.forEach((h, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-wa-chip' + (idx === 0 ? ' is-selected' : '');
        b.textContent = h.area;
        b.addEventListener('click', () => {
          chips.querySelectorAll('.ux-wa-chip').forEach((o) => o.classList.remove('is-selected'));
          b.classList.add('is-selected');
          selectNeighborhood(h);
        });
        chips.appendChild(b);
      });
      selectNeighborhood(filtered[0]);
    };

    input.addEventListener('input', () => renderFinderChips(input.value));
    renderFinderChips('');

    ctrls.appendChild(input);
    fBox.appendChild(fh3);
    fBox.appendChild(ctrls);
    fBox.appendChild(chips);
    fBox.appendChild(resCard);
    finderAnchor.parentNode.insertBefore(fBox, finderAnchor);
  }

  // 2. In-Person vs. Video Consult Decision Questionnaire (contact.html#booking-hub & faq.html#faq-directory)
  const quizHost = document.querySelector('#booking-hub .container, #faq-directory .container');
  if (quizHost) {
    const qPanel = document.createElement('div');
    qPanel.className = 'ux-ledger-panel';
    const qTitle = document.createElement('h3');
    qTitle.style.margin = '0 0 4px';
    qTitle.style.fontSize = '20px';
    qTitle.style.color = 'var(--teal-950)';
    qTitle.textContent = 'Not Sure How to Book? 3-Step Consult Recommender';
    const qSub = document.createElement('p');
    qSub.style.margin = '0';
    qSub.style.fontSize = '15px';
    qSub.style.color = 'var(--slate)';
    qSub.textContent = 'Answer three quick prompts to match in-person hospital care or global video physiotherapy.';

    const state = { area: 'jayanagar', care: 'handson', scan: 'yes' };
    const questions = [
      {
        title: '1. Where are you based?',
        key: 'area',
        opts: [
          ['jayanagar', 'Jayanagar / Basavanagudi / BTM'],
          ['jpnagar', 'JP Nagar / RBI Layout / Bannerghatta'],
          ['remote', 'Outside Bengaluru / Worldwide'],
        ],
      },
      {
        title: '2. Primary focus right now?',
        key: 'care',
        opts: [
          ['handson', 'Joint lockup, dry needling or manual care'],
          ['spine', 'Back/neck pain, posture or sports guidance'],
          ['mri', 'Post-surgery review or confusing MRI report'],
        ],
      },
      {
        title: '3. Prior MRI or X-ray?',
        key: 'scan',
        opts: [
          ['yes', 'Yes, I have scan reports'],
          ['no', 'No scan yet (direct evaluation)'],
        ],
      },
    ];

    const outBox = document.createElement('div');
    outBox.className = 'ux-finder-result';
    outBox.style.marginTop = '16px';
    outBox.setAttribute('aria-live', 'polite');
    const outInfo = document.createElement('div');
    outInfo.className = 'ux-finder-result-info';
    const outStrong = document.createElement('strong');
    const outSpan = document.createElement('span');
    outInfo.appendChild(outStrong);
    outInfo.appendChild(outSpan);
    const outWa = document.createElement('a');
    outWa.className = 'btn btn-whatsapp';
    outWa.target = '_blank';
    outWa.rel = 'noopener';
    outWa.textContent = 'Book Recommended Option on WhatsApp';
    outBox.appendChild(outInfo);
    outBox.appendChild(outWa);

    const syncQuiz = () => {
      let mode = 'Online Video Consultation';
      let modeNote = 'Structured remote mechanical screening, posture ergonomics, and progressive home exercise guidance.';
      if (state.area === 'jayanagar') {
        mode = 'In-Person at Adhventha Hospital (Jayanagar 8th Block)';
        modeNote = 'Recommended for hands-on MDT/Mulligan assessment at Sangam Circle, Jayanagar.';
      } else if (state.area === 'jpnagar') {
        mode = 'In-Person at GVG InVivo Hospital (JP Nagar 7th Phase)';
        modeNote = 'Recommended for hands-on MDT/Mulligan assessment at RBI Layout, JP Nagar.';
      }
      const scanNote = state.scan === 'yes'
        ? ' Bring/share your scan report so clinical correlation is reviewed alongside movement testing.'
        : ' No prior scan or referral is needed to book.';
      outStrong.textContent = 'Recommended: ' + mode;
      outSpan.textContent = modeNote + scanNote;
      const msg = 'Hello Dr. Midhun, I completed the booking recommender: Preference=' + mode + ', Focus=' + state.care + ', Prior Scan=' + state.scan + '.';
      outWa.href = 'https://wa.me/919895365932?text=' + encodeURIComponent(msg);
    };

    const grid = document.createElement('div');
    grid.className = 'ux-quiz-grid';
    questions.forEach((q) => {
      const col = document.createElement('div');
      col.className = 'ux-quiz-step';
      const qt = document.createElement('div');
      qt.className = 'ux-quiz-step-title';
      qt.textContent = q.title;
      const optsWrap = document.createElement('div');
      optsWrap.className = 'ux-quiz-opts';

      q.opts.forEach(([val, lbl], oi) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-quiz-opt' + (oi === 0 ? ' is-selected' : '');
        b.setAttribute('aria-pressed', oi === 0 ? 'true' : 'false');
        b.textContent = lbl;
        b.addEventListener('click', () => {
          state[q.key] = val;
          optsWrap.querySelectorAll('.ux-quiz-opt').forEach((o) => {
            o.classList.remove('is-selected');
            o.setAttribute('aria-pressed', 'false');
          });
          b.classList.add('is-selected');
          b.setAttribute('aria-pressed', 'true');
          syncQuiz();
        });
        optsWrap.appendChild(b);
      });
      col.appendChild(qt);
      col.appendChild(optsWrap);
      grid.appendChild(col);
    });
    syncQuiz();

    qPanel.appendChild(qTitle);
    qPanel.appendChild(qSub);
    qPanel.appendChild(grid);
    qPanel.appendChild(outBox);
    quizHost.appendChild(qPanel);
  }

  // 3. "MRI Jargon vs. Plain English" Interactive Flip Translator (degenerative-changes-mri.html Section 1)
  if (articleBody) {
    const firstList = articleBody.querySelector('ul + .infographic-wrap, ul');
    const sec1Ul = Array.from(articleBody.querySelectorAll('ul')).find((u) => /degenerative disc disease/i.test(u.textContent));
    if (sec1Ul) {
      const terms = [
        ['"Multilevel degenerative disc disease (DDD)"', 'Normal age-related moisture & disc height changes ("wrinkles on the inside"); found in 80% of pain-free 50-year-olds.'],
        ['"L4-L5 diffuse posterior disc bulge"', 'Outer disc contour bulging slightly; present on MRI in 50% of pain-free 40-year-olds and 60% of pain-free 50-year-olds.'],
        ['"L5-S1 disc desiccation with loss of height"', 'Gradual age hydration change from living under gravity; does not prove your back is unstable or crumbling.'],
        ['"Bilateral facet joint arthrosis & hypertrophy"', 'Normal bony adaptation of spinal hinge joints over decades; 50% of pain-free adults in their 60s show facet degeneration.'],
        ['"Annular fissure / high-intensity zone (HIZ)"', 'Visible bright spot in the outer disc ring seen in ~23% to 29% of completely symptom-free adults.'],
      ];

      const decoder = document.createElement('div');
      decoder.className = 'ux-mri-decoder';
      const dHead = document.createElement('div');
      dHead.className = 'ux-diagram-head';
      const dTitleWrap = document.createElement('div');
      const dKicker = document.createElement('span');
      dKicker.className = 'ux-diagram-kicker';
      dKicker.textContent = 'Interactive Report Translator';
      const dH3 = document.createElement('h3');
      dH3.className = 'ux-diagram-title';
      dH3.textContent = 'Tap Any MRI Phrase to Reveal Plain-English Clinical Reality';
      dTitleWrap.appendChild(dKicker);
      dTitleWrap.appendChild(dH3);

      const toggleAllBtn = document.createElement('button');
      toggleAllBtn.type = 'button';
      toggleAllBtn.className = 'ux-wa-chip';
      toggleAllBtn.textContent = 'Reveal All Translations';
      dHead.appendChild(dTitleWrap);
      dHead.appendChild(toggleAllBtn);

      const list = document.createElement('div');
      list.className = 'ux-mri-decode-list';
      let allShown = false;

      const rows = terms.map(([jargon, plain]) => {
        const row = document.createElement('div');
        row.className = 'ux-mri-decode-row';
        const txtCol = document.createElement('div');
        const jt = document.createElement('div');
        jt.className = 'ux-mri-decode-term';
        jt.textContent = jargon;
        const pt = document.createElement('div');
        pt.className = 'ux-mri-decode-plain';
        pt.hidden = true;
        pt.textContent = 'Clinical Reality: ' + plain;
        txtCol.appendChild(jt);
        txtCol.appendChild(pt);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ux-wa-chip';
        btn.textContent = 'Translate';
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', () => {
          const open = pt.hidden;
          pt.hidden = !open;
          row.classList.toggle('is-decoded', open);
          btn.textContent = open ? 'Hide' : 'Translate';
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        row.appendChild(txtCol);
        row.appendChild(btn);
        list.appendChild(row);
        return { row, pt, btn };
      });

      toggleAllBtn.addEventListener('click', () => {
        allShown = !allShown;
        rows.forEach(({ row, pt, btn }) => {
          pt.hidden = !allShown;
          row.classList.toggle('is-decoded', allShown);
          btn.textContent = allShown ? 'Hide' : 'Translate';
          btn.setAttribute('aria-expanded', allShown ? 'true' : 'false');
        });
        toggleAllBtn.textContent = allShown ? 'Hide Translations' : 'Reveal All Translations';
      });

      decoder.appendChild(dHead);
      decoder.appendChild(list);
      sec1Ul.insertAdjacentElement('afterend', decoder);
    }
  }

  // 4. Inline Credential & Technique Explainer Popovers (about.html, index.html#about, expertise.html)
  const credHosts = document.querySelectorAll('#biography .sp-prose, #about .about-prose, #expertise .exp-matrix');
  credHosts.forEach((host) => {
    const explainer = document.createElement('div');
    explainer.className = 'ux-cred-explainer';
    const lbl = document.createElement('span');
    lbl.className = 'ux-triage-label';
    lbl.textContent = 'Tap any credential for plain-English explanation:';

    const chips = document.createElement('div');
    chips.className = 'ux-cred-chips';
    const pop = document.createElement('div');
    pop.className = 'ux-popover-panel';
    pop.setAttribute('aria-live', 'polite');

    const defs = [
      ['DPT (USA)', 'Doctor of Physical Therapy from the University of Montana, USA: doctoral training in orthopaedic differential diagnosis, red-flag screening, and evidence-based rehabilitation.'],
      ['McKenzie MDT', 'Mechanical Diagnosis & Therapy: tests how repeated movements affect radiating nerve pain to find a reliable self-treatment direction you control at home.'],
      ['Mulligan MWM', 'Mobilization with Movement: painless accessory joint glides paired with your active motion to restore stiff shoulders, knees, or necks smoothly.'],
      ['Dry Needling', 'Precision release of hypersensitive myofascial trigger points to calm persistent protective guarding before active loading.'],
      ['MSc Yoga', 'Master of Science in Yoga: integrates breathing mechanics, spinal mobility, and postural endurance into medical rehab.'],
    ];

    defs.forEach(([key, txt], idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ux-wa-chip' + (idx === 0 ? ' is-selected' : '');
      b.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      b.textContent = key;
      const activate = () => {
        chips.querySelectorAll('.ux-wa-chip').forEach((o, oi) => {
          o.classList.toggle('is-selected', oi === idx);
          o.setAttribute('aria-pressed', oi === idx ? 'true' : 'false');
        });
        pop.textContent = txt;
      };
      b.addEventListener('click', activate);
      chips.appendChild(b);
    });
    pop.textContent = defs[0][1];

    explainer.appendChild(lbl);
    explainer.appendChild(chips);
    explainer.appendChild(pop);
    host.parentNode === document.querySelector('#expertise .container') || host.classList.contains('exp-matrix')
      ? host.insertAdjacentElement('afterend', explainer)
      : host.appendChild(explainer);
  });

  // 5. Magellan Sticky Section-Jump Pill Bar (Local Clinic Pages)
  const localHero = document.querySelector('.local-hero');
  if (localHero) {
    const targets = [
      ['#clinic-details', 'Clinic & Map'],
      ['#clinic-videos', 'Clinic Video'],
      ['#conditions', 'Conditions'],
      ['#reviews', 'Reviews'],
      ['#faq', 'FAQ'],
    ];
    const bookSec = document.querySelector('#book-jayanagar, #book-jp-nagar');
    if (bookSec) targets.push(['#' + bookSec.id, 'Book Slot']);

    const available = targets.filter(([sel]) => document.querySelector(sel));
    if (available.length >= 3) {
      const bar = document.createElement('nav');
      bar.className = 'ux-magellan';
      bar.setAttribute('aria-label', 'Clinic page sections');
      const wrap = document.createElement('div');
      wrap.className = 'editorial-container';
      const inner = document.createElement('div');
      inner.className = 'ux-magellan-inner';

      const links = available.map(([sel, label], li) => {
        const a = document.createElement('a');
        a.className = 'ux-magellan-link' + (li === 0 ? ' is-active' : '');
        a.href = sel;
        a.textContent = label;
        inner.appendChild(a);
        return { a, el: document.querySelector(sel) };
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              links.forEach(({ a, el }) => a.classList.toggle('is-active', el === entry.target));
            }
          });
        }, { rootMargin: '-25% 0px -60% 0px' });
        links.forEach(({ el }) => obs.observe(el));
      }

      wrap.appendChild(inner);
      bar.appendChild(wrap);
      localHero.insertAdjacentElement('afterend', bar);
    }
  }

  // 6. Print / Save Clinical Summary Sheet Button (MRI guide, Approach, Conditions)
  const printMounts = [];
  const deckBarRef = document.querySelector('.ux-deck-bar');
  if (deckBarRef) printMounts.push(deckBarRef);
  else {
    const spSecHead = document.querySelector('#process .sp-sec-head, #areas .sp-sec-head');
    if (spSecHead) printMounts.push(spSecHead);
  }
  printMounts.forEach((mount) => {
    const pBtn = document.createElement('button');
    pBtn.type = 'button';
    pBtn.className = 'ux-print-btn';
    pBtn.appendChild(createSvgIcon(['M6 9V2h12v7', 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2', 'M6 14h12v8H6z'], 14));
    const pTxt = document.createElement('span');
    pTxt.textContent = 'Print / Save Summary PDF';
    pBtn.appendChild(pTxt);
    pBtn.addEventListener('click', () => window.print());
    mount.appendChild(pBtn);
  });

  // 7. Site-Wide Accessible Reading Comfort Bar (Aa+ Text Scale & High Contrast persisted)
  const rootEl = document.documentElement;
  try {
    if (localStorage.getItem('agy_read_scale') === '1') rootEl.classList.add('ux-comfort-text');
    if (localStorage.getItem('agy_read_contrast') === '1') rootEl.classList.add('ux-comfort-contrast');
  } catch (_) {}

  const footerContainer = document.querySelector('.site-footer .container');
  if (footerContainer) {
    const cBar = document.createElement('div');
    cBar.className = 'ux-comfort-bar';
    const cLbl = document.createElement('span');
    cLbl.className = 'ux-comfort-label';
    cLbl.textContent = 'Reading Comfort:';

    const btnScale = document.createElement('button');
    btnScale.type = 'button';
    btnScale.className = 'ux-comfort-btn';
    btnScale.textContent = 'Aa+ Larger Text';
    btnScale.setAttribute('aria-pressed', rootEl.classList.contains('ux-comfort-text') ? 'true' : 'false');
    btnScale.addEventListener('click', () => {
      const on = rootEl.classList.toggle('ux-comfort-text');
      btnScale.setAttribute('aria-pressed', on ? 'true' : 'false');
      try { localStorage.setItem('agy_read_scale', on ? '1' : '0'); } catch (_) {}
      showToast(on ? 'Larger reading text enabled' : 'Standard text size restored');
    });

    const btnContrast = document.createElement('button');
    btnContrast.type = 'button';
    btnContrast.className = 'ux-comfort-btn';
    btnContrast.textContent = 'High Contrast';
    btnContrast.setAttribute('aria-pressed', rootEl.classList.contains('ux-comfort-contrast') ? 'true' : 'false');
    btnContrast.addEventListener('click', () => {
      const on = rootEl.classList.toggle('ux-comfort-contrast');
      btnContrast.setAttribute('aria-pressed', on ? 'true' : 'false');
      try { localStorage.setItem('agy_read_contrast', on ? '1' : '0'); } catch (_) {}
      showToast(on ? 'High contrast mode enabled' : 'Standard contrast restored');
    });

    cBar.appendChild(cLbl);
    cBar.appendChild(btnScale);
    cBar.appendChild(btnContrast);
    footerContainer.appendChild(cBar);
  }

  /* ------------------------------------------------------------------------
     17. MRI Guide Anti-Whitespace 3-Col Workbench & Scan Interactive Suite
     ------------------------------------------------------------------------ */
  const artHeroWrap = document.querySelector('.article-hero .article-container');
  const artBodyWrap = document.querySelector('.article-body .article-container');
  if (artHeroWrap && artBodyWrap && articleContent) {
    // 1. Expand Hero into Asymmetric 2-Col Editorial Grid (Zero Right-Side Void)
    const heroChildren = Array.from(artHeroWrap.children);
    const hGrid = document.createElement('div');
    hGrid.className = 'ux-art-hero-grid';
    const hMain = document.createElement('div');
    heroChildren.forEach((ch) => hMain.appendChild(ch));

    const snap = document.createElement('aside');
    snap.className = 'ux-hero-snap';
    snap.setAttribute('aria-label', 'Key evidence highlights');
    const sGrid = document.createElement('div');
    sGrid.className = 'ux-hero-snap-grid';
    [
      ['3,110', 'Pain-free spines (AJNR)'],
      ['80%', 'DDD @ 50 with zero pain'],
      ['>90%', 'Heal without surgery'],
    ].forEach(([num, lbl]) => {
      const box = document.createElement('div');
      box.className = 'ux-hero-snap-stat';
      const st = document.createElement('strong'); st.textContent = num;
      const sp = document.createElement('span'); sp.textContent = lbl;
      box.appendChild(st);
      box.appendChild(sp);
      sGrid.appendChild(box);
    });
    const sActs = document.createElement('div');
    sActs.style.display = 'flex';
    sActs.style.flexWrap = 'wrap';
    sActs.style.gap = '8px';
    const jDec = document.createElement('a');
    jDec.href = '#ux-mri-decoder';
    jDec.className = 'btn btn-navy';
    jDec.textContent = 'Decode MRI Phrases';
    const jChart = document.createElement('a');
    jChart.href = '#ux-mri-chart';
    jChart.className = 'btn btn-navy-outline';
    jChart.textContent = 'Age Risk Chart';
    sActs.appendChild(jDec);
    sActs.appendChild(jChart);
    snap.appendChild(sGrid);
    snap.appendChild(sActs);
    hGrid.appendChild(hMain);
    hGrid.appendChild(snap);
    artHeroWrap.appendChild(hGrid);

    // 2. Build 3-Column Editorial Workbench (Left Sticky TOC Rail + Center Article + Right Evidence Companion)
    const wb = document.createElement('div');
    wb.className = 'ux-workbench';
    const railL = document.createElement('aside');
    railL.className = 'ux-rail-left';
    railL.setAttribute('aria-label', 'Guide navigation sidebar');
    const existingToc = articleContent.querySelector('.ux-article-toc');
    if (existingToc) railL.appendChild(existingToc);

    const railR = document.createElement('aside');
    railR.className = 'ux-rail-right';
    railR.setAttribute('aria-label', 'Interactive tools and consultation shortcuts');

    const toolsCard = document.createElement('div');
    toolsCard.className = 'ux-rail-card';
    const th4 = document.createElement('h4'); th4.textContent = 'Interactive MRI Tools';
    const jList = document.createElement('div'); jList.className = 'ux-rail-jumps';
    [
      ['#ux-scan-inspector', 'Lumbar Scan Inspector'],
      ['#ux-mri-decoder', 'MRI Phrase Translator'],
      ['#ux-mri-chart', 'Brinjikji Age Chart'],
      ['#ux-redflag-check', 'Red-Flag Safety Check'],
      ['#ux-disc-resorption', 'Disc Natural Healing Rates'],
    ].forEach(([href, lbl]) => {
      const a = document.createElement('a');
      a.className = 'ux-rail-jump';
      a.href = href;
      a.textContent = lbl;
      jList.appendChild(a);
    });
    toolsCard.appendChild(th4);
    toolsCard.appendChild(jList);

    const ctaCard = document.createElement('div');
    ctaCard.className = 'ux-rail-card';
    const ch4 = document.createElement('h4'); ch4.textContent = 'Discuss Your Scan';
    const cp = document.createElement('p');
    cp.style.margin = '0 0 12px';
    cp.style.fontSize = '14px';
    cp.style.color = 'var(--slate)';
    cp.textContent = 'Have an alarming lumbar or cervical MRI report? Book a clinical correlation assessment with Dr. Midhun (DPT).';
    const waLink = document.createElement('a');
    waLink.className = 'btn btn-whatsapp';
    waLink.style.width = '100%';
    waLink.style.justifyContent = 'center';
    waLink.href = 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I read your MRI guide and would like to discuss my MRI report.');
    waLink.target = '_blank';
    waLink.rel = 'noopener';
    waLink.textContent = 'WhatsApp Scan Review';
    ctaCard.appendChild(ch4);
    ctaCard.appendChild(cp);
    ctaCard.appendChild(waLink);

    railR.appendChild(toolsCard);
    railR.appendChild(ctaCard);
    wb.appendChild(railL);
    wb.appendChild(articleContent);
    wb.appendChild(railR);
    artBodyWrap.appendChild(wb);

    // Tag existing decoder & age chart IDs for direct jumps
    const mriDec = articleContent.querySelector('.ux-mri-decoder');
    if (mriDec) mriDec.id = 'ux-mri-decoder';
    const mriCh = articleContent.querySelector('.ux-diagram-card');
    if (mriCh) mriCh.id = 'ux-mri-chart';

    // 3. Wrap Vertical Lumbar Scan Image in Compact 2-Column Split + Interactive Segment Inspector
    const lumImg = articleContent.querySelector('img[src*="lumbar-mri-degenerative-changes"]');
    const lumWrap = lumImg ? lumImg.closest('.infographic-wrap') : null;
    if (lumWrap && lumWrap.parentNode) {
      const split = document.createElement('div');
      split.className = 'ux-fig-split';
      split.id = 'ux-scan-inspector';

      const insp = document.createElement('div');
      insp.className = 'ux-scan-inspector';
      const ik = document.createElement('span');
      ik.className = 'ux-diagram-kicker';
      ik.textContent = 'Interactive Scan Walkthrough';
      const ih3 = document.createElement('h3');
      ih3.className = 'ux-diagram-title';
      ih3.style.margin = '0';
      ih3.textContent = 'Tap Any Label Visible on a Lumbar MRI';

      const markers = [
        ['L4-L5 Posterior Bulge', 'A mild posterior contour bulge seen on sagittal T2 scans. Present in 50% to 60% of pain-free adults ages 40-50; rarely requires surgery unless paired with true progressive nerve weakness.'],
        ['L5-S1 Desiccation & Height Loss', 'Darker signal on T2 scans shows lower water content ("internal wrinkles"), a normal aging change over gravity-bearing decades.'],
        ['Facet Joint Hypertrophy', 'Adaptive remodeling of posterior spinal joints; movement-guided McKenzie MDT & stabilization restore motion comfort around stiff facets.'],
        ['Thecal Sac & Nerve Exit', 'An indentation near fluid space does NOT prove nerve compression. Dermatomal reflexes, Straight Leg Raise, and repeated movements test true clinical correlation.'],
      ];

      const mBtns = document.createElement('div');
      mBtns.className = 'ux-wa-row';
      const mOut = document.createElement('div');
      mOut.className = 'ux-mri-readout';
      mOut.style.marginTop = '0';
      mOut.setAttribute('aria-live', 'polite');

      markers.forEach(([title, txt], mi) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-wa-chip' + (mi === 0 ? ' is-selected' : '');
        b.textContent = title;
        b.addEventListener('click', () => {
          mBtns.querySelectorAll('.ux-wa-chip').forEach((o, oi) => o.classList.toggle('is-selected', oi === mi));
          mOut.textContent = title + ': ' + txt;
        });
        mBtns.appendChild(b);
      });
      mOut.textContent = markers[0][0] + ': ' + markers[0][1];

      insp.appendChild(ik);
      insp.appendChild(ih3);
      insp.appendChild(mBtns);
      insp.appendChild(mOut);

      lumWrap.parentNode.insertBefore(split, lumWrap);
      split.appendChild(lumWrap);
      split.appendChild(insp);
    }

    // 4. Section 7 Interactive Red-Flag Triage Check (below figure-4)
    const fig4Img = articleContent.querySelector('img[src*="figure-4-when-mri-is-indicated-red-flags"]');
    const fig4Wrap = fig4Img ? fig4Img.closest('.infographic-wrap') : null;
    if (fig4Wrap && fig4Wrap.parentNode) {
      const rfCard = document.createElement('div');
      rfCard.className = 'ux-diagram-card';
      rfCard.id = 'ux-redflag-check';
      const rfK = document.createElement('span');
      rfK.className = 'ux-diagram-kicker';
      rfK.textContent = 'ACP / NICE / ACR Guideline Screening';
      const rfT = document.createElement('h3');
      rfT.className = 'ux-diagram-title';
      rfT.textContent = 'Red-Flag Symptom Quick Check';
      const rfList = document.createElement('div');
      rfList.className = 'ux-redflag-list';
      const rfRes = document.createElement('div');
      rfRes.className = 'ux-redflag-result';
      rfRes.setAttribute('aria-live', 'polite');

      const flags = [
        'New progressive weakness in a foot or leg (e.g. foot drop)',
        'New difficulty controlling bladder or bowel function',
        'Loss of feeling in the saddle / inner groin area',
        'High-impact trauma, unexplained fever, or cancer history alongside acute spinal pain',
      ];
      const checks = [];
      const syncRf = () => {
        const flagged = checks.filter((c) => c.checked).length;
        rfRes.classList.toggle('is-urgent', flagged > 0);
        rfRes.textContent = flagged > 0
          ? 'Red-flag screening checked (' + flagged + '): Urgent physician or orthopaedic surgical evaluation is indicated before routine exercise.'
          : 'No red-flag symptoms selected (>95% of spinal pain cases): Consistent with mechanical back pain suitable for clinical movement evaluation.';
      };

      flags.forEach((txt) => {
        const lbl = document.createElement('label');
        lbl.className = 'ux-redflag-item';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.addEventListener('change', syncRf);
        const sp = document.createElement('span');
        sp.textContent = txt;
        lbl.appendChild(cb);
        lbl.appendChild(sp);
        rfList.appendChild(lbl);
        checks.push(cb);
      });
      syncRf();

      rfCard.appendChild(rfK);
      rfCard.appendChild(rfT);
      rfCard.appendChild(rfList);
      rfCard.appendChild(rfRes);
      fig4Wrap.insertAdjacentElement('afterend', rfCard);
    }

    // 5. Section 9 Interactive Disc Morphology Resorption Explorer (below figure-5)
    const fig5Img = articleContent.querySelector('img[src*="figure-5-spontaneous-disc-resorption-rates"]');
    const fig5Wrap = fig5Img ? fig5Img.closest('.infographic-wrap') : null;
    if (fig5Wrap && fig5Wrap.parentNode) {
      const drCard = document.createElement('div');
      drCard.className = 'ux-diagram-card';
      drCard.id = 'ux-disc-resorption';
      const drK = document.createElement('span');
      drK.className = 'ux-diagram-kicker';
      drK.textContent = 'Chiu et al. & Zhong et al. Meta-Analyses';
      const drT = document.createElement('h3');
      drT.className = 'ux-diagram-title';
      drT.textContent = 'Compare Non-Surgical Disc Resorption Rates';

      const types = [
        ['Overall Herniations: 66.6%', 'Meta-analyses across lumbar disc herniation cohorts demonstrate 66.6% spontaneous regression without surgery via macrophage phagocytosis.'],
        ['Extruded Discs: 70%', 'Larger posterior extrusions expose disc material directly to immune circulation, healing in ~70% of cases conservatively.'],
        ['Sequestered Fragments: 96%', 'Free-fragment herniations carry the highest immune-mediated resorption rate (up to 96%) with time and guided conservative loading.'],
      ];

      const tRow = document.createElement('div');
      tRow.className = 'ux-wa-row';
      tRow.style.marginTop = '10px';
      const tOut = document.createElement('div');
      tOut.className = 'ux-mri-readout';
      tOut.setAttribute('aria-live', 'polite');

      types.forEach(([lbl, detail], ti) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-wa-chip' + (ti === 0 ? ' is-selected' : '');
        b.textContent = lbl;
        b.addEventListener('click', () => {
          tRow.querySelectorAll('.ux-wa-chip').forEach((o, oi) => o.classList.toggle('is-selected', oi === ti));
          tOut.textContent = detail;
        });
        tRow.appendChild(b);
      });
      tOut.textContent = types[0][1];

      drCard.appendChild(drK);
      drCard.appendChild(drT);
      drCard.appendChild(tRow);
      drCard.appendChild(tOut);
      fig5Wrap.insertAdjacentElement('afterend', drCard);
    }
  }

  /* ------------------------------------------------------------------------
     18. Lazy Real 3D Skeleton & Muscle Atlas Explorer
         (Three.js + OrganUI skeleton-3d & muscles-3d + BodyParts3D CC BY-SA 2.1)
     ------------------------------------------------------------------------ */
  const atlasModal = document.createElement('dialog');
  atlasModal.className = 'ux-atlas-modal';
  atlasModal.setAttribute('aria-label', 'Interactive 3D Musculoskeletal Anatomy Atlas');

  const aHead = document.createElement('div');
  aHead.className = 'ux-atlas-head';
  const aTitle = document.createElement('strong');
  aTitle.textContent = '3D Musculoskeletal Atlas (242 Bones & Discs · 177 Muscles)';
  const aClose = document.createElement('button');
  aClose.type = 'button';
  aClose.className = 'ux-wa-chip';
  aClose.textContent = 'Close Atlas';
  aHead.appendChild(aTitle);
  aHead.appendChild(aClose);

  const aBody = document.createElement('div');
  aBody.className = 'ux-atlas-body';

  const stageCol = document.createElement('div');
  stageCol.className = 'ux-atlas-stage-col';
  const modeBar = document.createElement('div');
  modeBar.className = 'ux-atlas-toolbar';
  const viewBar = document.createElement('div');
  viewBar.className = 'ux-atlas-toolbar';
  const canvasHost = document.createElement('div');
  canvasHost.className = 'ux-atlas-canvas-wrap';
  canvasHost.innerHTML = '';
  const loadingMsg = document.createElement('div');
  loadingMsg.style.padding = '32px';
  loadingMsg.style.color = '#e2ecf4';
  loadingMsg.style.fontSize = '15px';
  loadingMsg.textContent = 'Loading interactive 3D anatomy geometry...';
  canvasHost.appendChild(loadingMsg);

  stageCol.appendChild(modeBar);
  stageCol.appendChild(viewBar);
  stageCol.appendChild(canvasHost);

  const sideCol = document.createElement('div');
  sideCol.className = 'ux-atlas-side';

  const sInput = document.createElement('input');
  sInput.type = 'search';
  sInput.className = 'ux-finder-input';
  sInput.style.flex = 'none';
  sInput.placeholder = 'Search bone or muscle (e.g. L4, talus, mandible, supraspinatus)...';
  sInput.setAttribute('aria-label', 'Search 3D bone or muscle structure');

  const quickPins = document.createElement('div');
  quickPins.className = 'ux-atlas-list';

  const detailCard = document.createElement('div');
  detailCard.className = 'ux-mri-readout';
  detailCard.style.marginTop = '0';
  detailCard.setAttribute('aria-live', 'polite');

  const dofBox = document.createElement('div');
  dofBox.className = 'ux-popover-panel';
  dofBox.style.marginTop = '0';

  const waAtlasBtn = document.createElement('a');
  waAtlasBtn.className = 'btn btn-whatsapp';
  waAtlasBtn.target = '_blank';
  waAtlasBtn.rel = 'noopener';
  waAtlasBtn.textContent = 'Ask Dr. Midhun About This Region';

  const resetSelBtn = document.createElement('button');
  resetSelBtn.type = 'button';
  resetSelBtn.className = 'ux-wa-chip';
  resetSelBtn.textContent = 'Reset Isolation / Show Full Model';

  const footAttr = document.createElement('div');
  footAttr.className = 'ux-atlas-foot';
  const attrText = document.createTextNode('3D Anatomy Model: BodyParts3D (DBCLS) under ');
  const attrLink = document.createElement('a');
  attrLink.href = 'https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en';
  attrLink.target = '_blank';
  attrLink.rel = 'noopener';
  attrLink.textContent = 'CC BY-SA 2.1 Japan';
  const attrPost = document.createTextNode('; WebGL explorer patterns adapted from OrganUI (MIT) & Three.js.');
  footAttr.appendChild(attrText);
  footAttr.appendChild(attrLink);
  footAttr.appendChild(attrPost);

  sideCol.appendChild(sInput);
  sideCol.appendChild(quickPins);
  sideCol.appendChild(detailCard);
  sideCol.appendChild(dofBox);
  sideCol.appendChild(resetSelBtn);
  sideCol.appendChild(waAtlasBtn);
  sideCol.appendChild(footAttr);

  aBody.appendChild(stageCol);
  aBody.appendChild(sideCol);
  atlasModal.appendChild(aHead);
  atlasModal.appendChild(aBody);
  document.body.appendChild(atlasModal);
  enableDialogLightDismissFallback(atlasModal);

  let atlasCtrl = null;
  let atlasItems = [];
  let currentAtlasMode = 'skeleton';

  const clinicalGuideFor = (id, info) => {
    const hay = ((id || '') + ' ' + (info ? info.g + ' ' + info.n : '')).toLowerCase();
    if (/vertebra|lumbar|cervical|sacrum|disc|back|neck|sternocleido|trapezius/.test(hay)) {
      return {
        dof: 'Spinal Biomechanics: Sagittal flexion/extension, lateral glide & axial rotation (assessed with McKenzie MDT repeated movements).',
        rehab: 'Spine & Radicular Care (McKenzie MDT & Manual Therapy)',
      };
    }
    if (/talus|calcaneus|tarsal|metatarsal|ankle|gastrocnemius|soleus|tibialis|fibula|tibia|foot|lower leg/.test(hay)) {
      return {
        dof: 'Ankle / Foot Complex: Talocrural dorsiflexion-plantarflexion & subtalar inversion-eversion (Mulligan MWM + eccentric Achilles loading).',
        rehab: 'Ankle, Extremity & Tendon Recovery',
      };
    }
    if (/femur|patella|meniscus|knee|quadriceps|hamstring|thigh|hip|piriformis|glute/.test(hay)) {
      return {
        dof: 'Hip / Knee Complex: Multi-planar hip rotation + knee flexion/extension & ACL/patellar load control.',
        rehab: 'Joint Mobilization & Sports Rehab',
      };
    }
    if (/humerus|scapula|clavicle|deltoid|supraspinatus|infraspinatus|rotator|shoulder|radius|ulna|arm/.test(hay)) {
      return {
        dof: 'Shoulder / Elbow Complex: Scapulohumeral rhythm, elevation & cuff dynamic centering (MWM + progressive cuff loading).',
        rehab: 'Shoulder & Upper Limb Rehabilitation',
      };
    }
    if (/mandible|temporal|skull|chewing|masseter|temporalis/.test(hay)) {
      return {
        dof: 'Craniomandibular / Upper Cervical: TMJ hinge + glide mechanics paired with upper-cervical SNAGs.',
        rehab: 'TMJ Dysfunction & Cervicogenic Headaches',
      };
    }
    return {
      dof: 'Click any structure directly on the 3D model or search above to isolate it.',
      rehab: '1:1 DPT Mechanical Evaluation',
    };
  };

  const updateInspector = (id, info) => {
    const cg = clinicalGuideFor(id, info);
    if (!id || !info) {
      detailCard.textContent = 'Drag to rotate 360 degrees, scroll to zoom, and tap any bone or muscle to isolate it in #3df2ce highlight.';
    } else {
      detailCard.textContent = info.n + ' (' + info.g + '): ' + info.d;
    }
    dofBox.textContent = cg.dof + ' · Care Focus: ' + cg.rehab;
    const label = info ? info.n : currentAtlasMode;
    waAtlasBtn.href = 'https://wa.me/919895365932?text=' + encodeURIComponent('Hello Dr. Midhun, I viewed ' + label + ' in your 3D Atlas and would like to book an evaluation.');
  };

  const renderQuickList = (q) => {
    quickPins.replaceChildren();
    const term = (q || '').trim().toLowerCase();
    const featuredIds = currentAtlasMode === 'skeleton'
      ? ['fourth-lumbar-vertebra-l4', 'fifth-lumbar-vertebra-l5', 'right-talus', 'right-calcaneus', 'mandible', 'right-humerus', 'right-femur']
      : ['supraspinatus', 'deltoid', 'gastrocnemius', 'piriformis', 'trapezius', 'sternocleidomastoid'];

    const pool = term
      ? atlasItems.filter((it) => it.n.toLowerCase().includes(term) || it.g.toLowerCase().includes(term) || it.id.includes(term)).slice(0, 14)
      : atlasItems.filter((it) => featuredIds.includes(it.id));

    pool.forEach((it) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ux-wa-chip';
      b.textContent = it.n;
      b.addEventListener('click', () => {
        if (atlasCtrl) atlasCtrl.select(it.id);
        else updateInspector(it.id, it);
      });
      quickPins.appendChild(b);
    });
  };

  sInput.addEventListener('input', () => renderQuickList(sInput.value));
  resetSelBtn.addEventListener('click', () => {
    if (atlasCtrl) atlasCtrl.select(null);
    updateInspector(null, null);
  });
  aClose.addEventListener('click', () => atlasModal.close());

  async function openAtlas(opts) {
    const reqMode = (opts && opts.mode) || 'skeleton';
    const reqView = (opts && opts.view) || 'anterior';
    const reqSelect = (opts && opts.select) || null;
    if (!atlasModal.open) atlasModal.showModal();

    if (!atlasCtrl) {
      try {
        const modUrl = new URL('assets/vendor/three-atlas.mjs', document.baseURI).href;
        const mod = await import(modUrl);
        atlasCtrl = await mod.mountThreeAnatomyAtlas(canvasHost, {
          baseUrl: 'assets/models',
          initialMode: reqMode,
          initialView: reqView,
          onSelect: (id, info) => updateInspector(id, info),
        });
        currentAtlasMode = reqMode;

        // Populate Mode Tabs (Skeleton vs Muscles)
        modeBar.replaceChildren();
        [['skeleton', 'Skeleton (242 Bones & Discs)'], ['muscles', 'Muscles (177 Structures)']].forEach(([m, lbl]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ux-atlas-tab' + (m === currentAtlasMode ? ' is-active' : '');
          btn.textContent = lbl;
          btn.addEventListener('click', async () => {
            modeBar.querySelectorAll('.ux-atlas-tab').forEach((o) => o.classList.remove('is-active'));
            btn.classList.add('is-active');
            currentAtlasMode = m;
            atlasItems = await atlasCtrl.setMode(m);
            renderQuickList(sInput.value);
            updateInspector(null, null);
          });
          modeBar.appendChild(btn);
        });

        // Populate Region View Camera Tabs
        viewBar.replaceChildren();
        atlasCtrl.views.forEach((v) => {
          const vb = document.createElement('button');
          vb.type = 'button';
          vb.className = 'ux-atlas-tab' + (v.key === reqView ? ' is-active' : '');
          vb.textContent = v.label;
          vb.addEventListener('click', () => {
            viewBar.querySelectorAll('.ux-atlas-tab').forEach((o) => o.classList.remove('is-active'));
            vb.classList.add('is-active');
            atlasCtrl.frameView(v.key);
          });
          viewBar.appendChild(vb);
        });

        atlasItems = atlasCtrl.items;
      } catch (err) {
        canvasHost.textContent = '3D WebGL stage unavailable (' + (err && err.message ? err.message : 'fallback mode') + '). Loading anatomical metadata directory...';
        try {
          const r = await fetch('assets/models/anatomy-meta.json');
          const j = await r.json();
          const map = j[reqMode] || {};
          atlasItems = Object.keys(map).map((id) => ({ id, ...map[id] }));
        } catch (_) {}
      }
    } else {
      if (currentAtlasMode !== reqMode) {
        currentAtlasMode = reqMode;
        atlasItems = await atlasCtrl.setMode(reqMode);
      }
      atlasCtrl.frameView(reqView);
    }

    renderQuickList('');
    if (reqSelect && atlasCtrl) {
      atlasCtrl.select(reqSelect);
    } else {
      const firstInfo = reqSelect ? atlasItems.find((i) => i.id === reqSelect) : null;
      updateInspector(reqSelect, firstInfo);
    }
  }

  // Mount Launchers across Conditions / Home Map, Expertise & Approach 3D Stage, and MRI Scan Inspector
  const mapCardHead = document.querySelector('#areas .ux-diagram-card .ux-diagram-head');
  if (mapCardHead) {
    const launchBtn = document.createElement('button');
    launchBtn.type = 'button';
    launchBtn.className = 'ux-atlas-launch-btn';
    launchBtn.textContent = 'Launch Real 3D Skeleton & Muscle Atlas';
    launchBtn.addEventListener('click', () => openAtlas({ mode: 'skeleton', view: 'ankle_foot', select: 'right-talus' }));
    mapCardHead.appendChild(launchBtn);
  }

  const sandboxDetails = document.querySelector('details.ux-3d-panel .ux-3d-controls');
  if (sandboxDetails) {
    const atlasBtn = document.createElement('button');
    atlasBtn.type = 'button';
    atlasBtn.className = 'ux-atlas-launch-btn';
    atlasBtn.textContent = 'Open Real 3D Bone & Muscle Explorer (242 Bones · 177 Muscles)';
    atlasBtn.addEventListener('click', () => openAtlas({ mode: 'skeleton', view: 'spine', select: 'fourth-lumbar-vertebra-l4' }));
    sandboxDetails.appendChild(atlasBtn);
  }

  const scanInsp = document.querySelector('#ux-scan-inspector .ux-scan-inspector');
  if (scanInsp) {
    const mri3dBtn = document.createElement('button');
    mri3dBtn.type = 'button';
    mri3dBtn.className = 'ux-atlas-launch-btn';
    mri3dBtn.textContent = 'Inspect Lumbar Spine in Real 3D Atlas';
    mri3dBtn.addEventListener('click', () => openAtlas({ mode: 'skeleton', view: 'spine', select: 'fourth-lumbar-vertebra-l4' }));
    scanInsp.appendChild(mri3dBtn);
  }
})();
