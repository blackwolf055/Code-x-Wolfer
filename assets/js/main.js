/**
* SnapCore Custom JS
* Author: Saad
*/

(function () {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.sc-header-toggle');
  const headerElement = document.querySelector('#sc-header');

  if (headerToggleBtn && headerElement) {
    function headerToggle() {
      headerElement.classList.toggle('sc-header-show');
      headerToggleBtn.classList.toggle('bi-list');
      headerToggleBtn.classList.toggle('bi-x');
    }
    headerToggleBtn.addEventListener('click', headerToggle);

    /**
     * Hide mobile nav on same-page/hash links
     */
    document.querySelectorAll('.sc-nav a').forEach(navLink => {
      navLink.addEventListener('click', () => {
        if (headerElement.classList.contains('sc-header-show')) {
          headerToggle();
        }
      });
    });
  }

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.sc-nav .sc-toggle-dropdown').forEach(navItem => {
    navItem.addEventListener('click', function (e) {
      e.preventDefault();
      const parent = this.parentNode;
      parent.classList.toggle('active');
      if (parent.nextElementSibling) {
        parent.nextElementSibling.classList.toggle('sc-dropdown-active');
      }
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#sc-preloader');
  if (preloader) {
    window.addEventListener('load', () => preloader.remove());
  }

  /**
   * Scroll top button
   */
  let scrollTopBtn = document.querySelector('.sc-scroll-top');

  function toggleScrollTop() {
    if (scrollTopBtn) {
      window.scrollY > 100 ? scrollTopBtn.classList.add('active') : scrollTopBtn.classList.remove('active');
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('load', toggleScrollTop);
    document.addEventListener('scroll', toggleScrollTop);
  }

  /**
   * Animation on scroll function
   */
  function scAosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });
    }
  }
  window.addEventListener('load', scAosInit);

  /**
   * Typed.js Integration
   */
  const typedElement = document.querySelector('.sc-typed');
  if (typedElement && typeof Typed !== 'undefined') {
    let items = typedElement.getAttribute('data-typed-items');
    if (items) {
      new Typed('.sc-typed', {
        strings: items.split(','),
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      });
    }
  }

  /**
   * Pure Counter Integration
   */
  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

  /**
   * Progress Bar Animation
   */
  document.querySelectorAll('.sc-skills-animation').forEach((item) => {
    if (typeof Waypoint !== 'undefined') {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function () {
          item.querySelectorAll('.progress .progress-bar').forEach(el => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
        }
      });
    }
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".swiper").forEach(function (swiper) {
      let config = JSON.parse(
        swiper.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiper.classList.contains("swp-details-slider") || swiper.classList.contains("sc-testimonials-slider")) {
        config.modules = [Navigation, Pagination];
      }

      new Swiper(swiper, config);
    });
  }
  window.addEventListener("load", initSwiper);

  /**
   * GLightbox Integration
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({ selector: '.sc-glightbox' });
  }

  /**
   * Isotope Layout & Filters
   */
  document.querySelectorAll('.sc-isotope-layout').forEach(function (isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') || 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') || '*';
    let sort = isotopeItem.getAttribute('data-sort') || 'original-order';
    let container = isotopeItem.querySelector('.sc-isotope-container');

    if (container && typeof Isotope !== 'undefined' && typeof imagesLoaded !== 'undefined') {
      let iso = new Isotope(container, {
        itemSelector: '.sc-portfolio-wrap',
        layoutMode: layout,
        filter: filter,
        sortBy: sort,
        transitionDuration: '0.5s'
      });

      imagesLoaded(container, function () {
        iso.layout();
      });

      isotopeItem.querySelectorAll('.sc-portfolio-filters li').forEach(function (filterBtn) {
        filterBtn.addEventListener('click', function () {
          isotopeItem.querySelector('.sc-portfolio-filters .filter-active').classList.remove('filter-active');
          this.classList.add('filter-active');
          iso.arrange({
            filter: this.getAttribute('data-filter'),
            transitionDuration: '0.6s'
          });
          iso.on('arrangeComplete', function () {
            scAosInit();
          });
        });
      });
    }
  });

  window.addEventListener("load", initSwiper);

  /**
   * Contact Form WhatsApp Redirect
   */
  const contactForm = document.querySelector('.sc-contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = contactForm.querySelector('input[name="name"]').value;
      const email = contactForm.querySelector('input[name="email"]').value;
      const subject = contactForm.querySelector('input[name="subject"]').value;
      const message = contactForm.querySelector('textarea[name="message"]').value;

      const whatsappNumber = "923123456789"; // Replace with your actual number
      const text = `*New Portfolio Inquiry*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Subject:* ${subject}%0A*Message:* ${message}`;

      const url = `https://wa.me/${whatsappNumber}?text=${text}`;
      window.open(url, '_blank');

      contactForm.reset();
      alert("Message sending... Redirecting to WhatsApp.");
    });
  }

  /**
   * Scrollspy & Smooth Scroll
   */
  const navLinks = document.querySelectorAll('.sc-nav a');

  function scScrollspy() {
    navLinks.forEach(link => {
      if (!link.hash || link.getAttribute('target') === '_blank') return;
      let section = document.querySelector(link.hash);
      if (!section) return;
      let pos = window.scrollY + 200;
      if (pos >= section.offsetTop && pos <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.sc-nav a.active').forEach(a => a.classList.remove('active'));
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', scScrollspy);
  document.addEventListener('scroll', scScrollspy);

  /**
   * Smooth scroll on link click
   */
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      if (this.hash && document.querySelector(this.hash)) {
        e.preventDefault();

        // Hide mobile nav if open
        if (headerElement.classList.contains('sc-header-show')) {
          headerElement.classList.remove('sc-header-show');
          headerToggleBtn.classList.add('bi-list');
          headerToggleBtn.classList.remove('bi-x');
        }

        let section = document.querySelector(this.hash);
        window.scrollTo({
          top: section.offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // Handle hash on page load
  window.addEventListener('load', function () {
    if (window.location.hash) {
      let section = document.querySelector(window.location.hash);
      if (section) {
        setTimeout(() => {
          window.scrollTo({
            top: section.offsetTop,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

})();