(function () {
    const navToggle = document.getElementById("navToggle");
    const nav = document.getElementById("siteNav");

    const openSampleReportBtn = document.getElementById("openSampleReport");
    const reportModal = document.getElementById("reportModal");

    const contactForm = document.getElementById("contactForm");
    const formNote = document.getElementById("formNote");

    // Mobile nav
    function setNavOpen(isOpen) {
        if (!nav || !navToggle) return;
        nav.classList.toggle("is-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    if (navToggle && nav) {
        navToggle.addEventListener("click", () => {
            const isOpen = nav.classList.contains("is-open");
            setNavOpen(!isOpen);
        });

        // Close nav on link click (mobile)
        nav.addEventListener("click", (e) => {
            const target = e.target;
            if (target && target.tagName === "A") {
                setNavOpen(false);
            }
        });

        // Close nav on outside click
        document.addEventListener("click", (e) => {
            if (window.innerWidth > 820) return;
            const clickedInsideNav = nav.contains(e.target);
            const clickedToggle = navToggle.contains(e.target);
            if (!clickedInsideNav && !clickedToggle) setNavOpen(false);
        });

        // Close on resize to desktop
        window.addEventListener("resize", () => {
            if (window.innerWidth > 820) setNavOpen(false);
        });
    }

    // Modal helpers
    function openModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.add("is-open");
        modalEl.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.remove("is-open");
        modalEl.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    if (openSampleReportBtn && reportModal) {
        openSampleReportBtn.addEventListener("click", () => openModal(reportModal));

        reportModal.addEventListener("click", (e) => {
            const close = e.target && e.target.getAttribute("data-close") === "true";
            if (close) closeModal(reportModal);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeModal(reportModal);
        });
    }


})();
