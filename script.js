document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("header");

    if (!header) return;

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const closeMenu = document.getElementById("closeMenu");
    const menuOverlay = document.getElementById("menuOverlay");
    const headerProgress = document.getElementById("headerProgress");

    const dropdowns = document.querySelectorAll(
        ".mega-dropdown, .service-dropdown"
    );

    const navLinks = document.querySelectorAll(".nav-link");

    const searchBtn = document.getElementById("searchBtn");
    const searchPanel = document.getElementById("searchPanel");
    const searchClose = document.getElementById("searchClose");
    const searchInput = document.getElementById("searchInput");
    const searchForm = document.getElementById("searchForm");
    const searchResults = document.getElementById("searchResults");

    const popularSearches = document.querySelector(
        ".popular-searches"
    );

    const mobileScreen = window.matchMedia(
        "(max-width: 1100px)"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let activeDropdown = null;
    let searchCloseTimer;
    let searchTimer;
    let selectedResult = -1;
    let scrollTicking = false;
    let searchOpen = false;

    function isMobile() {

        return mobileScreen.matches;

    }

    function updateHeader() {

        const scrollPosition = window.scrollY;

        header.classList.toggle(
            "scrolled",
            scrollPosition > 45
        );

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = totalHeight > 0
            ? (scrollPosition / totalHeight) * 100
            : 0;

        headerProgress.style.width =
            Math.min(100, Math.max(0, percentage)) + "%";

        scrollTicking = false;

    }

    window.addEventListener("scroll", function () {

        if (!scrollTicking) {

            window.requestAnimationFrame(updateHeader);

            scrollTicking = true;

        }

    }, { passive: true });

    function setActivePage() {

        const currentPage =
            window.location.pathname.split("/").pop() ||
            "index.html";

        navLinks.forEach(function (link) {

            const linkPage =
                link.getAttribute("href").split("#")[0];

            const active = currentPage === linkPage;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute("aria-current", "page");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    function getDropdownMenu(dropdown) {

        return dropdown.querySelector(
            ".mega-menu, .dropdown-menu"
        );

    }

    function closeDropdown(dropdown) {

        const button = dropdown.querySelector(
            ".dropdown-toggle"
        );

        const menu = getDropdownMenu(dropdown);

        dropdown.classList.remove("open");

        button.setAttribute("aria-expanded", "false");

        menu.setAttribute("aria-hidden", "true");

        menu.inert = true;

        if (isMobile()) {

            menu.style.maxHeight = "0px";

        } else {

            menu.style.removeProperty("max-height");

        }

        if (activeDropdown === dropdown) {

            activeDropdown = null;

        }

    }

    function closeAllDropdowns() {

        dropdowns.forEach(function (dropdown) {

            closeDropdown(dropdown);

        });

    }

    function openDropdown(dropdown) {

        dropdowns.forEach(function (item) {

            if (item !== dropdown) {

                closeDropdown(item);

            }

        });

        const button = dropdown.querySelector(
            ".dropdown-toggle"
        );

        const menu = getDropdownMenu(dropdown);

        dropdown.classList.add("open");

        button.setAttribute("aria-expanded", "true");

        menu.setAttribute("aria-hidden", "false");

        menu.inert = false;

        if (isMobile()) {

            menu.style.maxHeight =
                menu.scrollHeight + 10 + "px";

        } else {

            menu.style.removeProperty("max-height");

        }

        activeDropdown = dropdown;

    }

    function toggleDropdown(dropdown) {

        if (dropdown.classList.contains("open")) {

            closeDropdown(dropdown);

        } else {

            openDropdown(dropdown);

        }

    }

    dropdowns.forEach(function (dropdown) {

        const button = dropdown.querySelector(
            ".dropdown-toggle"
        );

        const menu = getDropdownMenu(dropdown);

        let closeTimer;

        dropdown.addEventListener(
            "pointerenter",
            function (event) {

                if (
                    isMobile() ||
                    event.pointerType === "touch" ||
                    searchOpen
                ) return;

                clearTimeout(closeTimer);

                openDropdown(dropdown);

            }
        );

        dropdown.addEventListener(
            "pointerleave",
            function (event) {

                if (
                    isMobile() ||
                    event.pointerType === "touch"
                ) return;

                clearTimeout(closeTimer);

                closeTimer = setTimeout(function () {

                    if (
                        !menu.contains(document.activeElement)
                    ) {

                        closeDropdown(dropdown);

                    }

                }, 180);

            }
        );

        button.addEventListener("click", function (event) {

            event.stopPropagation();

            clearTimeout(closeTimer);

            toggleDropdown(dropdown);

        });

        button.addEventListener("keydown", function (event) {

            if (
                event.key !== "ArrowDown" &&
                event.key !== "ArrowUp"
            ) return;

            event.preventDefault();

            openDropdown(dropdown);

            const links = menu.querySelectorAll("a");

            if (!links.length) return;

            if (event.key === "ArrowDown") {

                links[0].focus();

            } else {

                links[links.length - 1].focus();

            }

        });

        menu.addEventListener("keydown", function (event) {

            const links = Array.from(
                menu.querySelectorAll("a")
            );

            const index = links.indexOf(
                document.activeElement
            );

            if (index === -1) return;

            if (event.key === "ArrowDown") {

                event.preventDefault();

                links[(index + 1) % links.length].focus();

            }

            if (event.key === "ArrowUp") {

                event.preventDefault();

                links[
                    (index - 1 + links.length) % links.length
                ].focus();

            }

        });

        dropdown.addEventListener("focusout", function () {

            setTimeout(function () {

                if (
                    !isMobile() &&
                    !dropdown.contains(document.activeElement) &&
                    !dropdown.matches(":hover")
                ) {

                    closeDropdown(dropdown);

                }

            }, 0);

        });

    });

    function openMobileMenu() {

        if (!isMobile()) return;

        closeAllDropdowns();

        navbar.inert = false;

        navbar.classList.add("active");

        menuToggle.classList.add("active");

        menuOverlay.classList.add("active");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");

        navbar.setAttribute("aria-hidden", "false");

        requestAnimationFrame(function () {

            if (navbar.classList.contains("active")) {

                closeMenu.focus();

            }

        });

    }

    function closeMobileMenu(restoreFocus = true) {

        const wasOpen = navbar.classList.contains("active");

        navbar.classList.remove("active");

        menuToggle.classList.remove("active");

        menuOverlay.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

        closeAllDropdowns();

        if (wasOpen && restoreFocus && isMobile()) {

            menuToggle.focus();

        }

        if (isMobile()) {

            navbar.setAttribute("aria-hidden", "true");

            navbar.inert = true;

        } else {

            navbar.removeAttribute("aria-hidden");

            navbar.inert = false;

        }

    }

    menuToggle.addEventListener("click", function () {

        if (navbar.classList.contains("active")) {

            closeMobileMenu();

        } else {

            openMobileMenu();

        }

    });

    closeMenu.addEventListener("click", function () {

        closeMobileMenu();

    });

    menuOverlay.addEventListener("click", function () {

        closeMobileMenu();

    });

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            if (isMobile()) {

                closeMobileMenu(false);

            } else {

                closeAllDropdowns();

            }

        });

    });

    document.addEventListener("click", function (event) {

        if (
            !event.target.closest(".mega-dropdown") &&
            !event.target.closest(".service-dropdown")
        ) {

            closeAllDropdowns();

        }

    });

    let touchStartX = 0;
    let touchStartY = 0;

    navbar.addEventListener("touchstart", function (event) {

        touchStartX = event.touches[0].clientX;

        touchStartY = event.touches[0].clientY;

    }, { passive: true });

    navbar.addEventListener("touchend", function (event) {

        if (!isMobile()) return;

        const differenceX =
            event.changedTouches[0].clientX - touchStartX;

        const differenceY =
            event.changedTouches[0].clientY - touchStartY;

        if (
            differenceX > 85 &&
            Math.abs(differenceY) < 60
        ) {

            closeMobileMenu();

        }

    }, { passive: true });

    const searchData = [

        {
            name: "CT Scan Machines",
            category: "Diagnostic Imaging",
            keywords: "ct scanner computed tomography slice",
            link: "products.html#ct-scan",
            icon: "fa-circle-dot"
        },

        {
            name: "MRI Machines",
            category: "Diagnostic Imaging",
            keywords: "magnetic resonance imaging 1.5t 3t tesla",
            link: "products.html#mri",
            icon: "fa-magnet"
        },

        {
            name: "Digital X-Ray",
            category: "Diagnostic Imaging",
            keywords: "xray radiography portable dr",
            link: "products.html#digital-xray",
            icon: "fa-x-ray"
        },

        {
            name: "Mammography",
            category: "Diagnostic Imaging",
            keywords: "breast imaging mammogram",
            link: "products.html#mammography",
            icon: "fa-ribbon"
        },

        {
            name: "Cath Lab Machines",
            category: "Cardiac Imaging",
            keywords: "cardiology cathlab angiography",
            link: "products.html#cath-lab",
            icon: "fa-heart-pulse"
        },

        {
            name: "PET CT Machines",
            category: "Nuclear Medicine",
            keywords: "petct pet scanner",
            link: "products.html#pet-ct",
            icon: "fa-atom"
        },

        {
            name: "C-Arm Machines",
            category: "Surgical Imaging",
            keywords: "carm c arm surgical",
            link: "products.html#c-arm",
            icon: "fa-microscope"
        },

        {
            name: "Gamma Cameras",
            category: "Nuclear Medicine",
            keywords: "gamma spect camera",
            link: "products.html#gamma-camera",
            icon: "fa-radiation"
        },

        {
            name: "CT Scan Tubes",
            category: "Medical Components",
            keywords: "tube siemens dura xray",
            link: "products.html#ct-tubes",
            icon: "fa-microchip"
        },

        {
            name: "Medical Spare Parts",
            category: "Parts & Accessories",
            keywords: "components accessories spare",
            link: "products.html#spare-parts",
            icon: "fa-gears"
        },

        {
            name: "Hospital Equipment",
            category: "Healthcare Equipment",
            keywords: "hospital ventilator ot table monitor",
            link: "products.html#hospital-equipment",
            icon: "fa-hospital"
        },

        {
            name: "Refurbished Equipment",
            category: "Medical Equipment",
            keywords: "second hand pre owned used refurbished",
            link: "products.html#refurbished",
            icon: "fa-arrows-rotate"
        },

        {
            name: "Siemens Healthineers",
            category: "Equipment Brand",
            keywords: "siemens magnetom vida avanto somatom",
            link: "products.html#siemens",
            icon: "fa-layer-group"
        },

        {
            name: "GE HealthCare",
            category: "Equipment Brand",
            keywords: "ge signa revolution discovery",
            link: "products.html#ge",
            icon: "fa-layer-group"
        },

        {
            name: "Philips",
            category: "Equipment Brand",
            keywords: "philips ingenia brilliance",
            link: "products.html#philips",
            icon: "fa-layer-group"
        },

        {
            name: "Canon Medical",
            category: "Equipment Brand",
            keywords: "canon medical",
            link: "products.html#canon",
            icon: "fa-layer-group"
        },

        {
            name: "Allengers",
            category: "Equipment Brand",
            keywords: "allengers xray mobile",
            link: "products.html#allengers",
            icon: "fa-layer-group"
        },

        {
            name: "Site Planning & Construction",
            category: "Services",
            keywords: "room site planning construction",
            link: "services.html#site-planning",
            icon: "fa-compass-drafting"
        },

        {
            name: "Equipment Installation",
            category: "Services",
            keywords: "installation machine setup",
            link: "services.html#installation",
            icon: "fa-screwdriver-wrench"
        },

        {
            name: "Relocation & Reinstallation",
            category: "Services",
            keywords: "relocation transport shifting",
            link: "services.html#reinstallation",
            icon: "fa-truck-moving"
        },

        {
            name: "CT Scanner Breakdown",
            category: "Services",
            keywords: "ct scan repair breakdown",
            link: "services.html#breakdown",
            icon: "fa-toolbox"
        },

        {
            name: "Maintenance & AMC",
            category: "Services",
            keywords: "amc annual maintenance repair",
            link: "services.html#maintenance",
            icon: "fa-clipboard-check"
        },

        {
            name: "Applications Training",
            category: "Services",
            keywords: "training application equipment",
            link: "services.html#training",
            icon: "fa-chalkboard-user"
        },

        {
            name: "Medical Equipment Spare Parts",
            category: "Services",
            keywords: "repair spare parts service",
            link: "services.html#spare-parts",
            icon: "fa-gears"
        },

        {
            name: "Technical Support",
            category: "Customer Support",
            keywords: "help support engineer service",
            link: "services.html#technical-support",
            icon: "fa-headset"
        },

        {
            name: "Get a Quote",
            category: "Contact",
            keywords: "price quotation enquiry contact cost",
            link: "contact.html#quote",
            icon: "fa-file-invoice"
        }

    ];

    function openSearch() {

        clearTimeout(searchCloseTimer);

        if (navbar.classList.contains("active")) {

            closeMobileMenu(false);

        }

        closeAllDropdowns();

        searchOpen = true;

        searchPanel.hidden = false;

        document.body.classList.add("search-open");

        searchBtn.setAttribute("aria-expanded", "true");

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                if (!searchOpen) return;

                searchPanel.classList.add("active");

                searchInput.focus();

            });

        });

    }

    function closeSearch(restoreFocus = true) {

        clearTimeout(searchTimer);

        clearTimeout(searchCloseTimer);

        searchOpen = false;

        searchPanel.classList.remove("active");

        document.body.classList.remove("search-open");

        searchBtn.setAttribute("aria-expanded", "false");

        if (restoreFocus) {

            searchBtn.focus();

        }

        searchCloseTimer = setTimeout(function () {

            searchPanel.hidden = true;

            searchInput.value = "";

            searchResults.replaceChildren();

            popularSearches.hidden = false;

            selectedResult = -1;

        }, reducedMotion.matches ? 0 : 350);

    }

    searchBtn.addEventListener("click", openSearch);

    searchClose.addEventListener("click", function () {

        closeSearch();

    });

    searchPanel.addEventListener("click", function (event) {

        if (event.target === searchPanel) {

            closeSearch();

        }

    });

    function normalizeText(text) {

        return text
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "");

    }

    function findResults(query) {

        const words = query
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .map(normalizeText)
            .filter(Boolean);

        if (!words.length) return [];

        return searchData.filter(function (item) {

            const content = normalizeText(

                item.name + " " +
                item.category + " " +
                item.keywords

            );

            return words.every(function (word) {

                return content.includes(word);

            });

        }).sort(function (a, b) {

            const value = normalizeText(query);

            const first = normalizeText(a.name)
                .startsWith(value);

            const second = normalizeText(b.name)
                .startsWith(value);

            return Number(second) - Number(first);

        });

    }

    function displayResults(query) {

        searchResults.replaceChildren();

        selectedResult = -1;

        if (!query.trim()) {

            popularSearches.hidden = false;

            return;

        }

        popularSearches.hidden = true;

        const results = findResults(query);

        if (!results.length) {

            const empty = document.createElement("div");

            empty.className = "search-empty";

            const title = document.createElement("h3");

            title.textContent = "No matching equipment found";

            const description = document.createElement("p");

            description.textContent =
                "Try another keyword or contact our team.";

            const enquiry = document.createElement("a");

            enquiry.href = "contact.html#quote";

            enquiry.textContent = "Enquire Now";

            empty.append(title, description, enquiry);

            searchResults.appendChild(empty);

            return;

        }

        results.forEach(function (item, index) {

            const result = document.createElement("a");

            result.className = "search-result-item";

            result.href = item.link;

            result.style.animationDelay =
                Math.min(index * 0.035, 0.2) + "s";

            const iconBox = document.createElement("div");

            iconBox.className = "mega-icon";

            const icon = document.createElement("i");

            icon.className = "fa-solid " + item.icon;

            iconBox.appendChild(icon);

            const textBox = document.createElement("div");

            textBox.className = "mega-text";

            const title = document.createElement("h4");

            title.textContent = item.name;

            const category = document.createElement("p");

            category.textContent = item.category;

            textBox.append(title, category);

            const arrow = document.createElement("i");

            arrow.className = "fa-solid fa-arrow-right";

            result.append(iconBox, textBox, arrow);

            result.addEventListener("click", function () {

                closeSearch(false);

            });

            searchResults.appendChild(result);

        });

    }

    searchInput.addEventListener("input", function () {

        clearTimeout(searchTimer);

        selectedResult = -1;

        const query = searchInput.value.trim();

        searchResults.replaceChildren();

        searchTimer = setTimeout(function () {

            displayResults(query);

        }, 150);

    });

    function highlightResult() {

        const results = searchResults.querySelectorAll(
            ".search-result-item"
        );

        results.forEach(function (result, index) {

            result.classList.toggle(
                "selected",
                index === selectedResult
            );

            if (index === selectedResult) {

                result.scrollIntoView({

                    block: "nearest",

                    behavior: reducedMotion.matches
                        ? "auto"
                        : "smooth"

                });

            }

        });

    }

    searchInput.addEventListener("keydown", function (event) {

        const results = searchResults.querySelectorAll(
            ".search-result-item"
        );

        if (!results.length) return;

        if (event.key === "ArrowDown") {

            event.preventDefault();

            selectedResult =
                (selectedResult + 1) % results.length;

            highlightResult();

        }

        if (event.key === "ArrowUp") {

            event.preventDefault();

            selectedResult = selectedResult <= 0
                ? results.length - 1
                : selectedResult - 1;

            highlightResult();

        }

    });

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearTimeout(searchTimer);

        const query = searchInput.value.trim();

        if (!query) {

            searchInput.focus();

            return;

        }

        const results = searchResults.querySelectorAll(
            ".search-result-item"
        );

        if (selectedResult >= 0 && results[selectedResult]) {

            results[selectedResult].click();

            return;

        }

        const matches = findResults(query);

        if (matches.length === 1) {

            window.location.href = matches[0].link;

            return;

        }

        window.location.href =
            "products.html?search=" +
            encodeURIComponent(query);

    });

    popularSearches.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            closeSearch(false);

        });

    });

    function trapFocus(event, container) {

        const elements = Array.from(

            container.querySelectorAll(

                'a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]'

            )

        ).filter(function (element) {

            return (

                element.getClientRects().length > 0 &&
                !element.closest("[hidden]") &&
                !element.closest("[inert]") &&
                getComputedStyle(element).visibility !== "hidden"

            );

        });

        if (!elements.length) return;

        const first = elements[0];

        const last = elements[elements.length - 1];

        if (event.shiftKey) {

            if (
                document.activeElement === first ||
                !container.contains(document.activeElement)
            ) {

                event.preventDefault();

                last.focus();

            }

        } else {

            if (
                document.activeElement === last ||
                !container.contains(document.activeElement)
            ) {

                event.preventDefault();

                first.focus();

            }

        }

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (searchOpen) {

                closeSearch();

                return;

            }

            if (activeDropdown) {

                const dropdown = activeDropdown;

                const button = dropdown.querySelector(
                    ".dropdown-toggle"
                );

                button.focus();

                closeDropdown(dropdown);

                return;

            }

            if (navbar.classList.contains("active")) {

                closeMobileMenu();

            }

        }

        if (event.key === "Tab") {

            if (searchOpen) {

                trapFocus(event, searchPanel);

            } else if (
                isMobile() &&
                navbar.classList.contains("active")
            ) {

                trapFocus(event, navbar);

            }

        }

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            if (searchOpen) {

                closeSearch();

            } else {

                openSearch();

            }

        }

    });

    function handleScreenChange() {

        closeMobileMenu(false);

        closeAllDropdowns();

        navbar.scrollTop = 0;

        updateHeader();

    }

    mobileScreen.addEventListener(
        "change",
        handleScreenChange
    );

    let resizeTimer;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            if (isMobile() && activeDropdown) {

                const menu = getDropdownMenu(activeDropdown);

                menu.style.maxHeight =
                    menu.scrollHeight + 10 + "px";

            }

            updateHeader();

        }, 150);

    });

    window.addEventListener("load", updateHeader);

    window.addEventListener("pageshow", function () {

        closeMobileMenu(false);

        setActivePage();

        updateHeader();

    });

    setActivePage();

    handleScreenChange();

    updateHeader();

});









