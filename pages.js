const currentPage = document.body.dataset.page

const headerContainer = document.getElementById("siteHeader")

const footerContainer = document.getElementById("siteFooter")

const phoneNumber = "917073734854"

const productCategories = [

    {
        name: "CT Scanners",
        category: "ct-scan",
        icon: "fa-circle-radiation"
    },

    {
        name: "MRI Systems",
        category: "mri",
        icon: "fa-magnet"
    },

    {
        name: "Cath Labs",
        category: "cath-lab",
        icon: "fa-heart-pulse"
    },

    {
        name: "Digital X-Ray",
        category: "digital-xray",
        icon: "fa-x-ray"
    },

    {
        name: "Mammography",
        category: "mammography",
        icon: "fa-ribbon"
    },

    {
        name: "PET-CT",
        category: "pet-ct",
        icon: "fa-atom"
    },

    {
        name: "C-Arm",
        category: "c-arm",
        icon: "fa-stethoscope"
    },

    {
        name: "Gamma Camera",
        category: "gamma-camera",
        icon: "fa-camera"
    },

    {
        name: "CT Tubes",
        category: "ct-tubes",
        icon: "fa-microchip"
    }

]

function activePage(page) {

    return currentPage === page ? "active" : ""

}

function currentAttribute(page) {

    return currentPage === page ? 'aria-current="page"' : ""

}

if (headerContainer) {

    headerContainer.innerHTML = `

        <div class="top-bar">

            <div class="container top-inner">

                <a href="tel:+917073734854">

                    <i class="fa-solid fa-phone"></i>

                    +91 70737 34854

                </a>

                <span>
                    Medical Imaging & Equipment Solutions
                </span>

                <a
                    href="https://wa.me/${phoneNumber}"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    <i class="fa-brands fa-whatsapp"></i>

                    WhatsApp Us

                </a>

            </div>

        </div>

        <header class="main-header" id="mainHeader">

            <div class="container header-inner">

                <a href="index.html" class="brand-logo">

                    <img
                        id="brandImage"
                        src="images/logo.webp"
                        alt="Pioneer Methodical Pvt Ltd"
                    >

                    <span class="brand-fallback" id="brandFallback" hidden>

                        PIONEER

                        <small>METHODICAL PVT LTD</small>

                    </span>

                </a>

                <div class="menu-overlay" id="menuOverlay"></div>

                <nav class="navbar" id="navbar" aria-label="Main navigation">

                    <div class="mobile-heading">

                        <strong>Menu</strong>

                        <button
                            type="button"
                            class="mobile-close"
                            id="menuClose"
                            aria-label="Close navigation"
                        >

                            <i class="fa-solid fa-xmark"></i>

                        </button>

                    </div>

                    <ul class="nav-list">

                        <li class="nav-item">

                            <a href="index.html" class="nav-link">
                                Home
                            </a>

                        </li>

                        <li class="nav-item">

                            <a href="about.html" class="nav-link">
                                About Us
                            </a>

                        </li>

                        <li class="nav-item mega-dropdown" id="productDropdown">

                            <div class="nav-heading">

                                <a href="products.html" class="nav-link">
                                    Our Products
                                </a>

                                <button
                                    type="button"
                                    class="dropdown-toggle"
                                    id="productToggle"
                                    aria-expanded="false"
                                    aria-controls="productMenu"
                                    aria-label="Toggle product categories"
                                >

                                    <i class="fa-solid fa-chevron-down"></i>

                                </button>

                            </div>

                            <div class="mega-menu" id="productMenu">

                                <div class="mega-grid">

                                    ${productCategories.map(item => `

                                        <a href="products.html?category=${item.category}">

                                            <i class="fa-solid ${item.icon}"></i>

                                            ${item.name}

                                        </a>

                                    `).join("")}

                                </div>

                            </div>

                        </li>

                        <li class="nav-item">

                            <a
                                href="services.html"
                                class="nav-link ${activePage("services")}"
                                ${currentAttribute("services")}
                            >
                                Services
                            </a>

                        </li>

                        <li class="nav-item">

                            <a
                                href="blogs.html"
                                class="nav-link ${activePage("blogs")}"
                                ${currentAttribute("blogs")}
                            >
                                Blogs
                            </a>

                        </li>

                        <li class="nav-item">

                            <a
                                href="contact.html"
                                class="nav-link ${activePage("contact")}"
                                ${currentAttribute("contact")}
                            >
                                Contact Us
                            </a>

                        </li>

                    </ul>

                </nav>

                <div class="header-actions">

                    <a
                        href="contact.html?service=Quotation#enquiry"
                        class="header-quote"
                    >

                        Get a Quote

                        <i class="fa-solid fa-arrow-right"></i>

                    </a>

                    <button
                        type="button"
                        class="menu-toggle"
                        id="menuToggle"
                        aria-label="Open navigation"
                        aria-expanded="false"
                        aria-controls="navbar"
                    >

                        <i class="fa-solid fa-bars"></i>

                    </button>

                </div>

            </div>

        </header>

    `

}

