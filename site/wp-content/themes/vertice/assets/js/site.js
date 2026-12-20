(() => {
  "use strict";

  const year = document.querySelector("[data-vertice-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const filterButtons = [...document.querySelectorAll("[data-project-filter]")];
  const cards = [...document.querySelectorAll(".vertice-project-grid--archive .wp-block-post")];
  const status = document.querySelector("[data-filter-status]");

  if (!filterButtons.length || !cards.length) return;

  const categoryFromCard = (card) => {
    const links = [...card.querySelectorAll('.wp-block-post-terms a[href*="/categoria-projeto/"]')];
    return links.map((link) => {
      try { return new URL(link.href, window.location.href).pathname.toLowerCase(); }
      catch { return ""; }
    }).join(" ");
  };

  const applyFilter = (filter) => {
    let visible = 0;
    cards.forEach((card) => {
      const categories = categoryFromCard(card);
      const show = "all" === filter || categories.includes(`/${filter}/`);
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.projectFilter === filter)));
    if (status) status.textContent = `${visible} ${visible === 1 ? "projeto exibido" : "projetos exibidos"}.`;
  };

  filterButtons.forEach((button) => button.addEventListener("click", () => applyFilter(button.dataset.projectFilter || "all")));
})();