// slider js
document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("medicalSlider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".medical-slide");

    const dots = slider.querySelectorAll(".slider-dots .dot");

    const nextButton = document.getElementById("next-slide");

    const prevButton = document.getElementById("prev-slide");

    const pauseButton = document.getElementById("pause-slide");

    const progressBar = document.getElementById("sliderProgress");

    const totalSlides = slides.length;

    if (totalSlides < 2) return;

    const slideDuration = 6000;

    const transitionDuration = 1100;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let currentSlide = 0;

    let isAnimating = false;

    let isPaused = reducedMotion.matches;

    let isHovered = false;

    let isTouching = false;

    let isVisible = true;

    let hasKeyboardFocus = false;

    let animationFrame = null;

    let transitionTimer = null;

    let startTime = 0;

    let elapsedTime = 0;

    let touchStartX = 0;

    let touchStartY = 0;

    let touchEndX = 0;

    let touchEndY = 0;

    slider.setAttribute("role", "region");

    slider.setAttribute("aria-roledescription", "carousel");

    slider.setAttribute(
        "aria-label",
        "Featured medical equipment"
    );

    function updateSlides() {

        slides.forEach(function (slide, index) {

            const active = index === currentSlide;

            slide.classList.toggle("active", active);

            slide.setAttribute("aria-hidden", !active);

            slide.setAttribute("role", "group");

            slide.setAttribute(
                "aria-label",
                `${index + 1} of ${totalSlides}`
            );

            slide.inert = !active;

        });

        dots.forEach(function (dot, index) {

            const active = index === currentSlide;

            dot.classList.toggle("active", active);

            dot.setAttribute("aria-pressed", active);

        });

    }

    function updatePauseButton() {

        const icon = pauseButton.querySelector("i");

        if (isPaused) {

            icon.className = "fa-solid fa-play";

            pauseButton.classList.add("paused");

            pauseButton.setAttribute(
                "aria-label",
                "Play slideshow"
            );

        } else {

            icon.className = "fa-solid fa-pause";

            pauseButton.classList.remove("paused");

            pauseButton.setAttribute(
                "aria-label",
                "Pause slideshow"
            );

        }

        slider.classList.toggle("is-paused", isPaused);

    }

    function canAutoPlay() {

        return (

            !isPaused &&
            !isHovered &&
            !isTouching &&
            !isAnimating &&
            !hasKeyboardFocus &&
            !document.hidden &&
            isVisible

        );

    }

    function stopAutoPlay() {

        if (animationFrame !== null) {

            elapsedTime = Math.min(

                slideDuration,

                performance.now() - startTime

            );

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

    }

    function resetProgress() {

        stopAutoPlay();

        elapsedTime = 0;

        progressBar.style.transform = "scaleX(0)";

    }

    function runProgress(timestamp) {

        if (!canAutoPlay()) {

            animationFrame = null;

            return;

        }

        elapsedTime = Math.max(

            0,

            timestamp - startTime

        );

        const progress = Math.min(

            elapsedTime / slideDuration,

            1

        );

        progressBar.style.transform =
            `scaleX(${progress})`;

        if (progress >= 1) {

            animationFrame = null;

            nextSlide();

            return;

        }

        animationFrame = requestAnimationFrame(runProgress);

    }

    function startAutoPlay() {

        if (!canAutoPlay()) return;

        if (animationFrame !== null) return;

        startTime = performance.now() - elapsedTime;

        animationFrame = requestAnimationFrame(runProgress);

    }

    function finishTransition() {

        clearTimeout(transitionTimer);

        slides.forEach(function (slide) {

            slide.classList.remove("leaving");

        });

        isAnimating = false;

        startAutoPlay();

    }

    function changeSlide(index, direction = 1) {

        if (isAnimating) return;

        const newIndex =
            (index + totalSlides) % totalSlides;

        if (newIndex === currentSlide) return;

        isAnimating = true;

        resetProgress();

        const previousSlide = slides[currentSlide];

        const upcomingSlide = slides[newIndex];

        slider.classList.toggle(
            "reverse",
            direction === -1
        );

        void upcomingSlide.offsetWidth;

        previousSlide.classList.remove("active");

        previousSlide.classList.add("leaving");

        previousSlide.setAttribute("aria-hidden", "true");

        previousSlide.inert = true;

        currentSlide = newIndex;

        upcomingSlide.classList.remove("leaving");

        upcomingSlide.classList.add("active");

        upcomingSlide.setAttribute("aria-hidden", "false");

        upcomingSlide.inert = false;

        updateSlides();

        if (reducedMotion.matches) {

            finishTransition();

            return;

        }

        clearTimeout(transitionTimer);

        transitionTimer = setTimeout(

            finishTransition,

            transitionDuration

        );

    }

    function nextSlide() {

        changeSlide(currentSlide + 1, 1);

    }

    function previousSlide() {

        changeSlide(currentSlide - 1, -1);

    }

    nextButton.addEventListener("click", function () {

        nextSlide();

    });

    prevButton.addEventListener("click", function () {

        previousSlide();

    });

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            if (isAnimating) return;

            if (index === currentSlide) {

                resetProgress();

                startAutoPlay();

                return;

            }

            const direction =
                index > currentSlide ? 1 : -1;

            changeSlide(index, direction);

        });

    });

    pauseButton.addEventListener("click", function () {

        isPaused = !isPaused;

        updatePauseButton();

        if (isPaused) {

            stopAutoPlay();

        } else {

            isHovered = false;

            hasKeyboardFocus = false;

            startAutoPlay();

        }

    });

    slider.addEventListener("pointerenter", function (event) {

        if (event.pointerType !== "mouse") return;

        isHovered = true;

        stopAutoPlay();

    });

    slider.addEventListener("pointerleave", function (event) {

        if (event.pointerType !== "mouse") return;

        isHovered = false;

        startAutoPlay();

    });

    slider.addEventListener("focusin", function (event) {

        if (event.target.matches(":focus-visible")) {

            hasKeyboardFocus = true;

            stopAutoPlay();

        }

    });

    slider.addEventListener("focusout", function () {

        setTimeout(function () {

            if (!slider.contains(document.activeElement)) {

                hasKeyboardFocus = false;

                startAutoPlay();

            }

        }, 0);

    });

    slider.addEventListener("touchstart", function (event) {

        if (event.touches.length !== 1) return;

        if (event.target.closest("button, a")) return;

        isTouching = true;

        touchStartX = event.touches[0].clientX;

        touchStartY = event.touches[0].clientY;

        stopAutoPlay();

    }, { passive: true });

    slider.addEventListener("touchend", function (event) {

        if (!isTouching) return;

        touchEndX = event.changedTouches[0].clientX;

        touchEndY = event.changedTouches[0].clientY;

        const differenceX = touchStartX - touchEndX;

        const differenceY = touchStartY - touchEndY;

        isTouching = false;

        if (

            Math.abs(differenceX) > 45 &&
            Math.abs(differenceX) > Math.abs(differenceY)

        ) {

            if (differenceX > 0) {

                nextSlide();

            } else {

                previousSlide();

            }

        }

        startAutoPlay();

    }, { passive: true });

    slider.addEventListener("touchcancel", function () {

        isTouching = false;

        startAutoPlay();

    }, { passive: true });

    slider.addEventListener("keydown", function (event) {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            nextSlide();

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            previousSlide();

        }

    });

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            stopAutoPlay();

        } else {

            startAutoPlay();

        }

    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    isVisible = entry.isIntersecting;

                    if (isVisible) {

                        startAutoPlay();

                    } else {

                        stopAutoPlay();

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        observer.observe(slider);

    }

    reducedMotion.addEventListener("change", function (event) {

        isPaused = event.matches;

        updatePauseButton();

        if (isPaused) {

            stopAutoPlay();

        } else {

            startAutoPlay();

        }

    });

    window.addEventListener("pageshow", function () {

        startAutoPlay();

    });

    updateSlides();

    updatePauseButton();

    startAutoPlay();

});












