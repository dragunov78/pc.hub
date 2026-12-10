// PC HUB: mobile navigation and component search/filter.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Закрити меню" : "Відкрити меню");
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const grid = document.querySelector("#componentGrid");
  if (grid) {
    const cards = [...grid.querySelectorAll(".component-card")];
    const search = document.querySelector("#componentSearch");
    const filters = [...document.querySelectorAll(".filter-btn")];
    const emptyState = document.querySelector("#emptyState");
    let activeFilter = "all";

    function updateCards() {
      const query = (search?.value || "").trim().toLocaleLowerCase("uk");
      let visible = 0;
      cards.forEach(card => {
        const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
        const haystack = (card.dataset.search + " " + card.textContent).toLocaleLowerCase("uk");
        const matchesSearch = !query || haystack.includes(query);
        const show = matchesFilter && matchesSearch;
        card.hidden = !show;
        if (show) visible++;
      });
      if (emptyState) emptyState.hidden = visible !== 0;
    }

    filters.forEach(button => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filters.forEach(item => item.classList.toggle("active", item === button));
        updateCards();
      });
    });
    search?.addEventListener("input", updateCards);
  }
});
