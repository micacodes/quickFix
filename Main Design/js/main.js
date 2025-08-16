/*
 * =============================================
 * QuickFix - Refactored Main JavaScript
 * Version: 2.0 (Bootstrap 5 & Vanilla JS)
 * Author: Your Name (Refactored by AI Assistant)
 * =============================================
 *
 * This script replaces all jQuery and jQuery-plugin functionality
 * with modern, dependency-free JavaScript and lightweight libraries.
 *
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /**
     * ------------------------------------------------------------------------
     * Helper Functions
     * ------------------------------------------------------------------------
     */
    const select = (el, all = false) => {
        el = el.trim();
        if (all) {
            return [...document.querySelectorAll(el)];
        } else {
            return document.querySelector(el);
        }
    };

    /**
     * ------------------------------------------------------------------------
     * Preloader
     * REPLACES: fakeLoader.min.js
     * ------------------------------------------------------------------------
     */
    const preloader = select('.preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.transition = 'opacity 0.5s ease';
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        });
    }

    /**
     * ------------------------------------------------------------------------
     * Sticky Header & Body Scrolling Class
     * REPLACES: jquery.sticky.min.js
     * ------------------------------------------------------------------------
     */
    const body = document.body;
    const updateScrollClass = () => {
        if (window.scrollY > 100) {
            body.classList.add('is-scrolling');
        } else {
            body.classList.remove('is-scrolling');
        }
    };
    window.addEventListener('scroll', updateScrollClass);
    updateScrollClass(); // Run on page load

    /**
     * ------------------------------------------------------------------------
     * Back to Top Button
     * ------------------------------------------------------------------------
     */
    const backToTopButton = select('.back-to-top-btn');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                body.classList.add('is-scrolling'); // Also used to show the button
            } else {
                body.classList.remove('is-scrolling');
            }
        });
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /**
     * ------------------------------------------------------------------------
     * Sliders / Carousels
     * REPLACES: owl.carousel.min.js
     * USES: Swiper.js (https://swiperjs.com/)
     * ------------------------------------------------------------------------
     */
    // TODO: Add a class like 'swiper-carousel' to your slider elements in HTML
    // Example for the Experts slider:
    const expertsSlider = new Swiper('.expert--members.swiper-carousel', {
        loop: true,
        speed: 600,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            type: 'bullets',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            551: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 }
        }
    });

    /**
     * ------------------------------------------------------------------------
     * Lightbox for Gallery
     * REPLACES: jquery.magnific-popup.min.js
     * USES: GLightbox (https://biati-digital.github.io/glightbox/)
     * ------------------------------------------------------------------------
     */
    const lightbox = GLightbox({
        selector: '[data-gallery="glightbox"]' // Add this data-attribute to your gallery links
    });


    /**
     * ------------------------------------------------------------------------
     * Isotope Gallery Filter
     * REPLACES: isotope functionality
     * USES: Isotope (Vanilla JS version)
     * ------------------------------------------------------------------------
     */
    const galleryContainer = select('.gallery--items');
    if (galleryContainer) {
        let iso = new Isotope(galleryContainer, {
            itemSelector: '.gallery--item',
            layoutMode: 'fitRows'
        });

        const filterLinks = select('.gallery--filter-nav li', true);
        filterLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                let filterValue = link.getAttribute('data-filter');
                iso.arrange({ filter: filterValue });

                filterLinks.forEach(el => el.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }
    
    /**
     * ------------------------------------------------------------------------
     * Number Counter Animation
     * REPLACES: jquery.counterup.min.js
     * USES: CountUp.js (https://inorganik.github.io/countUp.js/)
     * ------------------------------------------------------------------------
     */
    const counterElements = select('[data-counter-up]', true);
    counterElements.forEach(el => {
        // We use Intersection Observer to trigger the animation only when visible
        new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const endVal = parseFloat(el.textContent);
                    const countUp = new CountUp(el, endVal, { duration: 2 });
                    if (!countUp.error) {
                        countUp.start();
                    } else {
                        console.error(countUp.error);
                    }
                    observer.unobserve(el); // Animate only once
                }
            });
        }).observe(el);
    });

    /**
     * ------------------------------------------------------------------------
     * AJAX Form Submission
     * REPLACES: jquery.form.min.js & jquery.validate.min.js
     * ------------------------------------------------------------------------
     */
    const ajaxForms = select('[data-form="ajax"] form', true);
    ajaxForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const statusDiv = this.querySelector('.status');
            const formData = new FormData(this);
            const action = this.getAttribute('action');

            statusDiv.innerHTML = '<div class="alert alert-info">Sending...</div>';
            statusDiv.style.display = 'block';

            fetch(action, {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                statusDiv.innerHTML = data; // Your sendmail.php should return HTML with an alert class
                this.reset();
                setTimeout(() => {
                    statusDiv.style.display = 'none';
                    statusDiv.innerHTML = '';
                }, 5000);
            })
            .catch(error => {
                statusDiv.innerHTML = '<div class="alert alert-danger">An error occurred. Please try again.</div>';
                console.error('Error:', error);
            });
        });
    });

    /**
     * ------------------------------------------------------------------------
     * Bootstrap 5 Initializers
     * ------------------------------------------------------------------------
     */
    // Initialize Tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

});
    /**
     * ------------------------------------------------------------------------
     * Experts Slider (with Custom Navigation)
     * ------------------------------------------------------------------------
     */
    const expertsSlider = new Swiper('.experts-slider', {
        loop: true,
        speed: 600,
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.experts-nav-next',
            prevEl: '.experts-nav-prev',
        },
        breakpoints: {
            576: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 }
        }
    });

    /**
     * ------------------------------------------------------------------------
     * GLightbox Initializer
     * ------------------------------------------------------------------------
     */
    const lightbox = GLightbox({
        selector: '.glightbox'
    });

        /**
     * ------------------------------------------------------------------------
     * Isotope Gallery Filter (for Pricing Page)
     * ------------------------------------------------------------------------
     */
    const galleryContainer = document.querySelector('.gallery-items');
    if (galleryContainer) {
        let iso = new Isotope(galleryContainer, {
            itemSelector: '.gallery-item',
            layoutMode: 'fitRows'
        });

        const filterLinks = document.querySelectorAll('.gallery-filter-nav .nav-link');
        filterLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                let filterValue = link.getAttribute('data-filter');
                iso.arrange({ filter: filterValue });

                filterLinks.forEach(el => el.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

        /**
     * ------------------------------------------------------------------------
     * Testimonial Slider (for Services Page)
     * ------------------------------------------------------------------------
     */
    const testimonialSlider = new Swiper('.testimonial-slider', {
        speed: 600,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        slidesPerView: 1,
        pagination: {
            el: '.swiper-pagination',
            type: 'bullets',
            clickable: true
        }
    });

    /**
 * ------------------------------------------------------------------------
 * Google Map Initialization (for Contact Page)
 * ------------------------------------------------------------------------
 */
function initMap() {
    const mapElement = document.getElementById('map');
    if (mapElement) {
        const mapOptions = {
            center: { lat: 23.790546, lng: 90.375583 },
            zoom: 16,
            scrollwheel: false,
            // Add custom map styles here if desired
        };

        const map = new google.maps.Map(mapElement, mapOptions);

        new google.maps.Marker({
            position: { lat: 23.790546, lng: 90.375583 },
            map: map,
            title: 'QuickFix Location'
        });
    }
}
// Expose the initMap function to the global window object so the API can call it
window.initMap = initMap;

    /**
     * ------------------------------------------------------------------------
     * Product Gallery Thumbnails (Shop Details Page)
     * ------------------------------------------------------------------------
     */
    const productThumbs = document.querySelectorAll('.product-thumb');
    const mainProductImg = document.getElementById('mainProductImg');

    if (productThumbs.length && mainProductImg) {
        productThumbs.forEach(thumb => {
            thumb.addEventListener('click', function(e) {
                e.preventDefault();
                // Update main image src
                mainProductImg.src = this.getAttribute('href');

                // Update active class
                document.querySelector('.product-thumb.active').classList.remove('active');
                this.classList.add('active');
            });
        });
    }

    /**
     * ------------------------------------------------------------------------
     * Product Review Rating Stars (Shop Details Page)
     * ------------------------------------------------------------------------
     */
    const ratingStars = document.querySelectorAll('.product-rating-form i');
    ratingStars.forEach((star, index) => {
        star.addEventListener('click', () => {
            // Reset all stars
            ratingStars.forEach(s => s.classList.remove('selected', 'bi-star-fill'));
            ratingStars.forEach(s => s.classList.add('bi-star'));

            // Highlight stars up to the clicked one
            for (let i = 0; i <= index; i++) {
                ratingStars[i].classList.add('selected', 'bi-star-fill');
                ratingStars[i].classList.remove('bi-star');
            }
        });
    });