document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".products-section");

    if (!section) return;

    const cards = section.querySelectorAll(".product-card");

    const heading = section.querySelector(".products-heading");

    const footer = section.querySelector(".products-footer");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    function revealElement(element, delay = 0) {

        if (!element) return;

        if (reducedMotion.matches) return;

        if (!element.animate) return;

        element.animate(

            [

                {
                    opacity: 0,
                    transform: "translateY(40px)"
                },

                {
                    opacity: 1,
                    transform: "translateY(0)"
                }

            ],

            {
                duration: 850,
                delay: delay,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards"
            }

        );

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    if (element.classList.contains("product-card")) {

                        const index = Array.from(cards).indexOf(element);

                        let columns = 3;

                        if (window.innerWidth <= 1000) {

                            columns = 2;

                        }

                        if (window.innerWidth <= 600) {

                            columns = 1;

                        }

                        const delay = (index % columns) * 120;

                        revealElement(element, delay);

                    } else {

                        revealElement(element);

                    }

                    observer.unobserve(element);

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }

        );

        cards.forEach(function (card) {

            observer.observe(card);

        });

        if (heading) {

            observer.observe(heading);

        }

        if (footer) {

            observer.observe(footer);

        }

    }

    cards.forEach(function (card) {

        let animationFrame = null;

        let mouseX = 0;

        let mouseY = 0;

        function updateTilt() {

            const rect = card.getBoundingClientRect();

            const x = mouseX - rect.left;

            const y = mouseY - rect.top;

            const centerX = rect.width / 2;

            const centerY = rect.height / 2;

            const rotateX = Math.max(
                -4,
                Math.min(4, ((centerY - y) / centerY) * 4)
            );

            const rotateY = Math.max(
                -4,
                Math.min(4, ((x - centerX) / centerX) * 4)
            );

            card.style.setProperty(

                "--tilt-x",

                rotateX.toFixed(2) + "deg"

            );

            card.style.setProperty(

                "--tilt-y",

                rotateY.toFixed(2) + "deg"

            );

            animationFrame = null;

        }

        card.addEventListener("pointermove", function (event) {

            if (!desktopPointer.matches) return;

            if (reducedMotion.matches) return;

            if (event.pointerType === "touch") return;

            mouseX = event.clientX;

            mouseY = event.clientY;

            if (animationFrame === null) {

                animationFrame = requestAnimationFrame(updateTilt);

            }

        });

        function resetTilt() {

            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }

            card.style.setProperty("--tilt-x", "0deg");

            card.style.setProperty("--tilt-y", "0deg");

        }

        card.addEventListener("pointerleave", resetTilt);

        card.addEventListener("pointercancel", resetTilt);

        const image = card.querySelector(".product-image img");

        if (image) {

            function handleImageError() {

                const imageBox = card.querySelector(".product-image");

                const productName = card.querySelector("h3");

                if (!imageBox || !productName) return;

                if (imageBox.querySelector(".image-fallback")) return;

                image.hidden = true;

                const fallback = document.createElement("div");

                fallback.className = "image-fallback";

                const icon = document.createElement("i");

                icon.className = "fa-solid fa-hospital";

                const name = document.createElement("span");

                name.textContent = productName.textContent.trim();

                fallback.append(icon, name);

                imageBox.appendChild(fallback);

            }

            image.addEventListener("error", handleImageError);

            if (image.complete && image.naturalWidth === 0) {

                handleImageError();

            }

        }

    });

});





