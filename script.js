const nav = document.querySelector("[data-nav]");
const filters = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-category]");

const syncNav = () => {
  nav.classList.toggle("scrolled", window.scrollY > 18);
};

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filters.forEach((item) => item.classList.toggle("active", item === button));
    cards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !isVisible);
    });
  });
});

window.addEventListener("scroll", syncNav, { passive: true });
syncNav();
