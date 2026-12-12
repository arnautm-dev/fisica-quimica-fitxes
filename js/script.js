// Cerca i filtra les fitxes de la pàgina principal.
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector("#search-input");
    const topicFilter = document.querySelector("#topic-filter");
    const cards = [...document.querySelectorAll(".resource-card")];
    const visibleCount = document.querySelector("#visible-count");
    const emptyState = document.querySelector("#empty-state");

    function filterCards() {
        const query = (searchInput?.value || "").trim().toLocaleLowerCase("ca");
        const topic = topicFilter?.value || "all";
        let visible = 0;

        cards.forEach((card) => {
            const text = (card.dataset.search || card.textContent).toLocaleLowerCase("ca");
            const matchesQuery = text.includes(query);
            const matchesTopic = topic === "all" || card.dataset.topic === topic;
            const show = matchesQuery && matchesTopic;

            card.hidden = !show;
            if (show) visible += 1;
        });

        if (visibleCount) visibleCount.textContent = visible;
        if (emptyState) emptyState.hidden = visible !== 0;
    }

    searchInput?.addEventListener("input", filterCards);
    topicFilter?.addEventListener("change", filterCards);

    // Controls per obrir i tancar totes les activitats dels solucionaris.
    const activities = [...document.querySelectorAll(".solution-shell details")];
    const openAll = document.querySelector("#openAll");
    const closeAll = document.querySelector("#closeAll");
    const count = document.querySelector("#count");

    function updateOpenCount() {
        if (!count) return;
        const opened = activities.filter((item) => item.open).length;
        count.textContent = `${opened} de ${activities.length} activitats obertes`;
    }

    openAll?.addEventListener("click", () => {
        activities.forEach((item) => { item.open = true; });
        updateOpenCount();
    });

    closeAll?.addEventListener("click", () => {
        activities.forEach((item) => { item.open = false; });
        updateOpenCount();
    });

    activities.forEach((item) => item.addEventListener("toggle", updateOpenCount));
    updateOpenCount();
});