document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".projects-section");

    if (!section) return;

    const slider = section.querySelector(".projectsSwiper");

    const cards = Array.from(
        section.querySelectorAll(".project-card")
    );

    const current = section.querySelector(".project-current");

    const total = section.querySelector(".project-total");

    const progress = section.querySelector(
        ".project-count-progress"
    );

    const pauseButton = section.querySelector(
        ".project-autoplay"
    );

    const lightbox = document.getElementById("projectLightbox");

    const lightboxImage = document.getElementById(
        "lightboxImage"
    );

    const lightboxTitle = document.getElementById(
        "lightboxTitle"
    );

    const closeButton = lightbox.querySelector(
        ".lightbox-close"
    );

    const nextButton = lightbox.querySelector(
        ".lightbox-next"
    );

    const prevButton = lightbox.querySelector(
        ".lightbox-prev"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let currentImage = 0;

    let isPaused = reducedMotion.matches;

    let projectSwiper = null;

    let sectionVisible = true;

    const gallery = cards.map(function (card) {

        const image = card.querySelector("img");

        return {

            image: image.src,

            alt: image.alt,

            title: card.querySelector("h3").textContent.trim()

        };

    });

    total.textContent = String(
        gallery.length
    ).padStart(2, "0");

    function updateCounter(index) {

        current.textContent = String(
            index + 1
        ).padStart(2, "0");

        progress.style.width =
            ((index + 1) / gallery.length) * 100 + "%";

        if (!reducedMotion.matches && current.animate) {

            current.animate(

                [

                    {
                        opacity: 0,
                        transform: "translateY(8px)"
                    },

                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }

                ],

                {
                    duration: 400,
                    easing: "ease-out"
                }

            );

        }

    }

    function updateAutoplay() {

        if (!projectSwiper) return;

        if (

            isPaused ||
            document.hidden ||
            lightbox.open ||
            !sectionVisible

        ) {

            projectSwiper.autoplay.stop();

        } else {

            projectSwiper.autoplay.start();

        }

        const icon = pauseButton.querySelector("i");

        icon.className = isPaused
            ? "fa-solid fa-play"
            : "fa-solid fa-pause";

        pauseButton.setAttribute(

            "aria-label",

            isPaused ? "Play gallery" : "Pause gallery"

        );

    }

    if (typeof Swiper !== "undefined") {

        projectSwiper = new Swiper(slider, {

            effect: "coverflow",

            grabCursor: true,

            centeredSlides: true,

            slidesPerView: "auto",

            loop: true,

            speed: reducedMotion.matches ? 0 : 1000,

            slideToClickedSlide: true,

            watchSlidesProgress: true,

            loopAdditionalSlides: 1,

            keyboard: {

                enabled: true,

                onlyInViewport: true

            },

            autoplay: {

                delay: 3500,

                disableOnInteraction: false,

                pauseOnMouseEnter: true

            },

            coverflowEffect: {

                rotate: 28,

                stretch: 12,

                depth: 190,

                modifier: 1.1,

                slideShadows: false

            },

            navigation: {

                nextEl: section.querySelector(".project-next"),

                prevEl: section.querySelector(".project-prev")

            },

            pagination: {

                el: section.querySelector(".project-pagination"),

                clickable: true

            },

            breakpoints: {

                0: {

                    coverflowEffect: {

                        rotate: 20,

                        stretch: 8,

                        depth: 110,

                        modifier: 1,

                        slideShadows: false

                    }

                },

                768: {

                    coverflowEffect: {

                        rotate: 25,

                        stretch: 12,

                        depth: 160,

                        modifier: 1.05,

                        slideShadows: false

                    }

                },

                1100: {

                    coverflowEffect: {

                        rotate: 28,

                        stretch: 12,

                        depth: 190,

                        modifier: 1.1,

                        slideShadows: false

                    }

                }

            },

            on: {

                init: function () {

                    updateCounter(this.realIndex);

                },

                slideChange: function () {

                    updateCounter(this.realIndex);

                }

            }

        });

        updateAutoplay();

    } else {

        slider.style.overflowX = "auto";

        slider.querySelector(".swiper-wrapper").style.display =
            "flex";

        slider.querySelector(".swiper-wrapper").style.gap =
            "20px";

        section.querySelectorAll(".swiper-slide").forEach(
            function (slide) {

                slide.style.flex = "0 0 min(330px, 80vw)";

                slide.style.opacity = "1";

            }
        );

        section.querySelectorAll(".project-arrow").forEach(
            function (button) {

                button.hidden = true;

            }
        );

        section.querySelector(".projects-footer").hidden = true;

    }

    pauseButton.addEventListener("click", function () {

        isPaused = !isPaused;

        updateAutoplay();

    });

    function displayImage(index) {

        currentImage =
            (index + gallery.length) % gallery.length;

        const selected = gallery[currentImage];

        lightboxImage.src = selected.image;

        lightboxImage.alt = selected.alt;

        lightboxTitle.textContent = selected.title;

        if (!reducedMotion.matches && lightboxImage.animate) {

            lightboxImage.animate(

                [

                    {
                        opacity: 0,
                        transform: "scale(0.94)"
                    },

                    {
                        opacity: 1,
                        transform: "scale(1)"
                    }

                ],

                {

                    duration: 450,

                    easing: "cubic-bezier(0.22, 1, 0.36, 1)"

                }

            );

        }

    }

    function openLightbox(index) {

        displayImage(index);

        lightbox.showModal();

        document.body.classList.add("project-view-open");

        if (projectSwiper) {

            projectSwiper.autoplay.stop();

            projectSwiper.keyboard.disable();

        }

    }

    function closeLightbox() {

        lightbox.close();

    }

    cards.forEach(function (card, index) {

        const expandButton = card.querySelector(
            ".project-expand"
        );

        expandButton.addEventListener("click", function (event) {

            event.stopPropagation();

            openLightbox(index);

        });

        card.addEventListener("click", function (event) {

            if (event.target.closest("button")) return;

            if (projectSwiper && !projectSwiper.allowClick) {

                return;

            }

            const slide = card.closest(".swiper-slide");

            if (

                !projectSwiper ||
                slide.classList.contains("swiper-slide-active")

            ) {

                openLightbox(index);

            }

        });

    });

    closeButton.addEventListener("click", closeLightbox);

    nextButton.addEventListener("click", function () {

        displayImage(currentImage + 1);

    });

    prevButton.addEventListener("click", function () {

        displayImage(currentImage - 1);

    });

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

    lightbox.addEventListener("close", function () {

        document.body.classList.remove("project-view-open");

        if (projectSwiper) {

            projectSwiper.keyboard.enable();

            projectSwiper.slideToLoop(currentImage);

            updateAutoplay();

        }

    });

    lightbox.addEventListener("keydown", function (event) {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            displayImage(currentImage + 1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            displayImage(currentImage - 1);

        }

    });

    let startX = 0;

    let startY = 0;

    lightboxImage.addEventListener("touchstart", function (event) {

        startX = event.touches[0].clientX;

        startY = event.touches[0].clientY;

    }, { passive: true });

    lightboxImage.addEventListener("touchend", function (event) {

        const endX = event.changedTouches[0].clientX;

        const endY = event.changedTouches[0].clientY;

        const differenceX = startX - endX;

        const differenceY = startY - endY;

        if (

            Math.abs(differenceX) > 50 &&
            Math.abs(differenceX) > Math.abs(differenceY)

        ) {

            if (differenceX > 0) {

                displayImage(currentImage + 1);

            } else {

                displayImage(currentImage - 1);

            }

        }

    }, { passive: true });

    document.addEventListener("visibilitychange", updateAutoplay);

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                sectionVisible = entries[0].isIntersecting;

                updateAutoplay();

            },

            {
                threshold: 0.1
            }

        );

        observer.observe(section);

    }

    reducedMotion.addEventListener("change", function (event) {

        isPaused = event.matches;

        if (projectSwiper) {

            projectSwiper.params.speed =
                event.matches ? 0 : 1000;

        }

        updateAutoplay();

    });

});