if (footerContainer) {

    footerContainer.innerHTML = `

        <footer class="site-footer">

            <div class="container footer-grid">

                <div class="footer-about">

                    <a href="index.html" class="footer-brand">

                        PIONEER

                        <span>METHODICAL PVT LTD</span>

                    </a>

                    <p>
                        Medical imaging equipment and technical
                        solutions for hospitals, diagnostic centres
                        and healthcare organisations.
                    </p>

                </div>

                <div class="footer-column">

                    <h3>Quick Links</h3>

                    <ul>

                        <li><a href="index.html">Home</a></li>

                        <li><a href="about.html">About Us</a></li>

                        <li><a href="products.html">Our Products</a></li>

                        <li><a href="services.html">Services</a></li>

                        <li><a href="blogs.html">Blogs</a></li>

                        <li><a href="contact.html">Contact Us</a></li>

                    </ul>

                </div>

                <div class="footer-column">

                    <h3>Our Services</h3>

                    <ul>

                        <li>
                            <a href="services.html#installation">
                                Installation
                            </a>
                        </li>

                        <li>
                            <a href="services.html#maintenance">
                                Maintenance
                            </a>
                        </li>

                        <li>
                            <a href="services.html#repair">
                                Repair & Support
                            </a>
                        </li>

                        <li>
                            <a href="services.html#refurbishment">
                                Refurbishment
                            </a>
                        </li>

                        <li>
                            <a href="services.html#amc">
                                AMC & CMC
                            </a>
                        </li>

                        <li>
                            <a href="services.html#relocation">
                                Relocation
                            </a>
                        </li>

                    </ul>

                </div>

                <div class="footer-column">

                    <h3>Contact Us</h3>

                    <ul>

                        <li>

                            <a href="tel:+917073734854">

                                <i class="fa-solid fa-phone"></i>

                                +91 70737 34854

                            </a>

                        </li>

                        <li>

                            <a
                                href="https://wa.me/${phoneNumber}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                <i class="fa-brands fa-whatsapp"></i>

                                WhatsApp Us

                            </a>

                        </li>

                        <li>

                            <a href="contact.html#enquiry">

                                <i class="fa-regular fa-envelope"></i>

                                Send Enquiry

                            </a>

                        </li>

                        <li>

                            <a href="contact.html?service=Quotation#enquiry">

                                <i class="fa-solid fa-file-invoice"></i>

                                Request Quotation

                            </a>

                        </li>

                    </ul>

                </div>

            </div>

            <div class="footer-bottom">

                <div class="container">

                    <p>
                        © ${new Date().getFullYear()}
                        Pioneer Methodical Pvt Ltd.
                        All Rights Reserved.
                    </p>

                    <span>
                        Medical Imaging & Equipment Solutions
                    </span>

                </div>

            </div>

        </footer>

        <a
            href="https://wa.me/${phoneNumber}"
            class="floating-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
        >

            <i class="fa-brands fa-whatsapp"></i>

        </a>

        <button
            type="button"
            id="backTop"
            class="back-top"
            aria-label="Back to top"
        >

            <i class="fa-solid fa-arrow-up"></i>

        </button>

    `

}

