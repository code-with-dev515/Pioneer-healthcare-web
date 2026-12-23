document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("header");
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const menuOverlay = document.getElementById("menuOverlay");

    const megaParent = document.querySelector(".mega-parent");
    const dropdownToggle = document.querySelector(".dropdown-toggle");

    const headerSearch = document.getElementById("headerSearch");
    const productSearch = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const brandFilter = document.getElementById("brandFilter");
    const sortFilter = document.getElementById("sortFilter");
    const resetFilter = document.getElementById("resetFilter");

    const productsGrid = document.getElementById("productsGrid");
    const productTotal = document.getElementById("productTotal");
    const resultCount = document.getElementById("resultCount");
    const emptyProducts = document.getElementById("emptyProducts");
    const clearSearch = document.getElementById("clearSearch");

    const pagination = document.getElementById("pagination");

    const gridView = document.getElementById("gridView");
    const listView = document.getElementById("listView");

    const productModal = document.getElementById("productModal");
    const modalContent = document.getElementById("modalContent");
    const modalClose = document.getElementById("modalClose");

    const catalogue = document.getElementById("catalogue");
    const backTop = document.getElementById("backTop");

    const mobileScreen = window.matchMedia("(max-width: 1100px)");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let currentPage = 1;

    const productsPerPage = 12;

    let filteredProducts = [];

    function updateHeader() {

        header.classList.toggle("scrolled", window.scrollY > 40);

        backTop.classList.toggle("show", window.scrollY > 400);

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    function openMenu() {

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");

        menuClose.focus();

    }

    function closeMenu(restoreFocus = true) {

        const wasOpen = document.body.classList.contains("menu-open");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

        closeDropdown();

        if (wasOpen && restoreFocus) {

            menuToggle.focus();

        }

    }

    function openDropdown() {

        megaParent.classList.add("open");

        dropdownToggle.setAttribute("aria-expanded", "true");

    }

    function closeDropdown() {

        megaParent.classList.remove("open");

        dropdownToggle.setAttribute("aria-expanded", "false");

    }

    menuToggle.addEventListener("click", function () {

        if (document.body.classList.contains("menu-open")) {

            closeMenu();

        } else {

            openMenu();

        }

    });

    menuClose.addEventListener("click", function () {

        closeMenu();

    });

    menuOverlay.addEventListener("click", function () {

        closeMenu();

    });

    dropdownToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        if (megaParent.classList.contains("open")) {

            closeDropdown();

        } else {

            openDropdown();

        }

    });

    megaParent.addEventListener("pointerenter", function (event) {

        if (!mobileScreen.matches && event.pointerType === "mouse") {

            openDropdown();

        }

    });

    megaParent.addEventListener("pointerleave", function (event) {

        if (!mobileScreen.matches && event.pointerType === "mouse") {

            closeDropdown();

        }

    });

    document.addEventListener("click", function (event) {

        if (!megaParent.contains(event.target)) {

            closeDropdown();

        }

    });

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            closeMenu(false);

        });

    });

    mobileScreen.addEventListener("change", function () {

        closeMenu(false);

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

            closeDropdown();

        }

        if (
            event.key === "Tab" &&
            document.body.classList.contains("menu-open")
        ) {

            const elements = Array.from(

                navbar.querySelectorAll("a, button")

            ).filter(function (element) {

                return element.offsetWidth > 0;

            });

            const first = elements[0];

            const last = elements[elements.length - 1];

            if (event.shiftKey && document.activeElement === first) {

                event.preventDefault();

                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {

                event.preventDefault();

                first.focus();

            }

        }

    });

    backTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches ? "instant" : "smooth"

        });

    });

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    if (
        typeof products === "undefined" ||
        typeof categories === "undefined"
    ) {

        productsGrid.innerHTML = `
            <div class="empty-products">
                <h3>Product catalogue unavailable</h3>
                <p>Please check the products-data.js file.</p>
            </div>
        `;

        return;

    }

    const brands = [

        ...new Set(

            products.map(function (product) {

                return product.brand;

            })

        )

    ].sort();

    Object.entries(categories).forEach(function ([key, value]) {

        const option = document.createElement("option");

        option.value = key;

        option.textContent = value;

        categoryFilter.appendChild(option);

    });

    brands.forEach(function (brand) {

        const option = document.createElement("option");

        option.value = brand;

        option.textContent = brand;

        brandFilter.appendChild(option);

    });

    productTotal.textContent = `${products.length} Catalogue Entries`;

    document.querySelectorAll(".category-count").forEach(function (item) {

        const category = item.dataset.category;

        const count = products.filter(function (product) {

            return product.cat === category;

        }).length;

        item.textContent = `${count} Products`;

    });

    function escapeHTML(value) {

        return String(value)

            .replaceAll("&", "&amp;")

            .replaceAll("<", "&lt;")

            .replaceAll(">", "&gt;")

            .replaceAll('"', "&quot;")

            .replaceAll("'", "&#039;");

    }

    function normalize(value) {

        return String(value)

            .toLowerCase()

            .replace(/[^a-z0-9]/g, "");

    }

    function createWhatsAppLink(product) {

        const message = `Hello Pioneer Methodical Pvt Ltd,

I am interested in the following medical equipment.

Product: ${product.name}
Brand: ${product.brand}
Category: ${categories[product.cat]}

Please share the quotation, complete specifications, actual photographs, availability and warranty details.`;

        return `https://wa.me/917073734854?text=${encodeURIComponent(message)}`;

    }

    function createSpecifications(product, full = false) {

        const specifications = Object.entries(product.spec || {});

        const rows = [

            ["Brand", product.brand],

            ...specifications

        ];

        if (specifications.length === 0) {

            rows.push(["Specifications", "Available on enquiry"]);

        }

        const visibleRows = full ? rows : rows.slice(0, 3);

        return visibleRows.map(function ([key, value]) {

            return `
                <div class="spec-row">

                    <span>${escapeHTML(key)}</span>

                    <strong>${escapeHTML(value)}</strong>

                </div>
            `;

        }).join("");

    }

    function createPhoto(product) {

        return `
            <div class="product-photo">

                <img
                    src="${escapeHTML(product.img)}"
                    alt="${escapeHTML(product.generic
                        ? categories[product.cat]
                        : product.name)}"
                    loading="lazy"
                >

                <span class="product-brand">
                    ${escapeHTML(product.brand)}
                </span>

                <span class="photo-note">
                    ${product.generic ? "Category Photo" : "Reference Photo"}
                </span>

            </div>
        `;

    }

    function renderProducts() {

        const start = (currentPage - 1) * productsPerPage;

        const end = start + productsPerPage;

        const visibleProducts = filteredProducts.slice(start, end);

        productsGrid.innerHTML = "";

        emptyProducts.hidden = filteredProducts.length !== 0;

        if (!filteredProducts.length) {

            resultCount.textContent = "No matching products";

            pagination.innerHTML = "";

            return;

        }

        resultCount.textContent =
            `Showing ${start + 1} - ${Math.min(end, filteredProducts.length)} of ${filteredProducts.length} products`;

        visibleProducts.forEach(function (product, index) {

            const productId = products.indexOf(product);

            const card = document.createElement("article");

            card.className = "product-card";

            card.style.setProperty(

                "--delay",

                `${Math.min(index * 55, 400)}ms`

            );

            card.innerHTML = `

                ${createPhoto(product)}

                <div class="product-info">

                    <span class="product-category">
                        ${escapeHTML(categories[product.cat])}
                    </span>

                    <h3>${escapeHTML(product.name)}</h3>

                    <div class="product-specs">

                        ${createSpecifications(product)}

                    </div>

                    <div class="product-actions">

                        <button
                            type="button"
                            class="details-btn"
                            data-product="${productId}"
                            aria-haspopup="dialog"
                        >

                            View Details

                            <i class="fa-solid fa-arrow-right"></i>

                        </button>

                        <a
                            href="${createWhatsAppLink(product)}"
                            class="product-quote"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            <i class="fa-brands fa-whatsapp"></i>

                            Get Quote

                        </a>

                    </div>

                </div>

            `;

            productsGrid.appendChild(card);

        });

        renderPagination();

    }

    function renderPagination() {

        pagination.innerHTML = "";

        const totalPages = Math.ceil(

            filteredProducts.length / productsPerPage

        );

        if (totalPages <= 1) return;

        function createButton(label, page, disabled = false) {

            const button = document.createElement("button");

            button.type = "button";

            button.innerHTML = label;

            button.disabled = disabled;

            if (page === currentPage && !disabled) {

                button.classList.add("active");

                button.setAttribute("aria-current", "page");

            }

            button.addEventListener("click", function () {

                currentPage = page;

                renderProducts();

                scrollToCatalogue();

            });

            return button;

        }

        const previous = createButton(

            '<i class="fa-solid fa-chevron-left"></i>',

            currentPage - 1,

            currentPage === 1

        );

        previous.setAttribute("aria-label", "Previous page");

        pagination.appendChild(previous);

        for (let i = 1; i <= totalPages; i++) {

            if (

                i === 1 ||

                i === totalPages ||

                Math.abs(i - currentPage) <= 1

            ) {

                pagination.appendChild(createButton(i, i));

            } else if (

                i === currentPage - 2 ||

                i === currentPage + 2

            ) {

                const dots = document.createElement("span");

                dots.textContent = "...";

                pagination.appendChild(dots);

            }

        }

        const next = createButton(

            '<i class="fa-solid fa-chevron-right"></i>',

            currentPage + 1,

            currentPage === totalPages

        );

        next.setAttribute("aria-label", "Next page");

        pagination.appendChild(next);

    }

    function filterProducts() {

        const searchWords = productSearch.value
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .map(normalize)
            .filter(Boolean);

        const selectedCategory = categoryFilter.value;

        const selectedBrand = brandFilter.value;

        filteredProducts = products.filter(function (product) {

            const searchData = normalize([

                product.name,

                product.brand,

                product.cat,

                categories[product.cat],

                ...Object.keys(product.spec || {}),

                ...Object.values(product.spec || {})

            ].join(" "));

            const matchesSearch = searchWords.every(function (word) {

                return searchData.includes(word);

            });

            const matchesCategory =

                !selectedCategory ||

                product.cat === selectedCategory;

            const matchesBrand =

                !selectedBrand ||

                product.brand === selectedBrand;

            return matchesSearch && matchesCategory && matchesBrand;

        });

        if (sortFilter.value === "az") {

            filteredProducts.sort(function (a, b) {

                return a.name.localeCompare(b.name);

            });

        }

        if (sortFilter.value === "za") {

            filteredProducts.sort(function (a, b) {

                return b.name.localeCompare(a.name);

            });

        }

        document.querySelectorAll(".category-card").forEach(function (card) {

            const category = card.getAttribute("href").slice(1);

            card.classList.toggle(

                "selected",

                category === selectedCategory

            );

        });

        currentPage = 1;

        renderProducts();

    }

    function resetProducts() {

        productSearch.value = "";

        categoryFilter.value = "";

        brandFilter.value = "";

        sortFilter.value = "default";

        try {

            history.replaceState(null, "", location.pathname);

        } catch {}

        filterProducts();

    }

    function scrollToCatalogue() {

        catalogue.scrollIntoView({

            behavior: reducedMotion.matches ? "instant" : "smooth",

            block: "start"

        });

    }

    function applyURLFilters() {

        const hash = window.location.hash.slice(1).toLowerCase();

        const params = new URLSearchParams(window.location.search);

        productSearch.value = params.get("search") || "";

        categoryFilter.value = "";

        brandFilter.value = "";

        if (Object.hasOwn(categories, hash)) {

            categoryFilter.value = hash;

        }

        const brand = brands.find(function (item) {

            return normalize(item) === normalize(hash);

        });

        if (brand) {

            brandFilter.value = brand;

        }

        if (hash === "canon") {

            productSearch.value = "Canon";

        }

        if (hash === "spare-parts") {

            window.location.href = "services.html#spare-parts";

            return;

        }

        filterProducts();

        if (hash || params.get("search")) {

            requestAnimationFrame(scrollToCatalogue);

        }

    }

    productSearch.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

    brandFilter.addEventListener("change", filterProducts);

    sortFilter.addEventListener("change", filterProducts);

    resetFilter.addEventListener("click", resetProducts);

    clearSearch.addEventListener("click", resetProducts);

    headerSearch.addEventListener("click", function () {

        closeMenu(false);

        scrollToCatalogue();

        productSearch.focus({

            preventScroll: true

        });

    });

    gridView.addEventListener("click", function () {

        productsGrid.classList.remove("list-view");

        gridView.classList.add("active");

        listView.classList.remove("active");

        gridView.setAttribute("aria-pressed", "true");

        listView.setAttribute("aria-pressed", "false");

    });

    listView.addEventListener("click", function () {

        productsGrid.classList.add("list-view");

        listView.classList.add("active");

        gridView.classList.remove("active");

        listView.setAttribute("aria-pressed", "true");

        gridView.setAttribute("aria-pressed", "false");

    });

    function openProductModal(product) {

        modalContent.innerHTML = `

            ${createPhoto(product)}

            <div class="product-info">

                <span class="product-category">

                    ${escapeHTML(categories[product.cat])}

                </span>

                <h2 id="modalTitle">

                    ${escapeHTML(product.name)}

                </h2>

                <div class="product-specs">

                    ${createSpecifications(product, true)}

                </div>

                <p>
                    Please confirm the exact configuration,
                    availability, equipment condition and warranty
                    with our team before purchase.
                </p>

                <div class="product-actions">

                    <a
                        href="${createWhatsAppLink(product)}"
                        class="product-quote"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        <i class="fa-brands fa-whatsapp"></i>
                        Get Quote

                    </a>

                    <a href="tel:+917073734854" class="details-btn">

                        <i class="fa-solid fa-phone"></i>
                        Call Now

                    </a>

                </div>

            </div>

        `;

        productModal.showModal();

        productModal.scrollTop = 0;

    }

    productsGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".details-btn");

        if (!button) return;

        const index = Number(button.dataset.product);

        const product = products[index];

        if (product) {

            openProductModal(product);

        }

    });

    modalClose.addEventListener("click", function () {

        productModal.close();

    });

    productModal.addEventListener("click", function (event) {

        if (event.target === productModal) {

            productModal.close();

        }

    });

    document.addEventListener("error", function (event) {

        const image = event.target;

        if (!(image instanceof HTMLImageElement)) return;

        if (
            !image.closest(".product-photo") &&
            !image.closest(".category-image")
        ) {
            return;
        }

        const container = image.parentElement;

        image.remove();

        const fallback = document.createElement("span");

        fallback.textContent = "Photograph available on enquiry";

        fallback.style.fontSize = "13px";

        fallback.style.color = "#61798a";

        fallback.style.textAlign = "center";

        container.prepend(fallback);

    }, true);

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const hash = link.getAttribute("href");

            if (hash === "#catalogue") return;

            if (window.location.hash === hash) {

                event.preventDefault();

                applyURLFilters();

            }

        });

    });

    window.addEventListener("hashchange", applyURLFilters);

    applyURLFilters();

});