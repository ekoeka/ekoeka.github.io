function tags(value) { const box = element('div', 'tag-container'); renderTags(box, value); return box; }
function logo(value) {
  const url = safeURL(value && (/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : 'https://' + value));
  if (!url) return element('span');
  const img = element('img', 'logo-instansi'); img.alt = ''; img.loading = 'lazy'; img.addEventListener('error', () => img.remove()); img.src = /\.(png|jpe?g|svg|webp)(\?|$)/i.test(url) ? url : 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(new URL(url).hostname) + '&sz=128'; return img;
}
function external(value, label) { const url = safeURL(value); if (!url) return element('span'); const a = element('a', '', label); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
function render(type, c, index, uniqueTitle = true) {
  let n;
  if (type === 'projects') { n = element('div', 'kartu-proyek'); n.append(element('h3','',c[0]), element('span','',c[5] ? '📅 ' + c[5] : ''), element('p','',c[1]), tags(c[6])); const a = element('a','tombol-buka','Lihat Detail'); a.href = uniqueTitle ? 'detail.html?project=' + encodeURIComponent(c[0]) : 'detail.html?id=' + index + '&title=' + encodeURIComponent(c[0]); n.append(a); }
  if (type === 'skills') {
    n = element('div', 'skill-card');
    const icon = element('i', /^[a-zA-Z0-9-]+(?: +[a-zA-Z0-9-]+)*$/.test(c[3] || '') ? c[3] : 'fa-solid fa-code');
    icon.setAttribute('aria-hidden', 'true');
    const holder = element('span', 'skill-icon');
    holder.append(icon);
    n.append(holder, element('span', 'skill-name', c[1]));
  }
  if (type === 'education' || type === 'courses') { n = element('div', type === 'courses' ? 'item-course' : 'timeline-item'); const content = element('div'); if (type === 'education') { content.append(element('small','',c[0]),element('br'),element('b','',c[1]),element('br'),element('span','',c[2])); n.append(logo(c[3]),content); } else if (type === 'courses') { content.append(element('b','',c[0]),element('br'),element('span','',c[1])); n.append(logo(c[2]),content); } }
  if (type === 'achievements') { n = element('div','timeline-item'); n.append(element('b','',c[0]),element('br'),element('small','',`${c[1] || ''} (${c[2] || ''})`),element('br'),external(c[3],'Lihat Bukti ↗')); }
  return n;
}
// Only reorder rows already present in the sheet; unknown projects retain their order.
function projectPriority(title) {
  const name = title.toLowerCase();
  const patterns = [/smart[\s_-]*plant/, /solar[\s_-]*tracker/, /cnn[\s_-]*fpga/, /esp32[\s_-]*s3[\s_-]*cam/, /cursed[\s_-]*signal/, /linux|virtualization|virtualisasi|server/];
  const rank = patterns.findIndex(pattern => pattern.test(name));
  return rank < 0 ? patterns.length : rank;
}
function renderExperience(row, header) {
  const live = ['posisi', 'instansi', 'tahun', 'deskripsi'].every((name, i) => header[i]?.trim().toLowerCase() === name);
  const extra = optionalColumns(header, live ? 4 : 5);
  const details = element('details', 'timeline-item disclosure');
  const summary = element('summary');
  const heading = element('span', 'disclosure-heading');
  heading.append(element('b', '', row[0]));
  if (live && row[1]) heading.append(element('span', '', row[1]));
  const period = row[live ? 2 : 1];
  if (period) heading.append(element('small', '', period));
  const chevron = element('span', 'disclosure-chevron', '⌄');
  chevron.setAttribute('aria-hidden', 'true');
  summary.append(logo(extra(row, 'Logo') || (live ? '' : row[4])), heading, chevron);
  const body = element('div', 'disclosure-body');
  const content = live ? [row[3]] : row.slice(2, 4);
  content.filter(value => value?.trim()).forEach(value => body.append(element('p', '', value)));
  for (const [name, label] of [['Responsibilities', 'Tanggung jawab'], ['Technologies', 'Teknologi'], ['Contributions', 'Kontribusi'], ['Achievements', 'Pencapaian']]) {
    const value = extra(row, name);
    if (value) body.append(element('strong', '', label), element('p', '', value));
  }
  const reference = safeURL(extra(row, 'Reference URL'));
  if (reference) body.append(external(reference, 'Lihat referensi'));
  details.append(summary, body);
  return details;
}

let disposeMarquee = () => {};
function mountSkills(track, rows) {
  const original = skillGroups(rows);
  track.append(original);
  const viewport = document.getElementById('skills-viewport');
  const button = document.getElementById('skills-toggle');
  if (typeof ResizeObserver === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let copies = [];
  let paused = false;
  function update() {
    const width = original.getBoundingClientRect().width;
    const viewportWidth = viewport.clientWidth;
    const animate = !reduced.matches && width > 0 && viewportWidth > 0;
    const count = animate ? Math.ceil(viewportWidth / width) : 0;
    while (copies.length > count) copies.pop().remove();
    while (copies.length < count) {
      const copy = original.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copies.push(copy);
      track.append(copy);
    }
    track.style.setProperty('--skill-distance', `-${width}px`);
    track.style.setProperty('--skill-duration', `${width / 38}s`);
    viewport.classList.toggle('marquee-active', animate);
    button.hidden = !animate;
  }
  const observer = new ResizeObserver(update);
  observer.observe(original);
  observer.observe(viewport);
  reduced.addEventListener('change', update);
  button.onclick = () => {
    paused = !paused;
    track.classList.toggle('marquee-paused', paused);
    button.textContent = paused ? 'Lanjutkan animasi' : 'Jeda animasi';
  };
  update();
  disposeMarquee = () => {
    observer.disconnect();
    reduced.removeEventListener('change', update);
    button.onclick = null;
    button.hidden = true;
    viewport.classList.remove('marquee-active');
    track.classList.remove('marquee-paused');
  };
}
function skillGroups(rows) {
  const collection = element('div', 'skill-group-set');
  const groups = new Map();
  for (const {row} of rows) {
    const category = (row[0] || '').trim() || 'Lainnya';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(row);
  }
  for (const [category, skills] of groups) {
    const group = element('section', 'skill-group');
    group.append(element('h3', 'skill-group-title', category));
    const cards = element('div', 'skill-group-cards');
    skills.forEach(row => cards.append(render('skills', row)));
    group.append(cards);
    collection.append(group);
  }
  return collection;
}
async function load(type, id) {
  const node = document.getElementById(id);
  if (type === 'skills') disposeMarquee();
  node.textContent = 'Memuat...';
  try {
    const {header, rows} = await fetchSheet(sheetURL(type));
    const valid = rows.map((row, index) => ({row, index})).filter(({row}) => validRow(type, row));
    if (type === 'projects') valid.sort((a, b) => projectPriority(a.row[0]) - projectPriority(b.row[0]) || a.index - b.index);
    node.replaceChildren();
    if (!valid.length) { node.textContent = 'Belum ada data.'; return; }
    if (type === 'skills') {
      mountSkills(node, valid);
    } else if (type === 'experience') {
      for (const {row} of valid) node.append(renderExperience(row, header));
    } else {
      for (const {row, index} of valid) node.append(render(type, row, index, type !== 'projects' || projectByTitle(row[0], rows) === index));
    }
  } catch (_) { showRetry(node, () => load(type, id)); }
}
[['projects','wadah-proyek'],['skills','wadah-skill'],['education','wadah-pendidikan'],['courses','wadah-course'],['experience','wadah-experience'],['achievements','wadah-achievement']].forEach(([type,id]) => load(type,id));
