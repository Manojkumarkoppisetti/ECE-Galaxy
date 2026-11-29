document.addEventListener("DOMContentLoaded", () => {
  const items = window.ECE_DATA?.definitions || [];
  const gridEl = document.getElementById("definitionsGrid");
  const searchInput = document.getElementById("defSearchInput");
  const pillsContainer = document.getElementById("defSubjectPills");
  const countBadge = document.getElementById("defCountBadge");

  if (!gridEl) return;

  let activeSubject = "All";
  let searchQuery = "";

  function renderDefinitions() {
    const q = searchQuery.trim().toLowerCase();

    const filtered = items.filter((item) => {
      const matchesSubject = activeSubject === "All" || item.subject === activeSubject;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.principle.toLowerCase().includes(q) ||
        item.application.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q);
      return matchesSubject && matchesQuery;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Definition" : "Definitions"}`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          No definitions match your current filter. Try clearing the search query or selecting another subject.
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (item) => `
          <article class="catalog-card">
            <div>
              <div class="card-meta-row">
                <span class="mono subject-badge">${item.subject}</span>
                <span class="mono subtag-text">${item.tag}</span>
              </div>
              <h2 style="margin-top: 0.75rem;">${item.term}</h2>
            </div>

            <p class="def-body">${item.definition}</p>

            <div class="def-detail">
              <strong>Principle:</strong> ${item.principle}
            </div>
            <div class="def-detail">
              <strong>Applications:</strong> ${item.application}
            </div>
          </article>
        `
      )
      .join("");
  }

  pillsContainer?.addEventListener("click", (e) => {
    const pill = e.target.closest(".subject-pill");
    if (!pill) return;
    pillsContainer.querySelectorAll(".subject-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeSubject = pill.getAttribute("data-subject") || "All";
    renderDefinitions();
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderDefinitions();
  });

  renderDefinitions();
});
