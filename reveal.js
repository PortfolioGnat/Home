document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("main section");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Show everything immediately if reduced motion is enabled
    if (prefersReducedMotion) {
        sections.forEach(section => {
            section.classList.add("is-visible");
        });

        return;
    }

    // Enable the existing CSS reveal animation
    document.documentElement.classList.add("reveal-ready");

    // Browser fallback
    if (!("IntersectionObserver" in window)) {
        sections.forEach(section => {
            section.classList.add("is-visible");
        });

        return;
    }

    // Observe sections as they enter and leave the screen
    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    // Fade in when scrolling into view
                    entry.target.classList.add("is-visible");

                } else {

                    // Fade out when scrolling away
                    entry.target.classList.remove("is-visible");

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    // Observe every section
    sections.forEach(section => {
        observer.observe(section);
    });

});
