
/* MAIN JS*/

document.addEventListener("DOMContentLoaded", function () {


/* MOBILE HAMBURGER MENU */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });
}


    /* 1. SMOOTH SCROLLING */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* 2. ACTIVE NAVIGATION */

    const navLinks = document.querySelectorAll(
        ".nav-menu a, .apply-nav-menu a"
    );

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });


    /* 3. APPLICATION FORM VALIDATION */

    const applicationForm = document.getElementById(
        "applicationForm"
    );

    if (applicationForm) {

        applicationForm.addEventListener("submit", function (e) {

            e.preventDefault();

            // Get form values

            const fullName = document.getElementById("fullName").value.trim();

            const gender = document.getElementById("gender").value;

            const email = document.getElementById("email").value.trim();

            const phone = document.getElementById("phone").value.trim();

            const institution = document.getElementById("institution").value;

            const course = document.getElementById("course").value;

            const parentPhone = document.getElementById("parentPhone").value.trim();


            // Check empty fields

            if (
                !fullName ||
                !gender ||
                !email ||
                !phone ||
                !institution ||
                !course ||
                !parentPhone
            ) {

                alert("Please fill in all required fields.");

                return;

            }


            // Phone number validation

            const phonePattern = /^\+?[0-9\s()-]{10,20}$/;

            if (!phonePattern.test(phone) ||
                phone.replace(/\D/g, "").length < 10 ||
                phone.replace(/\D/g, "").length > 15) {

                alert("Please enter a valid phone number.");

                return;

            }


            // Parents phone validation

            if (!phonePattern.test(parentPhone) ||
                parentPhone.replace(/\D/g, "").length < 10 ||
                parentPhone.replace(/\D/g, "").length > 15) {

                alert("Please enter a valid parents contact number.");

                return;

            }


            // Email validation

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }


            // Validation passed

            alert(
                "Your application details are valid! Email submission will be enabled after connecting Web3Forms."
            );

        });

    }


    /* 4. PREVENT EMPTY FORM SUBMISSION */

    const formInputs = document.querySelectorAll(
        ".student-application-form input, .student-application-form select"
    );

    formInputs.forEach(input => {

        input.addEventListener("input", function () {

            this.classList.remove("input-error");

        });

    });


    /* 5. FOOTER YEAR */

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* 6. BUG REPORT FORM SUBMISSION */

    const bugReportForm = document.getElementById("bug-report-form");

    if (bugReportForm) {

        bugReportForm.addEventListener("submit", async function (e) {

            e.preventDefault();

            const button = bugReportForm.querySelector(
                'button[type="submit"]'
            );

            const originalText = button.innerHTML;

            button.disabled = true;
            button.innerHTML = "Submitting...";

            try {

                const response = await fetch(
                    "https://api.web3forms.com/submit",
                    {
                        method: "POST",
                        body: new FormData(bugReportForm),
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );

                const result = await response.json();

                if (response.ok && result.success) {

                    window.location.replace(
                        "https://novaseat.in/contact.html"
                    );

                } else {

                    alert(result.message || "Submission failed. Please try again.");

                    button.disabled = false;
                    button.innerHTML = originalText;

                }

            } catch (error) {

                alert("Something went wrong. Please try again.");

                button.disabled = false;
                button.innerHTML = originalText;

            }

        });

    }


});