const brandImage = document.getElementById("brandImage")

const brandFallback = document.getElementById("brandFallback")

function showLogoFallback() {

    if (!brandImage || !brandFallback) return

    brandImage.hidden = true

    brandFallback.hidden = false

}

brandImage?.addEventListener("error", showLogoFallback)

if (brandImage?.complete && !brandImage.naturalWidth) {
    showLogoFallback()
}

const mainHeader = document.getElementById("mainHeader")

const menuToggle = document.getElementById("menuToggle")

const menuClose = document.getElementById("menuClose")

const menuOverlay = document.getElementById("menuOverlay")

const navbar = document.getElementById("navbar")

const productDropdown = document.getElementById("productDropdown")

const productToggle = document.getElementById("productToggle")

const backTop = document.getElementById("backTop")

const mobileView = window.matchMedia("(max-width: 1024px)")

function openMenu() {

    if (!mobileView.matches) return

    navbar.classList.add("open")

    menuOverlay.classList.add("open")

    document.body.classList.add("menu-open")

    menuToggle.setAttribute("aria-expanded", "true")

    menuClose.focus()

}

function closeMenu(restoreFocus = true) {

    const wasOpen = navbar.classList.contains("open")

    navbar.classList.remove("open")

    menuOverlay.classList.remove("open")

    document.body.classList.remove("menu-open")

    menuToggle.setAttribute("aria-expanded", "false")

    closeDropdown()

    if (restoreFocus && wasOpen && mobileView.matches) {
        menuToggle.focus()
    }

}

function openDropdown() {

    productDropdown.classList.add("open")

    productToggle.setAttribute("aria-expanded", "true")

}

function closeDropdown() {

    productDropdown.classList.remove("open")

    productToggle.setAttribute("aria-expanded", "false")

}

menuToggle.addEventListener("click", () => {

    if (navbar.classList.contains("open")) {
        closeMenu()
    } else {
        openMenu()
    }

})

menuClose.addEventListener("click", () => {
    closeMenu()
})

menuOverlay.addEventListener("click", () => {
    closeMenu()
})

productToggle.addEventListener("click", event => {

    event.stopPropagation()

    if (productDropdown.classList.contains("open")) {
        closeDropdown()
    } else {
        openDropdown()
    }

})

productDropdown.addEventListener("mouseenter", () => {

    if (!mobileView.matches && window.matchMedia("(hover: hover)").matches) {
        openDropdown()
    }

})

productDropdown.addEventListener("mouseleave", () => {

    if (!mobileView.matches) {
        closeDropdown()
    }

})

productDropdown.addEventListener("focusout", event => {

    if (
        !mobileView.matches &&
        !productDropdown.contains(event.relatedTarget)
    ) {
        closeDropdown()
    }

})

document.addEventListener("click", event => {

    if (!productDropdown.contains(event.target)) {
        closeDropdown()
    }

})

navbar.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        closeMenu(false)
    })

})

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (productDropdown.classList.contains("open")) {

            closeDropdown()

            productToggle.focus()

        } else if (navbar.classList.contains("open")) {

            closeMenu()

        }

    }

    if (
        event.key === "Tab" &&
        navbar.classList.contains("open") &&
        mobileView.matches
    ) {

        const focusable = [...navbar.querySelectorAll("a, button")]
            .filter(element => element.getClientRects().length > 0)

        const first = focusable[0]

        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {

            event.preventDefault()

            last.focus()

        } else if (!event.shiftKey && document.activeElement === last) {

            event.preventDefault()

            first.focus()

        }

    }

})

