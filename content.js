(function () {
  let asc = true;

  function bind() {
    const headerCells = document.querySelectorAll("thead th");
    const infoHeader = [...headerCells].find(
      (cell) => cell.textContent.trim() === "Information",
    );
    if (!infoHeader) return;

    infoHeader.onclick = () => {
      sort(infoHeader.closest("table"), asc);
      asc = !asc;
    };
  }

  function sort(table, ascending) {
    const tbody = table.querySelector("tbody");
    if (!tbody) return;

    const headerCells = [...table.querySelectorAll("thead th")];
    const infoIndex = headerCells.findIndex((cell) =>
      cell.textContent.trim().includes("Information"),
    );
    if (infoIndex === -1) return;

    const rows = [...tbody.querySelectorAll("tr")];
    rows.sort((a, b) => {
      const ca = a.children[infoIndex];
      const cb = b.children[infoIndex];
      if (!ca || !cb) return 0;

      const ta = ca.textContent.trim().toLowerCase();
      const tb = cb.textContent.trim().toLowerCase();

      return ascending ? ta.localeCompare(tb) : tb.localeCompare(ta);
    });

    rows.forEach((r) => tbody.appendChild(r));
  }

  const observer = new MutationObserver(bind);
  observer.observe(document.body, { childList: true, subtree: true });

  bind();
})();
