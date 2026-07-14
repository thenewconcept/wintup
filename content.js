(function () {
  'use strict';


  const BUTTON_ID = 'wintup-show-all-btn';
  const BUTTON_TEXT = 'Visa alla';
  const ROWS_PER_PAGE = '2000';
  const BLUE_COLOR = '#1976d2';
  const BLUE_HOVER = '#1565c0';

  const BUTTON_STYLES = {
    marginLeft: '5px',
    padding: '3px 16px',
    backgroundColor: BLUE_COLOR,
    color: 'white',
    border: '2px solid #33bbff',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '12px',
    transition: 'background-color 0.2s',
  };


  let sortAscending = true;

  function initTableSorting() {
    const infoHeader = Array.from(document.querySelectorAll('thead th')).find(
      (cell) => cell.textContent.trim() === 'Information'
    );
    if (!infoHeader) return;

    infoHeader.onclick = () => {
      sortTableByInformationColumn(infoHeader.closest('table'), sortAscending);
      sortAscending = !sortAscending;
    };
  }

  function sortTableByInformationColumn(table, ascending) {
    const tbody = table.querySelector('tbody');
    if (!tbody) return;

    const headerCells = Array.from(table.querySelectorAll('thead th'));
    const infoIndex = headerCells.findIndex((cell) =>
      cell.textContent.trim().includes('Information')
    );
    if (infoIndex === -1) return;

    const rows = Array.from(tbody.querySelectorAll('tr'));
    rows.sort((a, b) => {
      const cellA = a.children[infoIndex];
      const cellB = b.children[infoIndex];
      if (!cellA || !cellB) return 0;

      const textA = cellA.textContent.trim().toLowerCase();
      const textB = cellB.textContent.trim().toLowerCase();
      return ascending ? textA.localeCompare(textB) : textB.localeCompare(textA);
    });

    rows.forEach((row) => tbody.appendChild(row));
  }


  function addShowAllButton() {
    if (document.getElementById(BUTTON_ID)) return;

    const rensaFilterButton = findRensaFilterButton();
    if (!rensaFilterButton) return;

    const button = createShowAllButton(rensaFilterButton);
    insertAfter(rensaFilterButton, button);
  }

  function findRensaFilterButton() {
    const normalizedText = (text) => text.trim().toLowerCase();
    return Array.from(document.querySelectorAll('button')).find((btn) => {
      const text = normalizedText(btn.textContent || '');
      return text === 'rensa filter' || (text.includes('rensa') && text.includes('filter'));
    });
  }

  function createShowAllButton(referenceButton) {
    const button = document.createElement('button');
    button.id = BUTTON_ID;
    button.textContent = BUTTON_TEXT;
    button.className = referenceButton.className;
    Object.assign(button.style, BUTTON_STYLES);

    setupButtonEvents(button);
    return button;
  }

  function setupButtonEvents(button) {
    button.addEventListener('mouseenter', () => {
      button.style.backgroundColor = BLUE_HOVER;
    });
    button.addEventListener('mouseleave', () => {
      button.style.backgroundColor = BLUE_COLOR;
    });
    button.addEventListener('click', handleShowAllClick);
  }

  function handleShowAllClick(e) {
    e.preventDefault();
    e.stopPropagation();
    const url = new URL(window.location.href);
    url.searchParams.set('todoList_rowsPerPage', ROWS_PER_PAGE);
    window.location.href = url.toString();
  }

  function insertAfter(target, element) {
    const parent = target.parentElement;
    parent.insertBefore(element, target.nextSibling);
  }


  function init() {
    initTableSorting();
    addShowAllButton();
  }

  const observer = new MutationObserver(init);
  observer.observe(document.body, { childList: true, subtree: true });
  init();
})();
