document.addEventListener("DOMContentLoaded", function () {

    // 1. Update copyright year automatically
    const copyright = document.querySelector(".copyright");

    if (copyright) {
        const currentYear = new Date().getFullYear();

        if (!copyright.textContent.includes(currentYear)) {
            copyright.innerHTML += ` ${currentYear}`;
        }
    }


    // 2. Active navigation link while scrolling
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navmenu a");

    function updateActiveLink() {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();


    // 3. Animate skill progress bars
    const skillsSection = document.querySelector("#skills");
    const progressBars = document.querySelectorAll(".progress-bar");

    if (skillsSection && progressBars.length > 0) {

        const skillObserver = new IntersectionObserver(function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    progressBars.forEach(bar => {
                        const percentage = bar.getAttribute("aria-valuenow");

                        if (percentage) {
                            bar.style.width = percentage + "%";
                        }
                    });

                    skillObserver.unobserve(skillsSection);
                }

            });

        }, {
            threshold: 0.3
        });

        skillObserver.observe(skillsSection);
    }


    // 4. Close mobile menu after clicking a navigation link
    const mobileLinks = document.querySelectorAll(".navmenu a");

    mobileLinks.forEach(link => {

        link.addEventListener("click", function () {

            if (window.innerWidth < 1200) {
                document.body.classList.remove("mobile-nav-active");

                const toggle = document.querySelector(".mobile-nav-toggle");

                if (toggle) {
                    toggle.classList.remove("bi-x");
                    toggle.classList.add("bi-list");
                }
            }

        });

    });


    // 5. Contact form validation
    const contactForm = document.querySelector("#contact form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            const name = contactForm.querySelector('[name="name"]');
            const email = contactForm.querySelector('[name="email"]');
            const message = contactForm.querySelector('[name="message"]');

            if (
                !name || !email || !message ||
                !name.value.trim() ||
                !email.value.trim() ||
                !message.value.trim()
            ) {
                event.preventDefault();
                alert("Please fill in all required fields.");
                return;
            }

            // Do not use fetch here.
            // Normal HTML POST submission is required for FormSubmit.
        });

    }

});