document.addEventListener("DOMContentLoaded", function () {

    const aboutSection = document.querySelector(".about-section");

    if (!aboutSection) return;

    const aboutVisual = aboutSection.querySelector(".about-visual");

    const aboutImage = aboutSection.querySelector(".about-image");

    const aboutContent = aboutSection.querySelector(".about-content");

    const aboutFeatures = aboutSection.querySelectorAll(".about-feature");

    const aboutActions = aboutSection.querySelector(".about-actions");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    function animateElement(element, x, y, delay) {

        if (!element) return;

        if (reducedMotion.matches) return;

        if (!element.animate) return;

        element.animate(

            [

                {
                    opacity: 0,
                    transform: `translate3d(${x}px, ${y}px, 0)`
                },

                {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0)"
                }

            ],

            {
                duration: 950,
                delay: delay,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards"
            }

        );

    }

    function revealAboutSection() {

        const mobile = window.innerWidth <= 900;

        animateElement(

            aboutVisual,

            mobile ? 0 : -75,

            mobile ? 45 : 0,

            0

        );

        const label = aboutContent.querySelector(".about-label");

        const title = aboutContent.querySelector("h2");

        const company = aboutContent.querySelector(
            ".about-company-name"
        );

        const descriptions = aboutContent.querySelectorAll(
            ".about-description"
        );

        animateElement(label, 0, 25, 100);

        animateElement(title, 0, 35, 200);

        animateElement(company, 0, 30, 300);

        descriptions.forEach(function (paragraph, index) {

            animateElement(

                paragraph,

                0,

                28,

                400 + index * 100

            );

        });

        aboutFeatures.forEach(function (feature, index) {

            animateElement(

                feature,

                0,

                25,

                550 + index * 100

            );

        });

        animateElement(aboutActions, 0, 30, 900);

    }

    if ("IntersectionObserver" in window) {

        const aboutObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        revealAboutSection();

                        aboutObserver.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }

        );

        aboutObserver.observe(aboutSection);

    } else {

        revealAboutSection();

    }

    let animationFrame = null;

    let mouseX = 0;

    let mouseY = 0;

    function updateImageTilt() {

        const rect = aboutVisual.getBoundingClientRect();

        const x = mouseX - rect.left;

        const y = mouseY - rect.top;

        const centerX = rect.width / 2;

        const centerY = rect.height / 2;

        const rotateX = Math.max(

            -5,

            Math.min(5, ((centerY - y) / centerY) * 5)

        );

        const rotateY = Math.max(

            -5,

            Math.min(5, ((x - centerX) / centerX) * 5)

        );

        aboutImage.style.setProperty(

            "--about-x",

            rotateX.toFixed(2) + "deg"

        );

        aboutImage.style.setProperty(

            "--about-y",

            rotateY.toFixed(2) + "deg"

        );

        animationFrame = null;

    }

    aboutVisual.addEventListener("pointermove", function (event) {

        if (!desktopPointer.matches) return;

        if (reducedMotion.matches) return;

        if (window.innerWidth <= 900) return;

        if (event.pointerType === "touch") return;

        mouseX = event.clientX;

        mouseY = event.clientY;

        if (animationFrame === null) {

            animationFrame = requestAnimationFrame(
                updateImageTilt
            );

        }

    });

    function resetImageTilt() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        aboutImage.style.setProperty("--about-x", "0deg");

        aboutImage.style.setProperty("--about-y", "0deg");

    }

    aboutVisual.addEventListener(

        "pointerleave",

        resetImageTilt

    );

    aboutVisual.addEventListener(

        "pointercancel",

        resetImageTilt

    );

    window.addEventListener("resize", resetImageTilt);

    reducedMotion.addEventListener("change", resetImageTilt);

});








