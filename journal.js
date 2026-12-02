const journalResults = document.getElementById('journal-results');
const journalCards = [...journalResults.children];
const journalSearch = document.getElementById('journal-search');
const journalCategory = document.getElementById('journal-category');
const journalSort = document.getElementById('journal-sort');
const journalEmpty = document.getElementById('journal-empty');
for (const category of [...new Set(journalCards.map(card => card.dataset.category))].sort()) {
  const option = element('option', '', category);
  option.value = category;
  journalCategory.append(option);
}
function updateJournal() {
  const query = journalSearch.value.trim().toLowerCase();
  const ordered = [...journalCards].sort((a,b) => journalSort.value === 'oldest'
    ? a.dataset.date.localeCompare(b.dataset.date) : b.dataset.date.localeCompare(a.dataset.date));
  let matches = 0;
  for (const card of ordered) {
    card.hidden = Boolean((journalCategory.value && journalCategory.value !== card.dataset.category) ||
      ![card.textContent, card.dataset.tags].join(' ').toLowerCase().includes(query));
    if (!card.hidden) matches++;
  }
  journalResults.replaceChildren(...ordered);
  journalEmpty.hidden = matches > 0;
  journalEmpty.textContent = journalCards.length ? t('Tidak ada artikel yang cocok.') : t('Belum ada artikel.');
}
document.getElementById('journal-controls').hidden = !journalCards.length;
journalSearch.oninput = journalCategory.onchange = journalSort.onchange = updateJournal;
document.addEventListener('portfolio-language', updateJournal);
updateJournal();
