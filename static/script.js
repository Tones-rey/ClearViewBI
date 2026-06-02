const animatedElements = document.querySelectorAll(
    ".card, .hero-text, .hero-card, .dashboard-item"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

animatedElements.forEach(element => {
    element.classList.add("hidden");
    observer.observe(element);
});