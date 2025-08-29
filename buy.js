document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("hamburger");
    const menu = document.getElementById("mobileMenu");

    btn.addEventListener("click", () => {
        menu.classList.toggle("active");
    });
});