
// Afficher automatiquement l'année actuelle
document.getElementById("year").textContent =
    new Date().getFullYear();

// Animation d'apparition des cartes au défilement
const cards = document.querySelectorAll(".chapter-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

cards.forEach((card) => {
    observer.observe(card);
});
