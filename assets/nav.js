/**
 * Dr. Midhun Physiotherapy - Unified Responsive Navigation System
 * Handles:
 *   1. Desktop hover/click dropdowns with keyboard navigation (Escape, Arrows, Tab)
 *   2. Mobile & Tablet Flow-Based Navigation Menu (smooth layout expansion, pushes hero down)
 *   3. 3-line hamburger to 'X' animation with synchronized ARIA states
 *   4. Mobile accordion expandable submenus with single-expansion logic
 *   5. Full accessibility (Escape key, outside clicks, focus restoration)
 */

(function () {
  'use strict';

  function initNavigation() {
    const siteHeader = document.getElementById('siteHeader') || document.querySelector('header');
    const navHamburger = document.getElementById('navHamburger');
    const mobileNavMenu = document.getElementById('mobileNavMenu');

    let isMobileNavOpen = false;

    /* ------------------------------------------------------------------------
       1. DESKTOP DROPDOWNS (min-width: 1024px)
       ------------------------------------------------------------------------ */
    const dropdownContainers = document.querySelectorAll('.nav-dropdown-item');

    dropdownContainers.forEach((container) => {
      const btn = container.querySelector('.desktop-dropdown-btn');
      const menu = container.querySelector('.desktop-dropdown-menu');
      if (!btn || !menu) return;

      const menuLinks = menu.querySelectorAll('.dropdown-item');

      function openMenu() {
        dropdownContainers.forEach((other) => {
          if (other !== container) {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('.desktop-dropdown-btn');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        container.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }

      function closeMenu() {
        container.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }

      function toggleMenu(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (container.classList.contains('is-open')) {
          closeMenu();
        } else {
          openMenu();
        }
      }

      // Click trigger
      btn.addEventListener('click', toggleMenu);

      // Keyboard support for parent button
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openMenu();
          setTimeout(() => {
            if (menuLinks.length > 0) {
              menuLinks[0].focus();
            }
          }, 10);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeMenu();
          btn.focus();
        }
      });

      // Keyboard navigation within submenu
      menu.addEventListener('keydown', (e) => {
        const currentFocused = document.activeElement;
        const index = Array.from(menuLinks).indexOf(currentFocused);

        if (e.key === 'Escape') {
          e.preventDefault();
          closeMenu();
          btn.focus();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          const nextIndex = (index + 1) % menuLinks.length;
          menuLinks[nextIndex].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prevIndex = (index - 1 + menuLinks.length) % menuLinks.length;
          menuLinks[prevIndex].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          menuLinks[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          menuLinks[menuLinks.length - 1].focus();
        } else if (e.key === 'Tab') {
          if (!e.shiftKey && index === menuLinks.length - 1) {
            closeMenu();
          } else if (e.shiftKey && index === 0) {
            closeMenu();
          }
        }
      });

      // Close when clicking an item
      menuLinks.forEach((link) => {
        link.addEventListener('click', () => {
          closeMenu();
        });
      });
    });

    // Close desktop dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      dropdownContainers.forEach((container) => {
        if (!container.contains(e.target)) {
          container.classList.remove('is-open');
          const btn = container.querySelector('.desktop-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close desktop dropdowns on global Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdownContainers.forEach((container) => {
          if (container.classList.contains('is-open')) {
            container.classList.remove('is-open');
            const btn = container.querySelector('.desktop-dropdown-btn');
            if (btn) {
              btn.setAttribute('aria-expanded', 'false');
              btn.focus();
            }
          }
        });
      }
    });

    /* ------------------------------------------------------------------------
       2. MOBILE & TABLET FLOW-BASED NAVIGATION
       Occupies document flow inside <header>, smoothly pushing the hero downward.
       ------------------------------------------------------------------------ */
    if (!navHamburger || !mobileNavMenu) return;

    function openMobileNav() {
      if (isMobileNavOpen) return;
      isMobileNavOpen = true;

      // Update Hamburger state & animation
      navHamburger.classList.add('is-active');
      navHamburger.setAttribute('aria-expanded', 'true');
      navHamburger.setAttribute('aria-label', 'Close navigation');

      // Expand Mobile Flow Panel
      mobileNavMenu.classList.add('is-open');
      mobileNavMenu.setAttribute('aria-hidden', 'false');
    }

    function closeMobileNav() {
      if (!isMobileNavOpen) return;
      isMobileNavOpen = false;

      // Reset Hamburger state
      navHamburger.classList.remove('is-active');
      navHamburger.setAttribute('aria-expanded', 'false');
      navHamburger.setAttribute('aria-label', 'Open navigation');

      // Collapse Mobile Flow Panel
      mobileNavMenu.classList.remove('is-open');
      mobileNavMenu.setAttribute('aria-hidden', 'true');

      // Restore focus to hamburger trigger
      if (document.activeElement && mobileNavMenu.contains(document.activeElement)) {
        navHamburger.focus();
      }
    }

    function toggleMobileNav() {
      if (isMobileNavOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    }

    // Hamburger button click
    navHamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileNav();
    });

    // Close mobile nav when clicking any link, CTA, or contact shortcut
    const mobileLinks = mobileNavMenu.querySelectorAll('a');
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Close mobile nav when clicking outside the site-header
    document.addEventListener('click', (e) => {
      if (isMobileNavOpen && siteHeader && !siteHeader.contains(e.target)) {
        closeMobileNav();
      }
    });

    // Close mobile nav on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMobileNavOpen) {
        e.preventDefault();
        closeMobileNav();
        navHamburger.focus();
      }
    });

    /* ------------------------------------------------------------------------
       3. MOBILE ACCORDION EXPANDABLE SUBMENUS
       Single-section expansion: opening one accordion closes previously open ones.
       ------------------------------------------------------------------------ */
    const mobileAccordions = mobileNavMenu.querySelectorAll('.mobile-accordion');

    mobileAccordions.forEach((accordion) => {
      const accBtn = accordion.querySelector('.mobile-accordion-btn');
      const accPanel = accordion.querySelector('.mobile-accordion-panel');
      if (!accBtn || !accPanel) return;

      accBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isCurrentlyExpanded = accBtn.getAttribute('aria-expanded') === 'true';

        // Close all other accordions (single-expansion)
        mobileAccordions.forEach((other) => {
          if (other !== accordion) {
            const otherBtn = other.querySelector('.mobile-accordion-btn');
            const otherPanel = other.querySelector('.mobile-accordion-panel');
            if (otherBtn && otherPanel) {
              otherBtn.setAttribute('aria-expanded', 'false');
              otherPanel.classList.remove('is-expanded');
              setTimeout(() => {
                if (otherBtn.getAttribute('aria-expanded') === 'false') {
                  otherPanel.setAttribute('hidden', '');
                }
              }, 200);
            }
          }
        });

        // Toggle clicked accordion
        if (isCurrentlyExpanded) {
          accBtn.setAttribute('aria-expanded', 'false');
          accPanel.classList.remove('is-expanded');
          setTimeout(() => {
            if (accBtn.getAttribute('aria-expanded') === 'false') {
              accPanel.setAttribute('hidden', '');
            }
          }, 200);
        } else {
          accPanel.removeAttribute('hidden');
          // Force layout recalculation for grid-template-rows animation
          void accPanel.offsetHeight;
          accBtn.setAttribute('aria-expanded', 'true');
          accPanel.classList.add('is-expanded');
        }
      });
    });

    // Resize + font settle recalculation
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth >= 1024 && isMobileNavOpen) {
          closeMobileNav();
        }
        if (typeof syncActiveGlide === 'function') {
          syncActiveGlide();
        }
      }, 100);
    });

    /* ------------------------------------------------------------------------
       4. INTERACTIVE HOVER GLIDE, POINTER SPOTLIGHT, CLICK RIPPLE & SCROLL SPY
       ------------------------------------------------------------------------ */
    const desktopNav = document.querySelector('.desktop-nav');
    let syncActiveGlide = null;

    // Header elevation fallback for browsers without @container scroll-state(scrollable: top)
    const supportsScrollState = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('container-type', 'scroll-state');
    if (!supportsScrollState) {
      function updateHeaderScroll() {
        if (!siteHeader) return;
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
      }
      window.addEventListener('scroll', updateHeaderScroll, { passive: true });
      updateHeaderScroll();
    }

    // Tactile click ripple helper
    function triggerRipple(el, event) {
      if (!el || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = (event && typeof event.clientX === 'number' && event.clientX !== 0)
        ? event.clientX - rect.left - size / 2
        : rect.width / 2 - size / 2;
      const y = (event && typeof event.clientY === 'number' && event.clientY !== 0)
        ? event.clientY - rect.top - size / 2
        : rect.height / 2 - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'nav-ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      el.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    }

    // Bind pointer spotlight + ripple to desktop items & header CTAs
    const interactiveTargets = document.querySelectorAll(
      '.site-header .logo, .desktop-link, .desktop-dropdown-btn, .dropdown-item, .header-book-btn, .header-call-btn, .mobile-link, .mobile-accordion-btn, .mobile-sublink, .mobile-book-cta'
    );
    interactiveTargets.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        el.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
      el.addEventListener('click', (e) => {
        triggerRipple(el, e);
      });
    });

    if (desktopNav) {
      const supportsScrollTargetGroup = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('scroll-target-group', 'auto');
      const glidePill = document.createElement('span');
      glidePill.className = 'nav-glide-pill';
      glidePill.setAttribute('aria-hidden', 'true');
      desktopNav.prepend(glidePill);
      const hasInPageSections = desktopNav.querySelectorAll('a.desktop-link[href^="#"], .dropdown-item[href^="#"]').length > 1;
      desktopNav.classList.add('has-glide');
      if (supportsScrollTargetGroup && hasInPageSections) {
        desktopNav.classList.add('has-native-scrollspy');
      }

      const navTriggers = Array.from(
        desktopNav.querySelectorAll('.desktop-link, .desktop-dropdown-btn')
      );
      let isHoveringNav = false;

      function moveGlideTo(targetEl) {
        if (!targetEl || window.innerWidth < 1024) {
          glidePill.classList.remove('is-visible');
          return;
        }
        const navRect = desktopNav.getBoundingClientRect();
        const itemRect = targetEl.getBoundingClientRect();
        if (itemRect.width === 0) return;

        glidePill.style.width = itemRect.width + 'px';
        glidePill.style.transform =
          'translate3d(' + (itemRect.left - navRect.left) + 'px, -50%, 0)';
        glidePill.classList.add('is-visible');
      }

      function getCurrentActiveTrigger() {
        const clsActive = desktopNav.querySelector('.desktop-link.active, .desktop-dropdown-btn.active');
        if (clsActive) return clsActive;
        if (supportsScrollTargetGroup) {
          try {
            const nativeTarget = desktopNav.querySelector('.desktop-link:target-current');
            if (nativeTarget) return nativeTarget;
            const subTarget = desktopNav.querySelector('.nav-dropdown-item:has(.dropdown-item:target-current) .desktop-dropdown-btn');
            if (subTarget) return subTarget;
          } catch (_e) {}
        }
        return null;
      }

      syncActiveGlide = function () {
        const activeTrigger = getCurrentActiveTrigger();
        if (activeTrigger) {
          moveGlideTo(activeTrigger);
        } else {
          glidePill.classList.remove('is-visible');
        }
      };

      navTriggers.forEach((trigger) => {
        trigger.addEventListener('mouseenter', () => {
          isHoveringNav = true;
          moveGlideTo(trigger);
        });
        trigger.addEventListener('focus', () => moveGlideTo(trigger));
        trigger.addEventListener('pointerdown', () => glidePill.classList.add('is-pressing'));
        trigger.addEventListener('pointerup', () => glidePill.classList.remove('is-pressing'));
        trigger.addEventListener('pointercancel', () => glidePill.classList.remove('is-pressing'));
      });

      desktopNav.addEventListener('mouseleave', () => {
        isHoveringNav = false;
        glidePill.classList.remove('is-pressing');
        syncActiveGlide();
      });

      // Set active nav state for section hash links on click + IntersectionObserver scroll-spy
      const sectionTargets = [];
      navTriggers.forEach((trigger) => {
        const href = trigger.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
          const sec = document.getElementById(href.slice(1));
          if (sec) sectionTargets.push({ el: sec, trigger: trigger });
        }
      });

      // Also map dropdown submenu section hashes (#expertise, #areas) to parent dropdown buttons
      dropdownContainers.forEach((container) => {
        const btn = container.querySelector('.desktop-dropdown-btn');
        const firstHashLink = container.querySelector('.dropdown-item[href^="#"]');
        if (btn && firstHashLink) {
          const id = firstHashLink.getAttribute('href').slice(1);
          const sec = document.getElementById(id);
          if (sec) sectionTargets.push({ el: sec, trigger: btn });
        }
      });

      function setActiveTrigger(targetTrigger, forceGlide) {
        navTriggers.forEach((t) => {
          t.classList.remove('active', 'target-current');
          t.removeAttribute('aria-current');
        });
        if (targetTrigger) {
          targetTrigger.classList.add('active', 'target-current');
          if (targetTrigger.tagName === 'A') {
            targetTrigger.setAttribute('aria-current', 'location');
          }
          if (!isHoveringNav || forceGlide) {
            moveGlideTo(targetTrigger);
          }
        }
      }

      // Update immediately when clicking in-page nav or dropdown links
      if (!supportsScrollTargetGroup) {
        desktopNav.querySelectorAll('a[href^="#"]').forEach((anchor) => {
          anchor.addEventListener('click', () => {
            const parentDropdown = anchor.closest('.nav-dropdown-item');
            const ownerTrigger = parentDropdown
              ? parentDropdown.querySelector('.desktop-dropdown-btn')
              : anchor;
            setActiveTrigger(ownerTrigger, true);
          });
        });
      }

      if (!supportsScrollTargetGroup && sectionTargets.length > 0 && 'IntersectionObserver' in window) {
        // Fallback scroll-spy for browsers without CSS scroll-target-group: auto
        if (!getCurrentActiveTrigger()) {
          setActiveTrigger(sectionTargets[0].trigger);
        }

        const observer = new IntersectionObserver(
          (entries) => {
            const visible = entries
              .filter((e) => e.isIntersecting)
              .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
            if (visible.length > 0) {
              const match = sectionTargets.find((s) => s.el === visible[0].target);
              if (match) setActiveTrigger(match.trigger);
            }
          },
          { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
        );

        sectionTargets.forEach((s) => observer.observe(s.el));
      }

      // Sync once after fonts finish loading so width is pixel-accurate
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => syncActiveGlide());
      } else {
        setTimeout(syncActiveGlide, 60);
      }
    }

    /* ------------------------------------------------------------------------
       5. PAGE-WIDE MOUSE SELECTION, CARD SPOTLIGHT & FLOATING COPY PILL
       ------------------------------------------------------------------------ */
    const btnAndSocialTargets = document.querySelectorAll('.btn, .social-icon, .linkedin-badge-link');
    btnAndSocialTargets.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        triggerRipple(btn, e);
      });
    });

    const spotlightCards = document.querySelectorAll(
      '.hero-mode-item, .hero-cred-item, .clinical-item, .qual-row, .exp-cell, .area-row, .approach-row, .review-item, .loc-card, .faq-item, .contact-card, .blog-card, .spotlight-grid'
    );
    const selectableCards = Array.from(document.querySelectorAll(
      '.hero-mode-item, .clinical-item, .qual-row, .exp-cell, .area-row, .approach-row, .review-item, .loc-card'
    ));

    spotlightCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });

    selectableCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button, summary')) return;
        const selection = window.getSelection && window.getSelection();
        if (selection && selection.toString().trim().length > 0) return;

        const wasSelected = card.classList.contains('is-mouse-selected');
        selectableCards.forEach((other) => other.classList.remove('is-mouse-selected'));
        if (!wasSelected) {
          card.classList.add('is-mouse-selected');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.hero-mode-item, .clinical-item, .qual-row, .exp-cell, .area-row, .approach-row, .review-item, .loc-card')) {
        selectableCards.forEach((c) => c.classList.remove('is-mouse-selected'));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        selectableCards.forEach((c) => c.classList.remove('is-mouse-selected'));
      }
    });

    // Floating quick-copy pill when user highlights text with mouse
    const copyPill = document.createElement('button');
    copyPill.type = 'button';
    copyPill.className = 'agy-copy-pill';
    copyPill.setAttribute('aria-label', 'Copy selected text');
    const svgNs = 'http://www.w3.org/2000/svg';
    const copyIcon = document.createElementNS(svgNs, 'svg');
    copyIcon.setAttribute('width', '13');
    copyIcon.setAttribute('height', '13');
    copyIcon.setAttribute('viewBox', '0 0 24 24');
    copyIcon.setAttribute('fill', 'none');
    copyIcon.setAttribute('stroke', 'currentColor');
    copyIcon.setAttribute('stroke-width', '2.2');
    copyIcon.setAttribute('stroke-linecap', 'round');
    copyIcon.setAttribute('stroke-linejoin', 'round');
    copyIcon.setAttribute('aria-hidden', 'true');
    const copyRect = document.createElementNS(svgNs, 'rect');
    copyRect.setAttribute('x', '9');
    copyRect.setAttribute('y', '9');
    copyRect.setAttribute('width', '13');
    copyRect.setAttribute('height', '13');
    copyRect.setAttribute('rx', '2');
    const copyPath = document.createElementNS(svgNs, 'path');
    copyPath.setAttribute('d', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1');
    copyIcon.appendChild(copyRect);
    copyIcon.appendChild(copyPath);
    const copyLabel = document.createElement('span');
    copyLabel.textContent = 'Copy';
    copyPill.appendChild(copyIcon);
    copyPill.appendChild(copyLabel);
    document.body.appendChild(copyPill);

    let activeSelectedText = '';
    let copyResetTimer = null;

    function hideCopyPill() {
      copyPill.classList.remove('is-visible', 'is-copied');
      const label = copyPill.querySelector('span');
      if (label) label.textContent = 'Copy';
    }

    function positionCopyPillFromSelection() {
      const sel = window.getSelection && window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        hideCopyPill();
        return;
      }

      const anchorEl = sel.anchorNode && sel.anchorNode.nodeType === 1
        ? sel.anchorNode
        : sel.anchorNode && sel.anchorNode.parentElement;
      if (anchorEl && anchorEl.closest('input, textarea, .site-header')) {
        hideCopyPill();
        return;
      }

      const txt = sel.toString().trim();
      if (txt.length < 3 || txt.length > 600) {
        hideCopyPill();
        return;
      }

      const rect = sel.getRangeAt(0).getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        hideCopyPill();
        return;
      }

      activeSelectedText = txt;
      const centerX = Math.max(52, Math.min(window.innerWidth - 52, rect.left + rect.width / 2));
      const topY = rect.top > 118 ? rect.top - 40 : rect.bottom + 10;

      copyPill.style.left = centerX + 'px';
      copyPill.style.top = topY + 'px';
      copyPill.classList.remove('is-copied');
      const label = copyPill.querySelector('span');
      if (label) label.textContent = 'Copy';
      copyPill.classList.add('is-visible');
    }

    document.addEventListener('mouseup', () => {
      setTimeout(positionCopyPillFromSelection, 15);
    });

    document.addEventListener('selectionchange', () => {
      const sel = window.getSelection && window.getSelection();
      if (!sel || sel.isCollapsed || sel.toString().trim().length < 3) {
        hideCopyPill();
      }
    });

    window.addEventListener('scroll', hideCopyPill, { passive: true });

    copyPill.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });

    copyPill.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!activeSelectedText) return;

      function markCopied() {
        clearTimeout(copyResetTimer);
        copyPill.classList.add('is-copied');
        const label = copyPill.querySelector('span');
        if (label) label.textContent = 'Copied';
        copyResetTimer = setTimeout(() => {
          hideCopyPill();
        }, 1200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(activeSelectedText).then(markCopied).catch(() => {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = activeSelectedText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          markCopied();
        } finally {
          document.body.removeChild(ta);
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();
