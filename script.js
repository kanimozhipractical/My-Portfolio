

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";

    document.body.classList.toggle("menu-open", isOpen);
});


// Navigation link scroll fix
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(link => {
    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.pushState(null, "", targetId);
        }

        // Close mobile menu
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
        document.body.classList.remove("menu-open");
    });
});


// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

