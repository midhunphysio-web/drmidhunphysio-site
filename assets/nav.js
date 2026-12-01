/**
 * Dr. Midhun Physiotherapy — Unified Responsive Navigation System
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

    // Auto-close mobile nav on resize to desktop (>= 1024px)
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth >= 1024 && isMobileNavOpen) {
          closeMobileNav();
        }
      }, 100);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();
