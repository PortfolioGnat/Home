// ========================================
// ACTIVE SIDEBAR NAVIGATION
// ========================================

const navigationLinks = document.querySelectorAll(
    "nav.sidebar a[href^='#']"
);

const navigationSections = Array.from(navigationLinks)
    .map(link => {
        const targetId = link.getAttribute("href").slice(1);
        return document.getElementById(targetId);
    })
    .filter(section => section !== null);

// ========================================
// HIGHLIGHT THE ACTIVE LINK
// ========================================

function setActiveLink(sectionId) {

    navigationLinks.forEach(link => {

        const linkId = link.getAttribute("href").slice(1);

        if (linkId === sectionId) {

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.classList.remove("active");
            link.removeAttribute("aria-current");

        }

    });

}

// ========================================
// DETERMINE THE CURRENT SECTION
// ========================================

function updateActiveLink() {

    const marker = window.innerHeight * 0.30;

    let currentSection = navigationSections[0];

    navigationSections.forEach(section => {

        const position = section.getBoundingClientRect().top;

        if (position <= marker) {
            currentSection = section;
        }

    });

    if (currentSection) {
        setActiveLink(currentSection.id);
    }

}

// ========================================
// SCROLL EVENT
// ========================================

let scrollScheduled = false;

window.addEventListener("scroll", () => {

    if (!scrollScheduled) {

        window.requestAnimationFrame(() => {

            updateActiveLink();

            scrollScheduled = false;

        });

        scrollScheduled = true;

    }

}, { passive: true });

// ========================================
// SIDEBAR CLICK EVENT
// ========================================

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        const sectionId = link.getAttribute("href").slice(1);

        setActiveLink(sectionId);

    });

});

// ========================================
// INITIALIZE NAVIGATION
// ========================================

window.addEventListener("load", updateActiveLink);

window.addEventListener("hashchange", updateActiveLink);

updateActiveLink();
