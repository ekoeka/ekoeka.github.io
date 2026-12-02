function tags(value) { const box = element('div', 'tag-container'); renderTags(box, value); return box; }
function logo(value) {
  const url = safeURL(value && (/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : 'https://' + value));
  if (!url) return element('span');
  const img = element('img', 'logo-instansi'); img.alt = ''; img.loading = 'lazy'; img.addEventListener('error', () => img.remove()); img.src = /\.(png|jpe?g|svg|webp)(\?|$)/i.test(url) ? url : 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(new URL(url).hostname) + '&sz=128'; return img;
}
function external(value, label) { const url = safeURL(value); if (!url) return element('span'); const a = element('a', '', label); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
function render(type, c) {
  let n;

  if (type === 'skills') {
    n = element('div', 'skill-card');
    const icon = element('i', /^[a-zA-Z0-9-]+(?: +[a-zA-Z0-9-]+)*$/.test(c[3] || '') ? c[3] : 'fa-solid fa-code');
    icon.setAttribute('aria-hidden', 'true');
    const holder = element('span', 'skill-icon');
    holder.append(icon);
    n.append(holder, element('span', 'skill-name', c[1]));
  }
  if (type === 'education') {
    n = element('div', 'timeline-item');
    const content = element('div');
    content.append(element('small', '', c[0]), element('br'), element('b', '', c[1]), element('br'), element('span', '', c[2]));
    n.append(logo(c[3]), content);
  }
  return n;
}
function renderProject(project, href) {
  const {row, status, cover, images} = project;
  const card = element('article', 'kartu-proyek');
  const title = element('h3');
  bilingualContent(title, row[0], project.optional('English Title'));
  const summary = element('p');
  bilingualContent(summary, row[1] || '', project.optional('English Summary'));
  const date = element('span', '', row[5] || '');
  const link = uiText(element('a', 'tombol-buka'), 'Lihat Detail');
  link.href = href;
  const media = element('div', 'project-cover');
  const fallback = uiText(element('span', 'project-cover-placeholder'), 'Gambar proyek belum tersedia');
  media.append(fallback);
  const sources = [...new Set([cover, ...images].filter(Boolean))];
  if (sources.length) {
    const image = element('img');
    image.alt = 'Gambar proyek ' + row[0];
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('load', () => { fallback.hidden = true; });
    image.addEventListener('error', () => {
      const next = sources.shift();
      if (next) image.src = next;
      else image.remove();
    });
    image.src = sources.shift();
    media.append(image);
  }
  card.append(title, date, summary, tags(row[6]), link, media);
  if (status) card.append(element('span', 'project-status', status));
  return card;
}

function showProjects(node, header, rows) {
  const projects = projectRecords(header, rows);
  const cards = projects.map(project => ({project, card: renderProject(project, projectHref(project, projects, rows))}));
  const defaultOrder = (a, b) => projectPriority(a.project.row[0]) - projectPriority(b.project.row[0]) || a.project.index - b.project.index;
  cards.sort(defaultOrder);
  const controls = document.getElementById('project-controls');
  if (!controls) {
    node.replaceChildren(...cards.slice(0, 3).map(item => item.card));
    return;
  }
  const search = document.getElementById('project-search');
  const category = document.getElementById('project-category');
  const sort = document.getElementById('project-sort');
  const count = document.getElementById('project-count');
  const option = uiText(element('option'), 'Semua kategori');
  option.value = '';
  category.replaceChildren(option);
  const categories = [...new Set(projects.flatMap(project => project.categories))].sort((a, b) => a.localeCompare(b));
  for (const value of categories) {
    const item = element('option', '', value);
    item.value = value;
    category.append(item);
  }
  const dateValue = item => {
    const value = item.project.row[5]?.trim();
    const date = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(value || '') ? Date.parse(value) : NaN;
    return Number.isFinite(date) ? date : -Infinity;
  };
  function update() {
    const query = (search.value || '').trim().toLowerCase();
    const matches = cards.filter(({project}) => {
      const {row, categories, technologies, status} = project;
      return (!category.value || categories.includes(category.value)) &&
      [row[0], row[1], row[6], project.optional('English Title'), project.optional('English Summary'), ...categories, technologies, status].join(' ').toLowerCase().includes(query);
    });
    if (sort.value === 'date') matches.sort((a, b) => dateValue(b) - dateValue(a) || a.project.index - b.project.index);
    node.replaceChildren(...(matches.length ? matches.map(item => item.card) : [uiText(element('p', ''), 'Tidak ada proyek yang cocok.')]));
    count.textContent = matches.length + ' ' + t('proyek');
  }
  search.oninput = category.onchange = sort.onchange = update;
  document.addEventListener('portfolio-language', () => { count.textContent = node.querySelectorAll('.kartu-proyek').length + ' ' + t('proyek'); });
  document.getElementById('project-reset').onclick = () => {
    search.value = category.value = sort.value = '';
    update();
    search.focus();
  };
  controls.hidden = false;
  update();
}

// Only reorder rows already present in the sheet; unknown projects retain their order.
function projectPriority(title) {
  const name = title.toLowerCase();
  const patterns = [/smart[\s_-]*plant/, /solar[\s_-]*tracker/, /cnn[\s_-]*fpga/, /esp32[\s_-]*s3[\s_-]*cam/, /cursed[\s_-]*signal/, /linux|virtualization|virtualisasi|server/];
  const rank = patterns.findIndex(pattern => pattern.test(name));
  return rank < 0 ? patterns.length : rank;
}
let credentialViewer;
function renderCredential(type, row, header) {
  const course = type === 'courses';
  const optional = optionalColumns(header, course ? 3 : 4);
  const details = element('details', (course ? 'item-course' : 'timeline-item') + ' disclosure credential');
  const summary = element('summary');
  const heading = element('span', 'disclosure-heading');
  heading.append(element('b', '', row[0]));
  if (row[1]) heading.append(element('span', '', row[1]));
  const date = optional(row, 'Issue Date') || (course ? '' : row[2]);
  if (date) heading.append(element('small', '', date));
  const image = safeURL(optional(row, 'Certificate Image'));
  const verification = safeURL(optional(row, 'Credential URL'));
  const description = optional(row, 'Description');
  const id = optional(row, 'Credential ID');
  const evidence = course ? '' : safeURL(row[3]);
  const orgLogo = logo(course ? row[2] : optional(row, 'Logo'));
  summary.append(orgLogo, heading);
  if (!description && !image && !verification && !id && !evidence) {
    const item = element('div', course ? 'item-course' : 'timeline-item');
    item.append(orgLogo, heading);
    return item;
  }
  const chevron = element('span', 'disclosure-chevron', '⌄');
  chevron.setAttribute('aria-hidden', 'true');
  summary.append(chevron);
  const body = element('div', 'disclosure-body');
  if (description) body.append(element('p', '', description));
  if (id) body.append(element('p', '', t('ID kredensial: ') + id));
  if (evidence) body.append(uiText(external(evidence), 'Lihat bukti'));
  if (verification && verification !== evidence) body.append(uiText(external(verification), 'Verifikasi kredensial'));
  if (image) {
    const open = uiText(element('button', 'skill-toggle'), 'Lihat sertifikat');
    open.type = 'button';
    open.onclick = () => {
      credentialViewer?.dispose();
      credentialViewer = createImageLightbox([image], row[0]);
      credentialViewer.open(0);
    };
    body.append(open);
  }
  details.append(summary, body);
  return details;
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
  content.forEach((value, i) => {
    const english = i === content.length - 1 ? extra(row, 'English Description') : '';
    if (value?.trim() || english) {
      const paragraph = element('p');
      bilingualContent(paragraph, value || '', english);
      body.append(paragraph);
    }
  });
  for (const [name, label] of [['Responsibilities', 'Tanggung jawab'], ['Technologies', 'Teknologi'], ['Contributions', 'Kontribusi'], ['Achievements', 'Pencapaian']]) {
    const value = extra(row, name);
    if (value) body.append(uiText(element('strong'), label), element('p', '', value));
  }
  const reference = safeURL(extra(row, 'Reference URL'));
  if (reference) body.append(uiText(external(reference), 'Lihat referensi'));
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
    uiText(button, paused ? 'Lanjutkan animasi' : 'Jeda animasi');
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
    group.append(category === 'Lainnya' && !skills[0][0]?.trim() ? uiText(element('h3', 'skill-group-title'), category) : element('h3', 'skill-group-title', category));
    const cards = element('div', 'skill-group-cards');
    skills.forEach(row => cards.append(render('skills', row)));
    group.append(cards);
    collection.append(group);
  }
  return collection;
}
async function load(type, id) {
  const node = document.getElementById(id);
  if (!node) return;
  if (type === 'skills') disposeMarquee();
  uiText(node, 'Memuat...');
  try {
    const {header, rows} = await fetchSheet(sheetURL(type));
    const valid = rows.map((row, index) => ({row, index})).filter(({row}) => validRow(type, row));
    delete node.dataset.i18n;
    node.replaceChildren();
    if (!valid.length) { uiText(node, 'Belum ada data.'); return; }
    if (type === 'projects') {
      showProjects(node, header, rows);
    } else if (type === 'skills') {
      mountSkills(node, valid);
    } else if (type === 'experience') {
      for (const {row} of valid) node.append(renderExperience(row, header));
    } else if (type === 'courses' || type === 'achievements') {
      for (const {row} of valid) node.append(renderCredential(type, row, header));
    } else {
      for (const {row} of valid) node.append(render(type, row));
    }
  } catch (_) { delete node.dataset.i18n; showRetry(node, () => load(type, id)); }
}
[['projects','wadah-proyek'],['skills','wadah-skill'],['education','wadah-pendidikan'],['courses','wadah-course'],['experience','wadah-experience'],['achievements','wadah-achievement']].forEach(([type,id]) => load(type,id));
