javascript
// GOLU MASALE - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

    // Update copyright year automatically
    const copyright = document.querySelector(".copyright");

    if (copyright) {
        copyright.innerHTML =
            `© ${new Date().getFullYear()} GOLU MASALE. All Rights Reserved.`;
    }

});