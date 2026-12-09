
/* =========================================
   MAISON ÉTOILE
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. SELECT ELEMENTS
    // =====================================

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");
    const reservationForm = document.getElementById("reservation-form");
    const formMessage = document.getElementById("form-message");
    const currentYear = document.getElementById("current-year");


    // =====================================
    // 2. DYNAMIC FOOTER YEAR
    // =====================================

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    function closeMobileMenu() {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = menuToggle.classList.toggle("active");

            navMenu.classList.toggle("active", isOpen);
            document.body.classList.toggle("menu-open", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a navigation link
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });

        // Close menu when clicking outside
        document.addEventListener("click", event => {

            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (
                navMenu.classList.contains("active") &&
                !clickedInsideMenu &&
                !clickedToggle
            ) {
                closeMobileMenu();
            }

        });

        // Close menu with Escape key
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });

        // Reset mobile navigation when returning to desktop
        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMobileMenu();
            }

        });

    }


    // =====================================
    // 4. STICKY HEADER
    // =====================================

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    // =====================================
    // 5. ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === `#${currentSection}`
            ) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    // =====================================
    // 6. MENU CATEGORY FILTER
    // =====================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active filter button
            filterButtons.forEach(filter => {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            // Filter menu cards
            menuCards.forEach(card => {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory;

                card.classList.toggle("hide", !shouldShow);

            });

        });

    });


    // =====================================
    // 7. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".about-image, .about-content, .menu-card, " +
        ".special-content, .special-image, .review-card, " +
        ".reservation-content, .reservation-form, " +
        ".contact-item"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 8. RESERVATION DATE RESTRICTION
    // =====================================

    const dateInput = document.getElementById("guest-date");

    if (dateInput) {

        // Use local date rather than UTC
        const today = new Date();

        const localToday = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        dateInput.min = localToday;

    }


    // =====================================
    // 9. RESERVATION FORM VALIDATION
    // =====================================

    if (reservationForm && formMessage) {

        reservationForm.addEventListener("submit", event => {

            event.preventDefault();

            // Read form values
            const name = document
                .getElementById("guest-name")
                .value.trim();

            const email = document
                .getElementById("guest-email")
                .value.trim();

            const date = document
                .getElementById("guest-date")
                .value;

            const time = document
                .getElementById("guest-time")
                .value;

            const guests = document
                .getElementById("guest-count")
                .value;

            const message = document
                .getElementById("guest-message")
                .value.trim();


            // Clear previous messages
            formMessage.textContent = "";
            formMessage.className = "form-message";


            // Validate name
            if (name.length < 2 || name.length > 80) {

                showFormMessage(
                    "Please enter a valid name (2–80 characters).",
                    "error"
                );

                return;

            }


            // Validate email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showFormMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            // Validate date
            if (!date || date < localToday) {

                showFormMessage(
                    "Please select today or a future date.",
                    "error"
                );

                return;

            }


            // Validate time
            if (!time) {

                showFormMessage(
                    "Please select your reservation time.",
                    "error"
                );

                return;

            }


            // Validate number of guests
            if (!guests || Number(guests) < 1 || Number(guests) > 8) {

                showFormMessage(
                    "Please select between 1 and 8 guests.",
                    "error"
                );

                return;

            }


            // Validate special request length
            if (message.length > 500) {

                showFormMessage(
                    "Special requests cannot exceed 500 characters.",
                    "error"
                );

                return;

            }


            // Prepare reservation data
            const reservationData = {
                name: name,
                email: email,
                date: date,
                time: time,
                guests: Number(guests),
                message: message
            };


            // Display reservation confirmation
            showFormMessage(
                `Thank you, ${reservationData.name}! ` +
                `Your reservation request for ` +
                `${reservationData.guests} guest(s) on ` +
                `${reservationData.date} at ${reservationData.time} ` +
                `has been received in this demo.`,
                "success"
            );


            // Reset form after successful demo submission
            reservationForm.reset();

            // Restore minimum date
            if (dateInput) {
                dateInput.min = localToday;
            }

        });

    }


    // =====================================
    // 10. FORM MESSAGE HELPER
    // =====================================

    function showFormMessage(message, type) {

        if (!formMessage) return;

        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;

    }


    // =====================================
    // 11. INITIALIZATION
    // =====================================

    console.log(
        "Maison Étoile website initialized successfully!"
    );

});
