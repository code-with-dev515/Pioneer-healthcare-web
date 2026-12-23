document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("header");
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const menuOverlay = document.getElementById("menuOverlay");

    const searchBtn = document.getElementById("searchBtn");
    const searchPanel = document.getElementById("searchPanel");
    const searchClose = document.getElementById("searchClose");
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");
    const searchForm = document.getElementById("searchForm");

    const backToTop = document.getElementById("backToTop");
    const currentYear = document.getElementById("currentYear");

    const dropdownItems = document.querySelectorAll(
        ".has-mega, .has-dropdown"
    );

    const mobileScreen = window.matchMedia("(max-width: 1100px)");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function updateHeader() {

        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }

        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 400);
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    function closeDropdowns(exception = null) {

        dropdownItems.forEach(function (item) {

            if (item === exception) return;

            item.classList.remove("open");

            const button = item.querySelector(".dropdown-toggle");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }

        });

    }

    function openDropdown(item) {

        closeDropdowns(item);

        item.classList.add("open");

        const button = item.querySelector(".dropdown-toggle");

        if (button) {
            button.setAttribute("aria-expanded", "true");
        }

    }

    dropdownItems.forEach(function (item) {

        const button = item.querySelector(".dropdown-toggle");

        let hoverTimer;

        let openedByHover = false;

        item.addEventListener("pointerenter", function (event) {

            if (mobileScreen.matches || event.pointerType !== "mouse") {
                return;
            }

            clearTimeout(hoverTimer);

            openedByHover = true;

            openDropdown(item);

        });

        item.addEventListener("pointerleave", function (event) {

            if (mobileScreen.matches || event.pointerType !== "mouse") {
                return;
            }

            openedByHover = false;

            hoverTimer = setTimeout(function () {

                item.classList.remove("open");

                if (button) {
                    button.setAttribute("aria-expanded", "false");
                }

            }, 170);

        });

        if (button) {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                event.stopPropagation();

                clearTimeout(hoverTimer);

                if (item.classList.contains("open") && !openedByHover) {

                    item.classList.remove("open");

                    button.setAttribute("aria-expanded", "false");

                } else {

                    openDropdown(item);

                }

                openedByHover = false;

            });

        }

        item.addEventListener("focusout", function (event) {

            if (
                !mobileScreen.matches &&
                !item.contains(event.relatedTarget)
            ) {

                item.classList.remove("open");

                if (button) {
                    button.setAttribute("aria-expanded", "false");
                }

            }

        });

    });

    function openMobileMenu() {

        closeSearch(false);

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");

        if (menuClose) {
            menuClose.focus();
        }

    }

    function closeMobileMenu(restoreFocus = true) {

        const wasOpen = document.body.classList.contains("menu-open");

        document.body.classList.remove("menu-open");

        closeDropdowns();

        if (menuToggle) {

            menuToggle.setAttribute("aria-expanded", "false");

            if (restoreFocus && wasOpen) {
                menuToggle.focus();
            }

        }

    }

    if (menuToggle) {

        menuToggle.addEventListener("click", function () {

            if (document.body.classList.contains("menu-open")) {

                closeMobileMenu();

            } else {

                openMobileMenu();

            }

        });

    }

    if (menuClose) {

        menuClose.addEventListener("click", function () {
            closeMobileMenu();
        });

    }

    if (menuOverlay) {

        menuOverlay.addEventListener("click", function () {
            closeMobileMenu();
        });

    }

    if (navbar) {

        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMobileMenu(false);

            });

        });

    }

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".nav-item")) {
            closeDropdowns();
        }

    });

    function openSearch() {

        closeMobileMenu(false);

        document.body.classList.add("search-open");

        searchPanel.setAttribute("aria-hidden", "false");

        setTimeout(function () {

            if (document.body.classList.contains("search-open")) {
                searchInput.focus();
            }

        }, 250);

    }

    function closeSearch(restoreFocus = true) {

        const wasOpen = document.body.classList.contains("search-open");

        document.body.classList.remove("search-open");

        if (searchPanel) {
            searchPanel.setAttribute("aria-hidden", "true");
        }

        if (searchInput) {
            searchInput.value = "";
        }

        if (searchResults) {
            searchResults.replaceChildren();
        }

        if (wasOpen && restoreFocus && searchBtn) {
            searchBtn.focus();
        }

    }

    if (searchBtn && searchPanel) {

        searchBtn.addEventListener("click", openSearch);

    }

    if (searchClose) {

        searchClose.addEventListener("click", function () {
            closeSearch();
        });

    }

    if (searchPanel) {

        searchPanel.addEventListener("click", function (event) {

            if (event.target === searchPanel) {
                closeSearch();
            }

        });

    }

    const searchProducts = [

        {
            name: "CT Scan Machines",
            url: "products.html#ct-scan"
        },

        {
            name: "MRI Machines",
            url: "products.html#mri"
        },

        {
            name: "Digital X-Ray",
            url: "products.html#digital-xray"
        },

        {
            name: "Cath Lab Systems",
            url: "products.html#cath-lab"
        },

        {
            name: "Mammography Machines",
            url: "products.html#mammography"
        },

        {
            name: "PET CT Machines",
            url: "products.html#pet-ct"
        },

        {
            name: "C-Arm Machines",
            url: "products.html#c-arm"
        },

        {
            name: "Gamma Cameras",
            url: "products.html#gamma-camera"
        },

        {
            name: "CT Scan Tubes",
            url: "products.html#ct-tubes"
        },

        {
            name: "Medical Spare Parts",
            url: "services.html#spare-parts"
        },

        {
            name: "Siemens Healthineers",
            url: "products.html#siemens"
        },

        {
            name: "GE HealthCare",
            url: "products.html#ge"
        },

        {
            name: "Philips Healthcare",
            url: "products.html#philips"
        },

        {
            name: "Allengers",
            url: "products.html#allengers"
        }

    ];

    if (searchInput && searchResults) {

        searchInput.addEventListener("input", function () {

            const value = searchInput.value
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]/g, "");

            searchResults.replaceChildren();

            if (!value) return;

            const matches = searchProducts.filter(function (product) {

                return product.name
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, "")
                    .includes(value);

            });

            matches.forEach(function (product) {

                const link = document.createElement("a");

                link.href = product.url;

                link.textContent = product.name;

                searchResults.appendChild(link);

            });

            if (matches.length === 0) {

                const link = document.createElement("a");

                link.href =
                    "products.html?search=" +
                    encodeURIComponent(searchInput.value.trim());

                link.textContent = "Search all equipment";

                searchResults.appendChild(link);

            }

        });

    }

    if (searchForm && searchInput) {

        searchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const searchValue = searchInput.value.trim();

            if (!searchValue) return;

            window.location.href =
                "products.html?search=" +
                encodeURIComponent(searchValue);

        });

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeDropdowns();

            closeMobileMenu();

            closeSearch();

        }

        if (event.key !== "Tab") return;

        let activePanel = null;

        if (document.body.classList.contains("search-open")) {

            activePanel = searchPanel;

        } else if (document.body.classList.contains("menu-open")) {

            activePanel = navbar;

        }

        if (!activePanel) return;

        const focusable = Array.from(

            activePanel.querySelectorAll("a, button, input")

        ).filter(function (element) {

            return element.offsetWidth > 0 && !element.disabled;

        });

        if (!focusable.length) return;

        const first = focusable[0];

        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {

            event.preventDefault();

            last.focus();

        } else if (!event.shiftKey && document.activeElement === last) {

            event.preventDefault();

            first.focus();

        }

    });

    mobileScreen.addEventListener("change", function () {

        closeMobileMenu(false);

        closeDropdowns();

    });

    const aboutPage = document.querySelector(".pioneer-about-page");

    const revealElements = document.querySelectorAll(".ap-reveal");

    const processSection = document.querySelector(".ap-process");

    const purposeCards = document.querySelectorAll(".ap-purpose-card");

    if (
        aboutPage &&
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        aboutPage.classList.add("ap-js");

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("ap-visible");

                        if (entry.target.classList.contains("ap-process")) {
                            entry.target.classList.add("is-active");
                        }

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.08,
                rootMargin: "0px 0px -25px 0px"
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

        if (processSection) {
            revealObserver.observe(processSection);
        }

    } else if (processSection) {

        processSection.classList.add("is-active");

    }

    purposeCards.forEach(function (card, index) {

        card.style.setProperty("--delay", `${index * 130}ms`);

        card.addEventListener("pointermove", function (event) {

            if (
                event.pointerType !== "mouse" ||
                reducedMotion.matches ||
                mobileScreen.matches
            ) {
                return;
            }

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;

            const y = (event.clientY - rect.top) / rect.height;

            const rotateX = (0.5 - y) * 10;

            const rotateY = (x - 0.5) * 12;

            card.style.setProperty("--rx", `${rotateX}deg`);

            card.style.setProperty("--ry", `${rotateY}deg`);

        });

        card.addEventListener("pointerleave", function () {

            card.style.setProperty("--rx", "0deg");

            card.style.setProperty("--ry", "0deg");

        });

    });

    const equipmentSlider = document.querySelector(
        ".ap-equipment-slider"
    );

    if (equipmentSlider && typeof Swiper !== "undefined") {

        const swiper = new Swiper(equipmentSlider, {

            slidesPerView: 1,

            spaceBetween: 20,

            speed: reducedMotion.matches ? 0 : 850,

            rewind: true,

            grabCursor: true,

            allowTouchMove: true,

            watchOverflow: true,

            autoplay: reducedMotion.matches ? false : {

                delay: 3500,

                disableOnInteraction: false,

                pauseOnMouseEnter: true

            },

            navigation: {

                nextEl: ".ap-slider-next",

                prevEl: ".ap-slider-prev"

            },

            pagination: {

                el: ".ap-equipment-pagination",

                clickable: true

            },

            keyboard: {

                enabled: true,

                onlyInViewport: true

            },

            breakpoints: {

                0: {

                    slidesPerView: 1,

                    spaceBetween: 18

                },

                576: {

                    slidesPerView: 2,

                    spaceBetween: 20

                },

                992: {

                    slidesPerView: 3,

                    spaceBetween: 25

                },

                1350: {

                    slidesPerView: 4,

                    spaceBetween: 25

                }

            }

        });

        const controls = document.querySelector(".ap-slider-controls");

        if (controls && !reducedMotion.matches) {

            const pauseButton = document.createElement("button");

            pauseButton.type = "button";

            pauseButton.setAttribute("aria-label", "Pause slider");

            pauseButton.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

            controls.appendChild(pauseButton);

            pauseButton.addEventListener("click", function () {

                if (swiper.autoplay.running) {

                    swiper.autoplay.stop();

                    pauseButton.innerHTML =
                        '<i class="fa-solid fa-play"></i>';

                    pauseButton.setAttribute(
                        "aria-label",
                        "Play slider"
                    );

                } else {

                    swiper.autoplay.start();

                    pauseButton.innerHTML =
                        '<i class="fa-solid fa-pause"></i>';

                    pauseButton.setAttribute(
                        "aria-label",
                        "Pause slider"
                    );

                }

            });

        }

    }

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches ? "instant" : "smooth"

            });

        });

    }

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

});