document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".home-services");

    if (!section) return;

    const headingLeft = section.querySelector(
        ".services-heading-left"
    );

    const headingRight = section.querySelector(
        ".services-heading-right"
    );

    const cards = section.querySelectorAll(".service-card");

    const support = section.querySelector(".services-support");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    function revealService(element, x, y, delay) {

        if (!element) return;

        if (reducedMotion.matches) return;

        if (!element.animate) return;

        element.animate(

            [

                {
                    opacity: 0,
                    transform: `translate3d(${x}px, ${y}px, 0) scale(0.97)`
                },

                {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0) scale(1)"
                }

            ],

            {

                duration: 850,

                delay: delay,

                easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                fill: "backwards"

            }

        );

    }

    function getColumns() {

        if (window.innerWidth <= 650) {

            return 1;

        }

        if (window.innerWidth <= 1150) {

            return 2;

        }

        return 4;

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    if (element === headingLeft) {

                        revealService(element, -45, 0, 0);

                    } else if (element === headingRight) {

                        revealService(element, 45, 0, 120);

                    } else if (element === support) {

                        revealService(element, 0, 35, 100);

                    } else {

                        const index = Array.from(cards).indexOf(
                            element
                        );

                        const columns = getColumns();

                        const delay = (index % columns) * 110;

                        revealService(element, 0, 45, delay);

                    }

                    observer.unobserve(element);

                });

            },

            {

                threshold: 0.12,

                rootMargin: "0px 0px -25px 0px"

            }

        );

        if (headingLeft) {

            observer.observe(headingLeft);

        }

        if (headingRight) {

            observer.observe(headingRight);

        }

        cards.forEach(function (card) {

            observer.observe(card);

        });

        if (support) {

            observer.observe(support);

        }

    }

    cards.forEach(function (card) {

        let animationFrame = null;

        let mouseX = 0;

        let mouseY = 0;

        function updateTilt() {

            const rect = card.getBoundingClientRect();

            const x = mouseX - rect.left;

            const y = mouseY - rect.top;

            const centerX = rect.width / 2;

            const centerY = rect.height / 2;

            const rotateX = Math.max(

                -5,

                Math.min(5, ((centerY - y) / centerY) * 5)

            );

            const rotateY = Math.max(

                -5,

                Math.min(5, ((x - centerX) / centerX) * 5)

            );

            card.style.setProperty(

                "--service-x",

                rotateX.toFixed(2) + "deg"

            );

            card.style.setProperty(

                "--service-y",

                rotateY.toFixed(2) + "deg"

            );

            animationFrame = null;

        }

        card.addEventListener("pointermove", function (event) {

            if (!desktopPointer.matches) return;

            if (reducedMotion.matches) return;

            if (event.pointerType === "touch") return;

            mouseX = event.clientX;

            mouseY = event.clientY;

            if (animationFrame === null) {

                animationFrame = requestAnimationFrame(
                    updateTilt
                );

            }

        });

        function resetTilt() {

            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }

            card.style.setProperty("--service-x", "0deg");

            card.style.setProperty("--service-y", "0deg");

        }

        card.addEventListener("pointerleave", resetTilt);

        card.addEventListener("pointercancel", resetTilt);

        reducedMotion.addEventListener("change", resetTilt);

    });

});









