// ========================================
// SCROLL-REVEAL ANIMATION
// ========================================

const sections = document.querySelectorAll("main section");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// If reduced motion is enabled, show everything immediately
if (prefersReducedMotion) {
    sections.forEach(section => {
        section.classList.add("is-visible");
    });
} else if ("IntersectionObserver" in window) {

    // Enable the reveal styling
    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    // Stop observing after the section appears
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    // Observe each content section
    sections.forEach(section => {
        observer.observe(section);
    });

} else {
    // Fallback for browsers without IntersectionObserver
    sections.forEach(section => {
        section.classList.add("is-visible");
    });
}
