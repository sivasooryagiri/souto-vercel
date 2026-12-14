/**
 * Template Name: eBusiness
 * Template URL: https://bootstrapmade.com/ebusiness-bootstrap-corporate-template/
 * Updated: Sep 04 2025 with structural improvements
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */

(function() {
  "use strict";

  /**
   * Main function to run when the DOM is ready
   */
  document.addEventListener('DOMContentLoaded', () => {

    /**
     * Preloader
     */
    const preloader = document.querySelector('#preloader');
    if (preloader) {
      window.addEventListener('load', () => {
        preloader.remove();
      });
    }

    /**
     * Apply .scrolled class to the body as the page is scrolled down
     */
    function toggleScrolled() {
      const selectBody = document.querySelector('body');
      const selectHeader = document.querySelector('#header');
      if (!selectHeader || (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top'))) {
        return;
      }
      window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
    }

    /**
     * Mobile nav toggle
     */
    const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
    if (mobileNavToggleBtn) {
      mobileNavToggleBtn.addEventListener('click', function(event) {
        event.preventDefault();
        document.querySelector('body').classList.toggle('mobile-nav-active');
        this.classList.toggle('bi-list');
        this.classList.toggle('bi-x');
      });
    }

    /**
     * Hide mobile nav on same-page/hash links
     */
    document.querySelectorAll('#navmenu a').forEach(navmenu => {
      navmenu.addEventListener('click', () => {
        if (document.querySelector('.mobile-nav-active')) {
          document.querySelector('body').classList.remove('mobile-nav-active');
          const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
          mobileNavToggle.classList.remove('bi-x');
          mobileNavToggle.classList.add('bi-list');
        }
      });
    });

    /**
     * Toggle mobile nav dropdowns
     */
    document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
      navmenu.addEventListener('click', function(e) {
        e.preventDefault();
        this.parentNode.classList.toggle('active');
        this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
        e.stopImmediatePropagation();
      });
    });

    /**
     * Scroll top button
     */
    const scrollTop = document.querySelector('.scroll-top');
    if (scrollTop) {
      const toggleScrollTop = function() {
        window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
      }
      window.addEventListener('load', toggleScrollTop);
      document.addEventListener('scroll', toggleScrollTop);
      scrollTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }

    /**
     * Navmenu Scrollspy
     */
    function navmenuScrollspy() {
      const navmenulinks = document.querySelectorAll('.navmenu a');
      navmenulinks.forEach(navmenulink => {
        if (!navmenulink.hash) return;
        let section = document.querySelector(navmenulink.hash);
        if (!section) return;
        let position = window.scrollY + 200;
        if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
          document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
          navmenulink.classList.add('active');
        } else {
          navmenulink.classList.remove('active');
        }
      })
    }

    /**
     * Correct scrolling position upon page load for URLs containing hash links.
     */
    function hashLinks() {
      if (window.location.hash) {
        let section = document.querySelector(window.location.hash);
        if (section) {
          setTimeout(() => {
            let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
            window.scrollTo({
              top: section.offsetTop - parseInt(scrollMarginTop),
              behavior: 'smooth'
            });
          }, 100);
        }
      }
    }
    
    // --- Custom Cursor Logic for Hero Section ---
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
      const cursorDot = document.querySelector('[data-cursor-dot]');
      const cursorOutline = document.querySelector('[data-cursor-outline]');
      const hoverables = document.querySelectorAll('[data-cursor-hover]');

      if (cursorDot && cursorOutline) {
        heroSection.addEventListener('mousemove', function(e) {
          const posX = e.clientX;
          const posY = e.clientY;
          cursorDot.style.left = `${posX}px`;
          cursorDot.style.top = `${posY}px`;
          cursorOutline.style.left = `${posX}px`;
          cursorOutline.style.top = `${posY}px`;
        });
        hoverables.forEach(link => {
          link.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
          link.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
        });
        heroSection.addEventListener('mouseleave', () => {
          cursorDot.style.opacity = '0';
          cursorOutline.style.opacity = '0';
        });
        heroSection.addEventListener('mouseenter', () => {
          cursorDot.style.opacity = '1';
          cursorOutline.style.opacity = '1';
        });
      }
    }


    /**
     * Functions to run on window load
     */
    window.addEventListener('load', () => {
      toggleScrolled();
      navmenuScrollspy();
      hashLinks();

      /**
       * Animation on scroll function and init
       */
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });

      /**
       * Initiate Pure Counter
       */
      new PureCounter();

      /**
       * Init swiper sliders
       */
      document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
        let config = JSON.parse(swiperElement.querySelector(".swiper-config").innerHTML.trim());
        new Swiper(swiperElement, config);
      });

      /**
       * Initiate glightbox
       */
      GLightbox({
        selector: '.glightbox'
      });

      /**
       * Init isotope layout and filters
       */
      document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
        let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
        let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
        let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
        let initIsotope;

        imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
          initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
            itemSelector: '.isotope-item',
            layoutMode: layout,
            filter: filter,
            sortBy: sort
          });

          isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
            filters.addEventListener('click', function() {
              isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
              this.classList.add('filter-active');
              initIsotope.arrange({
                filter: this.getAttribute('data-filter')
              });
              AOS.refresh();
            }, false);
          });
        });
      });
    });

    // Initial check for scroll-related functions
    toggleScrolled();
    navmenuScrollspy();
  });

})();

document.addEventListener("DOMContentLoaded", () => {
  const feedback = document.getElementById("application-feedback");
  if (feedback) {
    const message = new URLSearchParams(window.location.search).get("msg");
    if (message === "Application submitted successfully" || message === "Failed to submit application") {
      feedback.querySelector("[data-application-message]").textContent = message;
      feedback.hidden = false;
    }
  }

  const form = document.getElementById("consultation-form");
  if (!form) return;

  const loading = form.querySelector(".loading");
  const errorMessage = form.querySelector(".error-message");
  const sentMessage = form.querySelector(".sent-message");
  const submitButton = form.querySelector('[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    loading.style.display = "block";
    errorMessage.style.display = "none";
    sentMessage.style.display = "none";

    const tryAgain = "Your request could not be sent. Please try again.";
    try {
      const response = await fetch(form.action, { method: "POST", body: new FormData(form) });
      const result = await response.json();
      if (!response.ok || result.status !== "success") {
        errorMessage.textContent = result.message || tryAgain;
        errorMessage.style.display = "block";
        return;
      }

      sentMessage.textContent = "Your consultation request was received. We’ll be in touch within 24 hours.";
      sentMessage.style.display = "block";
      form.reset();
    } catch {
      errorMessage.textContent = tryAgain;
      errorMessage.style.display = "block";
    } finally {
      loading.style.display = "none";
      submitButton.disabled = false;
    }
  });
});