document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".why-section");

    if (!section) return;

    const items = section.querySelectorAll(".why-item");

    const visual = section.querySelector(".why-visual");

    const imageWrapper = section.querySelector(
        ".why-image-wrapper"
    );

    const label = section.querySelector(".why-label");

    const heading = section.querySelector(".why-content h2");

    const description = section.querySelector(
        ".why-description"
    );

    const actions = section.querySelector(".why-actions");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    function closeItem(item) {

        const question = item.querySelector(".why-question");

        const answer = item.querySelector(".why-answer");

        item.classList.remove("active");

        question.setAttribute("aria-expanded", "false");

        answer.setAttribute("aria-hidden", "true");

        answer.inert = true;

    }

    function openItem(item) {

        const question = item.querySelector(".why-question");

        const answer = item.querySelector(".why-answer");

        item.classList.add("active");

        question.setAttribute("aria-expanded", "true");

        answer.setAttribute("aria-hidden", "false");

        answer.inert = false;

    }

    items.forEach(function (item, index) {

        const question = item.querySelector(".why-question");

        if (item.classList.contains("active")) {

            openItem(item);

        } else {

            closeItem(item);

        }

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            items.forEach(function (otherItem) {

                closeItem(otherItem);

            });

            if (!isOpen) {

                openItem(item);

            }

        });

        question.addEventListener("keydown", function (event) {

            if (event.key === "ArrowDown") {

                event.preventDefault();

                const nextIndex = (index + 1) % items.length;

                items[nextIndex]
                    .querySelector(".why-question")
                    .focus();

            }

            if (event.key === "ArrowUp") {

                event.preventDefault();

                const previousIndex =
                    (index - 1 + items.length) % items.length;

                items[previousIndex]
                    .querySelector(".why-question")
                    .focus();

            }

            if (event.key === "Home") {

                event.preventDefault();

                items[0]
                    .querySelector(".why-question")
                    .focus();

            }

            if (event.key === "End") {

                event.preventDefault();

                items[items.length - 1]
                    .querySelector(".why-question")
                    .focus();

            }

        });

    });

    function animateWhy(element, x, y, delay) {

        if (!element) return;

        if (reducedMotion.matches) return;

        if (!element.animate) return;

        element.animate(

            [

                {
                    opacity: 0,
                    transform: `translate3d(${x}px, ${y}px, 0)`
                },

                {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0)"
                }

            ],

            {

                duration: 900,

                delay: delay,

                easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                fill: "backwards"

            }

        );

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    if (element === visual) {

                        const mobile = window.innerWidth <= 900;

                        animateWhy(

                            visual,

                            mobile ? 0 : 65,

                            mobile ? 45 : 0,

                            100

                        );

                    } else if (element === label) {

                        animateWhy(element, -25, 0, 0);

                    } else if (element === heading) {

                        animateWhy(element, 0, 35, 100);

                    } else if (element === description) {

                        animateWhy(element, 0, 30, 150);

                    } else if (element === actions) {

                        animateWhy(element, 0, 30, 100);

                    } else {

                        const index = Array.from(items).indexOf(
                            element
                        );

                        animateWhy(

                            element,

                            -35,

                            0,

                            index * 75

                        );

                    }

                    observer.unobserve(element);

                });

            },

            {

                threshold: 0.12,

                rootMargin: "0px 0px -25px 0px"

            }

        );

        const elements = [

            label,

            heading,

            description,

            visual,

            actions,

            ...items

        ];

        elements.forEach(function (element) {

            if (element) {

                observer.observe(element);

            }

        });

    }

    let animationFrame = null;

    let mouseX = 0;

    let mouseY = 0;

    function updateWhyTilt() {

        const rect = visual.getBoundingClientRect();

        const x = mouseX - rect.left;

        const y = mouseY - rect.top;

        const centerX = rect.width / 2;

        const centerY = rect.height / 2;

        const rotateX = Math.max(

            -5,

            Math.min(5, ((centerY - y) / centerY) * 5)

        );

        const rotateY = Math.max(

            -5,

            Math.min(5, ((x - centerX) / centerX) * 5)

        );

        imageWrapper.style.setProperty(

            "--why-x",

            rotateX.toFixed(2) + "deg"

        );

        imageWrapper.style.setProperty(

            "--why-y",

            rotateY.toFixed(2) + "deg"

        );

        animationFrame = null;

    }

    visual.addEventListener("pointermove", function (event) {

        if (!desktopPointer.matches) return;

        if (reducedMotion.matches) return;

        if (window.innerWidth <= 900) return;

        if (event.pointerType === "touch") return;

        mouseX = event.clientX;

        mouseY = event.clientY;

        if (animationFrame === null) {

            animationFrame = requestAnimationFrame(
                updateWhyTilt
            );

        }

    });

    function resetWhyTilt() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        imageWrapper.style.setProperty("--why-x", "0deg");

        imageWrapper.style.setProperty("--why-y", "0deg");

    }

    visual.addEventListener("pointerleave", resetWhyTilt);

    visual.addEventListener("pointercancel", resetWhyTilt);

    window.addEventListener("resize", resetWhyTilt);

    reducedMotion.addEventListener("change", resetWhyTilt);

});




























