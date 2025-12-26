(() => {
    "use strict";
    document.addEventListener("click", (e => {
        if (e.target.closest(".pricing__play")) {
            const item = e.target.closest(".pricing__item");
            const modal = item.querySelector(".video-modal");
            const video = modal.querySelector("video");
            modal.classList.add("active");
            video.currentTime = 0;
            video.play();
        }
        if (e.target.classList.contains("video-modal__overlay") || e.target.classList.contains("video-modal__close")) {
            const modal = e.target.closest(".video-modal");
            const video = modal.querySelector("video");
            video.pause();
            video.currentTime = 0;
            modal.classList.remove("active");
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const advertising = document.querySelector(".advertising");
        if (!advertising) return;
        const closeBtn = advertising.querySelector(".close");
        if (!closeBtn) return;
        closeBtn.addEventListener("click", (() => {
            advertising.style.display = "none";
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        document.querySelectorAll(".faq__question").forEach((question => {
            question.addEventListener("click", (() => {
                const item = question.closest(".faq__item");
                const answer = item.querySelector(".faq__answer");
                const isActive = !item.classList.contains("active");
                document.querySelectorAll(".faq__item.active").forEach((otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove("active");
                        otherItem.querySelector(".faq__answer").style.maxHeight = "0";
                    }
                }));
                item.classList.toggle("active", isActive);
                answer.style.maxHeight = isActive ? answer.scrollHeight + "px" : "0";
            }));
        }));
        document.querySelectorAll(".faq__item.active").forEach((item => {
            const answer = item.querySelector(".faq__answer");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }));
    }));
    const headerTop = document.querySelector(".header");
    const burgerTop = document.querySelector(".burger-menu__top");
    function handleScroll() {
        const isDesktop = window.innerWidth > 1200;
        const target = isDesktop ? headerTop : burgerTop;
        if (!target) return;
        if (window.scrollY > 200) target.classList.add("slidedown"); else target.classList.remove("slidedown");
    }
    function resetClasses() {
        headerTop?.classList.remove("slidedown");
        burgerTop?.classList.remove("slidedown");
    }
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", (() => {
        resetClasses();
        handleScroll();
    }));
    const openBtn = document.querySelector(".burger-menu .burger-btn");
    const closeBtn = document.querySelector(".dropdown-menu .burger-btn");
    const dropdownMenu = document.querySelector(".dropdown-menu");
    const overlay = document.querySelector(".menu-overlay");
    const menuLinks = dropdownMenu.querySelectorAll(".menu__list a");
    function openMenu() {
        dropdownMenu.classList.add("is-open");
        overlay.classList.add("is-active");
        document.body.classList.add("lock");
    }
    function closeMenu() {
        dropdownMenu.classList.remove("is-open");
        overlay.classList.remove("is-active");
        document.body.classList.remove("lock");
    }
    openBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
    menuLinks.forEach((link => {
        link.addEventListener("click", closeMenu);
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        function smoothScrollTo(targetSelector, duration = 800) {
            const target = targetSelector === "top" ? document.body : document.querySelector(targetSelector);
            if (!target) {
                console.warn("Target not found:", targetSelector);
                return;
            }
            const start = window.pageYOffset;
            const end = targetSelector === "top" ? 0 : target.getBoundingClientRect().top + start;
            const distance = end - start;
            let startTime = null;
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const run = easeInOutCubic(timeElapsed, start, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            function easeInOutCubic(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t * t + b;
                t -= 2;
                return c / 2 * (t * t * t + 2) + b;
            }
            requestAnimationFrame(animation);
        }
        document.querySelectorAll('nav a[href^="#"]').forEach((link => {
            link.addEventListener("click", (function(e) {
                const targetID = this.getAttribute("href");
                if (targetID && targetID.length > 1) {
                    e.preventDefault();
                    smoothScrollTo(targetID, 1e3);
                }
            }));
        }));
        const upBtn = document.querySelector(".up");
        if (upBtn) {
            window.addEventListener("scroll", (() => {
                if (window.scrollY > 400) upBtn.classList.add("show"); else upBtn.classList.remove("show");
            }));
            upBtn.addEventListener("click", (e => {
                e.preventDefault();
                smoothScrollTo("top", 1e3);
            }));
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const switchers = document.querySelectorAll(".languages");
        if (!switchers.length) return;
        switchers.forEach((switcher => {
            const button = switcher.querySelector(".languages__current");
            if (!button) return;
            button.addEventListener("click", (e => {
                e.stopPropagation();
                switcher.classList.toggle("active");
            }));
        }));
        document.addEventListener("click", (e => {
            switchers.forEach((switcher => {
                if (!switcher.contains(e.target)) switcher.classList.remove("active");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const sliderEl = document.querySelector(".works__slider");
        const paginationContainer = document.querySelector(".works__pagination");
        if (!sliderEl || !paginationContainer) return;
        const slides = sliderEl.querySelectorAll(".swiper-slide");
        const slidesCount = slides.length;
        const MAX_BULLETS = 5;
        const bulletsCount = Math.min(slidesCount, MAX_BULLETS);
        const swiper = new Swiper(sliderEl, {
            slidesPerView: "auto",
            spaceBetween: 27,
            speed: 400,
            loop: false,
            centeredSlides: true,
            centeredSlidesBounds: true,
            navigation: {
                nextEl: ".works__btn--next",
                prevEl: ".works__btn--prev"
            },
            breakpoints: {
                0: {
                    centeredSlides: true
                },
                669: {
                    centeredSlides: false
                }
            }
        });
        paginationContainer.innerHTML = "";
        for (let i = 0; i < bulletsCount; i++) {
            const bullet = document.createElement("span");
            bullet.className = "swiper-pagination-bullet";
            if (i === 0) bullet.classList.add("swiper-pagination-bullet-active");
            bullet.addEventListener("click", (() => {
                swiper.slideTo(i);
            }));
            paginationContainer.appendChild(bullet);
        }
        const bullets = paginationContainer.querySelectorAll(".swiper-pagination-bullet");
        function updatePagination() {
            const activeBulletIndex = swiper.activeIndex % bulletsCount;
            bullets.forEach(((bullet, index) => {
                bullet.classList.toggle("swiper-pagination-bullet-active", index === activeBulletIndex);
            }));
        }
        swiper.on("slideChange", updatePagination);
        function updateTouchMove() {
            swiper.allowTouchMove = window.innerWidth <= 668;
        }
        updateTouchMove();
        window.addEventListener("resize", updateTouchMove);
        document.querySelectorAll(".compare__handle").forEach((handle => {
            handle.addEventListener("mousedown", (() => {
                swiper.allowTouchMove = false;
            }));
            handle.addEventListener("touchstart", (() => {
                swiper.allowTouchMove = false;
            }), {
                passive: true
            });
            const restoreSwipe = () => {
                if (window.innerWidth <= 668) swiper.allowTouchMove = true;
            };
            handle.addEventListener("mouseup", restoreSwipe);
            handle.addEventListener("mouseleave", restoreSwipe);
            handle.addEventListener("touchend", restoreSwipe, {
                passive: true
            });
        }));
    }));
    document.querySelectorAll(".compare").forEach((compare => {
        const handle = compare.querySelector(".compare__handle");
        const afterImg = compare.querySelector(".compare__img--after");
        let isDragging = false;
        const updatePosition = clientX => {
            const rect = compare.getBoundingClientRect();
            let pos = clientX - rect.left;
            pos = Math.max(0, Math.min(pos, rect.width));
            const percent = pos / rect.width * 100;
            handle.style.left = `${percent}%`;
            afterImg.style.clipPath = `inset(0 0 0 ${percent}%)`;
        };
        handle.addEventListener("mousedown", (e => {
            isDragging = true;
            document.body.style.cursor = "ew-resize";
        }));
        window.addEventListener("mousemove", (e => {
            if (!isDragging) return;
            updatePosition(e.clientX);
        }));
        window.addEventListener("mouseup", (() => {
            isDragging = false;
            document.body.style.cursor = "";
        }));
        handle.addEventListener("touchstart", (() => isDragging = true));
        window.addEventListener("touchmove", (e => {
            if (!isDragging) return;
            updatePosition(e.touches[0].clientX);
        }));
        window.addEventListener("touchend", (() => isDragging = false));
    }));
    window["FLS"] = true;
})();