mobileView.addEventListener("change", () => {
    closeMenu(false)
})

function handleScroll() {

    mainHeader.classList.toggle(
        "scrolled",
        window.scrollY > 35
    )

    backTop.classList.toggle(
        "visible",
        window.scrollY > 450
    )

}

window.addEventListener("scroll", handleScroll, {
    passive: true
})

handleScroll()

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })

})

const revealElements = document.querySelectorAll(".reveal")

if ("IntersectionObserver" in window) {

    document.documentElement.classList.add("js-ready")

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible")

                revealObserver.unobserve(entry.target)

            }

        })

    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -25px 0px"
    })

    revealElements.forEach(element => {
        revealObserver.observe(element)
    })

}

const faqItems = document.querySelectorAll(".faq-item")

faqItems.forEach(item => {

    item.addEventListener("toggle", () => {

        if (!item.open) return

        faqItems.forEach(otherItem => {

            if (otherItem !== item) {
                otherItem.open = false
            }

        })

    })

})

const contactForm = document.getElementById("contactForm")

if (contactForm) {

    const fullName = document.getElementById("fullName")

    const phone = document.getElementById("phone")

    const email = document.getElementById("email")

    const city = document.getElementById("city")

    const hospital = document.getElementById("hospital")

    const service = document.getElementById("service")

    const equipment = document.getElementById("equipment")

    const message = document.getElementById("message")

    const characterCount = document.getElementById("characterCount")

    const formStatus = document.getElementById("formStatus")

    const params = new URLSearchParams(window.location.search)

    const requestedService = params.get("service")

    if (
        requestedService &&
        [...service.options].some(option => option.value === requestedService)
    ) {

        service.value = requestedService

    }

    message.addEventListener("input", () => {

        characterCount.textContent = `${message.value.length} / 1000`

    })

    phone.addEventListener("input", () => {

        phone.value = phone.value.replace(/[^\d+\s()-]/g, "")

        phone.setCustomValidity("")

    })

    ;[fullName, city, message].forEach(input => {

        input.addEventListener("input", () => {

            input.setCustomValidity("")

        })

    })

    contactForm.addEventListener("submit", event => {

        event.preventDefault()

        formStatus.textContent = ""

        const phoneDigits = phone.value.replace(/\D/g, "")

        if (fullName.value.trim().length < 2) {

            fullName.setCustomValidity("Please enter your full name.")

            fullName.reportValidity()

            return

        }

        if (phoneDigits.length < 10 || phoneDigits.length > 15) {

            phone.setCustomValidity("Please enter a valid phone number.")

            phone.reportValidity()

            return

        }

        if (!city.value.trim()) {

            city.setCustomValidity("Please enter your city.")

            city.reportValidity()

            return

        }

        if (message.value.trim().length < 5) {

            message.setCustomValidity("Please describe your requirements.")

            message.reportValidity()

            return

        }

        if (!contactForm.reportValidity()) return

        const enquiry = `Hello Pioneer Methodical Pvt Ltd,

I would like to enquire about medical equipment or services.

Name: ${fullName.value.trim()}

Phone: ${phone.value.trim()}

Email: ${email.value.trim() || "Not provided"}

City: ${city.value.trim()}

Hospital: ${hospital.value.trim() || "Not provided"}

Enquiry Type: ${service.selectedOptions[0].textContent.trim()}

Equipment: ${equipment.value || "Not specified"}

Requirements:
${message.value.trim()}

Please contact me with further details.`

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(enquiry)}`

        const link = document.createElement("a")

        link.href = whatsappURL

        link.target = "_blank"

        link.rel = "noopener noreferrer"

        link.textContent = "Open WhatsApp"

        formStatus.append(
            "Review your message and press Send in WhatsApp. ",
            link
        )

        window.open(whatsappURL, "_blank", "noopener,noreferrer")

    })

}

const blogImagePath = "https://sashahealthcare.com/wp-content/uploads/"

const articles = [

    {

        id: 0,

        category: "MRI",

        title: "Choosing Between 1.5T and 3T MRI Systems",

        image: "2025/11/Siemens-Magnetom-Skyra-3T-2.png",

        description: "Questions to consider when comparing MRI field strengths, installation requirements and equipment configurations.",

        sections: [

            {

                heading: "Start with your examination requirements",

                text: "Before comparing scanner models, document the examinations your facility expects to perform. Discuss anticipated patient volumes, examination types and scheduling requirements with your radiology team."

            },

            {

                heading: "Understand the complete configuration",

                text: "Field strength is one part of an MRI purchasing decision. Compare the included coils, gradient configuration, software licences, available sequences and workstation specifications."

            },

            {

                heading: "Review installation requirements",

                text: "Ask the manufacturer or qualified installation provider for site planning documentation. Review delivery access, room dimensions, shielding, electrical requirements and cooling infrastructure."

            },

            {

                heading: "Compare operating costs",

                text: "Request separate estimates for equipment acquisition, installation, maintenance, utilities and replacement components. Include ongoing software and service costs in your comparison."

            },

            {

                heading: "Make a documented decision",

                text: "Have the radiology, engineering and procurement teams review the proposed configuration together. Confirm the final equipment specification and acceptance criteria in writing."

            }

        ]

    },

    {

        id: 1,

        category: "CT Scan",

        title: "What to Check Before Purchasing a CT Scanner",

        image: "2025/12/GE-Revolution-Apex.png",

        description: "A practical purchasing checklist for hospitals and diagnostic centres comparing CT equipment.",

        sections: [

            {

                heading: "Define your requirements",

                text: "Document the expected examination volume, available space and required equipment capabilities before requesting proposals."

            },

            {

                heading: "Compare scanner configurations",

                text: "Ask suppliers to identify detector rows, acquisition configuration, reconstruction options, gantry opening and patient table specifications."

            },

            {

                heading: "Review the X-ray tube",

                text: "For pre-owned equipment, request available tube usage records, service documentation, replacement history and applicable warranty terms."

            },

            {

                heading: "Confirm the installation scope",

                text: "Ask who is responsible for site preparation, transport, installation, acceptance testing and any required regulatory documentation."

            },

            {

                heading: "Review the quotation",

                text: "Compare quotations using the same equipment configuration. Identify excluded components and additional costs before confirming the purchase."

            }

        ]

    },

    {

        id: 2,

        category: "Maintenance",

        title: "Planning Preventive Maintenance for Imaging Equipment",

        image: "2025/12/GE-Revolution-Apex-2.png",

        description: "Organising service records, maintenance schedules and technical support for diagnostic equipment.",

        sections: [

            {

                heading: "Maintain an equipment register",

                text: "Record each system's model, serial number, location, installation date and service provider information."

            },

            {

                heading: "Follow manufacturer documentation",

                text: "Maintenance schedules should be based on the applicable manufacturer guidance and the requirements of qualified service personnel."

            },

            {

                heading: "Coordinate maintenance visits",

                text: "Coordinate planned visits with departmental staff to manage equipment availability and appointment schedules."

            },

            {

                heading: "Keep service documentation",

                text: "Maintain records of inspections, replacement components, reported faults and completed work."

            },

            {

                heading: "Review service coverage",

                text: "Check contract renewal dates, exclusions, escalation contacts and any specific response commitments included in the written agreement."

            }

        ]

    },

    {

        id: 3,

        category: "Equipment",

        title: "A Guide to Refurbished Medical Imaging Equipment",

        image: "2025/11/Philips-Ingenia-1.5T.png",

        description: "Understand equipment history, documentation and the questions to ask before purchasing a refurbished system.",

        sections: [

            {

                heading: "Identify the exact equipment",

                text: "Ask for the manufacturer, model number, manufacturing year, serial number and installed software version."

            },

            {

                heading: "Request refurbishment records",

                text: "Ask which components were inspected, repaired or replaced. Request documentation describing the refurbishment scope."

            },

            {

                heading: "Review equipment photographs",

                text: "Request current photographs of the individual unit, including its main components and supplied accessories."

            },

            {

                heading: "Confirm acceptance requirements",

                text: "Agree on inspection and acceptance criteria with qualified personnel. Confirm which documents will be provided following installation."

            },

            {

                heading: "Understand the warranty",

                text: "Review coverage duration, excluded parts, labour charges and the procedure for reporting equipment faults."

            }

        ]

    },

    {

        id: 4,

        category: "Maintenance",

        title: "AMC vs CMC for Hospital Equipment",

        image: "2025/12/Philips-Azurion-3-2.png",

        description: "Compare maintenance agreements and understand the importance of written service coverage.",

        sections: [

            {

                heading: "What is an AMC?",

                text: "An annual maintenance contract defines the maintenance services supplied during an agreed period. Included visits and chargeable items vary between providers."

            },

            {

                heading: "What is a CMC?",

                text: "A comprehensive maintenance contract may include additional replacement components and labour. The term comprehensive does not automatically guarantee coverage for every component."

            },

            {

                heading: "Check exclusions",

                text: "Review exclusions for major equipment components, consumables, software, travel expenses and damage outside the contract terms."

            },

            {

                heading: "Compare response commitments",

                text: "Ask suppliers to define response times, working hours, escalation procedures and the process for obtaining replacement components."

            },

            {

                heading: "Choose a suitable agreement",

                text: "Compare the financial and operational implications of each proposal with your procurement and engineering teams."

            }

        ]

    },

    {

        id: 5,

        category: "Equipment",

        title: "Planning a Medical Imaging Equipment Installation",

        image: "2025/12/Siemens-Artis-One.png",

        description: "Key project planning questions for healthcare facilities preparing for equipment installation.",

        sections: [

            {

                heading: "Create a site planning checklist",

                text: "Collect the equipment installation drawings and technical requirements from the relevant manufacturer or authorised technical provider."

            },

            {

                heading: "Review delivery access",

                text: "Coordinate equipment delivery routes, available access points and installation scheduling with the facility management team."

            },

            {

                heading: "Confirm infrastructure responsibilities",

                text: "Identify which party is responsible for electrical work, cooling systems, structural preparation and applicable shielding requirements."

            },

            {

                heading: "Plan documentation",

                text: "Confirm the required permissions, installation records, acceptance reports and equipment handover documents with qualified professionals."

            },

            {

                heading: "Arrange handover",

                text: "Document included accessories, support contacts and service arrangements. Confirm the applicable training and maintenance requirements before operational use."

            }

        ]

    }

]

const blogGrid = document.getElementById("blogGrid")

const blogSearch = document.getElementById("blogSearch")

const blogFilters = document.querySelectorAll(".blog-filter")

const emptyBlog = document.getElementById("emptyBlog")

const resetBlogs = document.getElementById("resetBlogs")

const articleDialog = document.getElementById("articleDialog")

const articleContent = document.getElementById("articleContent")

const articleClose = document.getElementById("articleClose")

let selectedCategory = "All"

let lastArticleButton = null

function calculateReadingTime(article) {

    const words = article.sections
        .map(section => section.heading + " " + section.text)
        .join(" ")
        .split(/\s+/)
        .length

    return Math.max(1, Math.ceil(words / 200))

}

function renderArticles() {

    if (!blogGrid) return

    const searchValue = blogSearch.value.toLowerCase().trim()

    const filteredArticles = articles.filter(article => {

        const matchesCategory =
            selectedCategory === "All" ||
            article.category === selectedCategory

        const searchableText = [
            article.title,
            article.category,
            article.description,
            ...article.sections.map(section =>
                section.heading + " " + section.text
            )
        ].join(" ").toLowerCase()

        const matchesSearch = searchableText.includes(searchValue)

        return matchesCategory && matchesSearch

    })

    emptyBlog.hidden = filteredArticles.length !== 0

    blogGrid.innerHTML = filteredArticles.map((article, index) => `

        <article
            class="blog-card"
            style="animation-delay:${index * 0.07}s"
        >

            <button
                type="button"
                class="blog-image"
                data-article="${article.id}"
                aria-label="Read ${article.title}"
            >

                <img
                    src="${blogImagePath + article.image}"
                    alt="${article.title}"
                    loading="lazy"
                >

                <span class="blog-category">
                    ${article.category}
                </span>

            </button>

            <div class="blog-body">

                <div class="blog-meta">

                    <i class="fa-regular fa-clock"></i>

                    ${calculateReadingTime(article)} min read

                </div>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <button
                    type="button"
                    class="text-link"
                    data-article="${article.id}"
                >

                    Read Article

                    <i class="fa-solid fa-arrow-right"></i>

                </button>

            </div>

        </article>

    `).join("")

}

function updateBlogFilters(category) {

    selectedCategory = category

    blogFilters.forEach(button => {

        const active = button.dataset.category === category

        button.classList.toggle("active", active)

        button.setAttribute("aria-pressed", String(active))

    })

    renderArticles()

}

blogFilters.forEach(button => {

    button.addEventListener("click", () => {

        updateBlogFilters(button.dataset.category)

    })

})

blogSearch?.addEventListener("input", renderArticles)

resetBlogs?.addEventListener("click", () => {

    blogSearch.value = ""

    updateBlogFilters("All")

})

function openArticle(id) {

    const article = articles.find(item => item.id === id)

    if (!article || !articleDialog) return

    articleContent.innerHTML = `

        <img
            class="article-photo"
            src="${blogImagePath + article.image}"
            alt="${article.title}"
        >

        <div class="article-body">

            <div class="section-label">
                ${article.category}
            </div>

            <h2 id="articleTitle">
                ${article.title}
            </h2>

            <div class="blog-meta">

                <i class="fa-regular fa-clock"></i>

                ${calculateReadingTime(article)} min read

            </div>

            <p>${article.description}</p>

            ${article.sections.map(section => `

                <h3>${section.heading}</h3>

                <p>${section.text}</p>

            `).join("")}

            <a href="contact.html#enquiry" class="primary-btn">

                Contact Our Team

                <i class="fa-solid fa-arrow-right"></i>

            </a>

        </div>

    `

    if (!articleDialog.open) {
        articleDialog.showModal()
    }

    articleDialog.scrollTop = 0

    document.body.classList.add("article-open")

    articleClose.focus({ preventScroll: true })

}

document.addEventListener("click", event => {

    const button = event.target.closest("[data-article]")

    if (!button) return

    lastArticleButton = button

    openArticle(Number(button.dataset.article))

})

articleClose?.addEventListener("click", () => {
    articleDialog.close()
})

articleDialog?.addEventListener("click", event => {

    if (event.target !== articleDialog) return

    const rect = articleDialog.getBoundingClientRect()

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {
        articleDialog.close()
    }

})

articleDialog?.addEventListener("close", () => {

    document.body.classList.remove("article-open")

    lastArticleButton?.focus({ preventScroll: true })

})

document.addEventListener("error", event => {

    const image = event.target

    if (image.tagName !== "IMG") return

    if (image.id === "brandImage") return

    if (image.classList.contains("banner-image")) {

        image.hidden = true

        return

    }

    image.hidden = true

    const fallback = document.createElement("span")

    fallback.textContent = "Equipment image unavailable"

    fallback.style.display = "grid"

    fallback.style.placeItems = "center"

    fallback.style.minHeight = "180px"

    fallback.style.padding = "20px"

    fallback.style.color = "#587184"

    fallback.style.fontSize = "14px"

    image.after(fallback)

}, true)

renderArticles()