document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".testimonial-section");

    if (!section) return;

    const slider = section.querySelector(".testimonialSwiper");

    const heading = section.querySelector(".testimonial-heading");

    const pauseButton = section.querySelector(".testimonial-pause");

    const progressBar = section.querySelector(
        ".testimonial-progress-bar"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let isPaused = reducedMotion.matches;

    let isVisible = true;

    let testimonialSwiper = null;

    function updatePauseButton() {

        const icon = pauseButton.querySelector("i");

        icon.className = isPaused
            ? "fa-solid fa-play"
            : "fa-solid fa-pause";

        pauseButton.classList.toggle("paused", isPaused);

        pauseButton.setAttribute(

            "aria-label",

            isPaused ? "Play reviews" : "Pause reviews"

        );

    }

    function updateAutoplay() {

        if (!testimonialSwiper) return;

        if (

            isPaused ||
            document.hidden ||
            !isVisible

        ) {

            testimonialSwiper.autoplay.stop();

        } else {

            testimonialSwiper.autoplay.start();

        }

        updatePauseButton();

    }

    if (typeof Swiper !== "undefined") {

        testimonialSwiper = new Swiper(slider, {

            loop: true,

            speed: reducedMotion.matches ? 0 : 950,

            slidesPerView: 1,

            spaceBetween: 20,

            grabCursor: true,

            watchSlidesProgress: true,

            allowTouchMove: true,

            autoplay: {

                delay: 4500,

                disableOnInteraction: false,

                pauseOnMouseEnter: true

            },

            navigation: {

                nextEl: section.querySelector(
                    ".testimonial-next"
                ),

                prevEl: section.querySelector(
                    ".testimonial-prev"
                )

            },

            pagination: {

                el: section.querySelector(
                    ".testimonial-pagination"
                ),

                clickable: true

            },

            breakpoints: {

                0: {

                    slidesPerView: 1,

                    spaceBetween: 18

                },

                651: {

                    slidesPerView: 2,

                    spaceBetween: 20

                },

                1101: {

                    slidesPerView: 3,

                    spaceBetween: 25

                },

                1400: {

                    slidesPerView: 3,

                    spaceBetween: 30

                }

            },

            on: {

                autoplayTimeLeft: function (
                    swiper,
                    time,
                    percentage
                ) {

                    const value = Math.max(

                        0,

                        Math.min(1, 1 - percentage)

                    );

                    progressBar.style.transform =
                        `scaleX(${value})`;

                },

                slideChangeTransitionStart: function () {

                    progressBar.style.transform = "scaleX(0)";

                },

                slideChangeTransitionEnd: function () {

                    if (reducedMotion.matches) return;

                    const activeCard = slider.querySelector(

                        ".swiper-slide-active .testimonial-quote"

                    );

                    if (activeCard && activeCard.animate) {

                        activeCard.animate(

                            [

                                {
                                    transform: "scale(0.85) rotate(-10deg)"
                                },

                                {
                                    transform: "scale(1.08) rotate(5deg)"
                                },

                                {
                                    transform: "scale(1) rotate(0deg)"
                                }

                            ],

                            {

                                duration: 550,

                                easing: "ease-out"

                            }

                        );

                    }

                }

            }

        });

        updateAutoplay();

    } else {

        const wrapper = slider.querySelector(".swiper-wrapper");

        wrapper.style.display = "grid";

        wrapper.style.gridTemplateColumns =
            "repeat(auto-fit, minmax(min(280px, 100%), 1fr))";

        wrapper.style.gap = "22px";

        section.querySelector(
            ".testimonial-controls"
        ).hidden = true;

        section.querySelector(
            ".testimonial-progress"
        ).hidden = true;

    }

    pauseButton.addEventListener("click", function () {

        isPaused = !isPaused;

        updateAutoplay();

    });

    document.addEventListener(

        "visibilitychange",

        updateAutoplay

    );

    reducedMotion.addEventListener("change", function (event) {

        isPaused = event.matches;

        if (testimonialSwiper) {

            testimonialSwiper.params.speed =
                event.matches ? 0 : 950;

        }

        updateAutoplay();

    });

    function revealTestimonials() {

        if (reducedMotion.matches) return;

        if (heading && heading.animate) {

            heading.animate(

                [

                    {
                        opacity: 0,
                        transform: "translateY(35px)"
                    },

                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }

                ],

                {

                    duration: 850,

                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                    fill: "backwards"

                }

            );

        }

        const cards = section.querySelectorAll(

            ".testimonial-card"

        );

        cards.forEach(function (card, index) {

            if (!card.animate) return;

            card.animate(

                [

                    {
                        opacity: 0,
                        transform: "translateY(45px) scale(0.96)"
                    },

                    {
                        opacity: 1,
                        transform: "translateY(0) scale(1)"
                    }

                ],

                {

                    duration: 900,

                    delay: (index % 3) * 120,

                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                    fill: "backwards"

                }

            );

        });

    }

    if ("IntersectionObserver" in window) {

        let hasAnimated = false;

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    isVisible = entry.isIntersecting;

                    updateAutoplay();

                    if (isVisible && !hasAnimated) {

                        revealTestimonials();

                        hasAnimated = true;

                    }

                });

            },

            {

                threshold: 0.12

            }

        );

        observer.observe(section);

    } else {

        revealTestimonials();

    }

});











//fwq

document.addEventListener("DOMContentLoaded", function () {

    const faqSection = document.querySelector(".faq-section");

    if (!faqSection) return;

    const faqItems = faqSection.querySelectorAll(".faq-item");

    const faqLeft = faqSection.querySelector(".faq-left");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function setFaqState(item, open) {

        const question = item.querySelector(".faq-question");

        const answer = item.querySelector(".faq-answer");

        item.classList.toggle("active", open);

        question.setAttribute("aria-expanded", open);

        answer.setAttribute("aria-hidden", !open);

        answer.inert = !open;

    }

    faqItems.forEach(function (item, index) {

        const question = item.querySelector(".faq-question");

        setFaqState(

            item,

            item.classList.contains("active")

        );

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            faqItems.forEach(function (otherItem) {

                setFaqState(otherItem, false);

            });

            if (!isOpen) {

                setFaqState(item, true);

            }

        });

        question.addEventListener("keydown", function (event) {

            let nextIndex = index;

            if (event.key === "ArrowDown") {

                nextIndex = (index + 1) % faqItems.length;

            } else if (event.key === "ArrowUp") {

                nextIndex =
                    (index - 1 + faqItems.length) %
                    faqItems.length;

            } else if (event.key === "Home") {

                nextIndex = 0;

            } else if (event.key === "End") {

                nextIndex = faqItems.length - 1;

            } else {

                return;

            }

            event.preventDefault();

            faqItems[nextIndex]
                .querySelector(".faq-question")
                .focus();

        });

    });

    function animateFaq(element, x, y, delay) {

        if (!element || !element.animate) return;

        if (reducedMotion.matches) return;

        element.animate(

            [

                {
                    opacity: 0,
                    transform: `translate3d(${x}px, ${y}px, 0)`
                },

                {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0)"
                }

            ],

            {

                duration: 800,

                delay: delay,

                easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                fill: "backwards"

            }

        );

    }

    if ("IntersectionObserver" in window) {

        const faqObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    if (element === faqLeft) {

                        animateFaq(element, -35, 0, 0);

                    } else {

                        const index = Array.from(faqItems)
                            .indexOf(element);

                        animateFaq(

                            element,

                            0,

                            30,

                            (index % 4) * 80

                        );

                    }

                    faqObserver.unobserve(element);

                });

            },

            {
                threshold: 0.1
            }

        );

        faqObserver.observe(faqLeft);

        faqItems.forEach(function (item) {

            faqObserver.observe(item);

        });

    }

});






















document.addEventListener("DOMContentLoaded", function () {

    const footer = document.querySelector(".main-footer");

    if (!footer) return;

    const footerYear = document.getElementById("footerYear");

    const backToTop = document.getElementById("backToTop");

    const progressCircle = document.getElementById(
        "topProgressCircle"
    );

    const footerCta = footer.querySelector(".footer-cta");

    const footerCompany = footer.querySelector(
        ".footer-company"
    );

    const footerColumns = footer.querySelectorAll(
        ".footer-column"
    );

    const footerBottom = footer.querySelector(
        ".footer-bottom"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (footerYear) {

        footerYear.textContent = new Date().getFullYear();

    }

    let ticking = false;

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const pageHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = pageHeight > 0
            ? (scrollTop / pageHeight) * 100
            : 0;

        const progress = Math.min(
            100,
            Math.max(0, percentage)
        );

        if (progressCircle) {

            progressCircle.style.strokeDashoffset =
                100 - progress;

        }

        if (backToTop) {

            backToTop.classList.toggle(
                "show",
                scrollTop > 450
            );

        }

        ticking = false;

    }

    window.addEventListener("scroll", function () {

        if (!ticking) {

            window.requestAnimationFrame(
                updateScrollProgress
            );

            ticking = true;

        }

    }, { passive: true });

    window.addEventListener(

        "resize",

        updateScrollProgress

    );

    window.addEventListener(

        "load",

        updateScrollProgress

    );

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth"

            });

        });

    }

    function revealFooter(element, delay) {

        if (!element || !element.animate) return;

        if (reducedMotion.matches) return;

        element.animate(

            [

                {

                    opacity: 0,

                    transform: "translateY(35px)"

                },

                {

                    opacity: 1,

                    transform: "translateY(0)"

                }

            ],

            {

                duration: 850,

                delay: delay,

                easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                fill: "backwards"

            }

        );

    }

    if ("IntersectionObserver" in window) {

        const footerObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    if (element === footerCta) {

                        revealFooter(element, 0);

                    } else if (element === footerCompany) {

                        revealFooter(element, 100);

                    } else if (element === footerBottom) {

                        revealFooter(element, 100);

                    } else {

                        const index = Array.from(
                            footerColumns
                        ).indexOf(element);

                        revealFooter(

                            element,

                            150 + index * 100

                        );

                    }

                    footerObserver.unobserve(element);

                });

            },

            {
                threshold: 0.1
            }

        );

        const elements = [

            footerCta,

            footerCompany,

            ...footerColumns,

            footerBottom

        ];

        elements.forEach(function (element) {

            if (element) {

                footerObserver.observe(element);

            }

        });

    }

    updateScrollProgress();

});


























//about js 


