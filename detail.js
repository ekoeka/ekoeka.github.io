const byId = id => document.getElementById(id);
let disposeGallery = () => {};
function renderGallery(images, title) {
  disposeGallery();
  const root = byId('project-gallery'), viewport = byId('gallery-viewport');
  const track = byId('gallery-track'), placeholder = byId('gallery-placeholder');
  const up = byId('gallery-up'), down = byId('gallery-down'), toggle = byId('gallery-toggle');
  const position = byId('gallery-position'), top = byId('gallery-controls-top'), bottom = byId('gallery-controls-bottom');
  const mobile = window.matchMedia('(max-width: 800px)'), reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, timer, animationTimer, interactionTimer, animating = false;
  let paused = false, interacting = false, hovering = false, focusInside = false, destroyed = false;
  const count = images.length;
  const visibleCount = () => Math.min(count, mobile.matches ? 3 : 4);
  const indexAt = offset => (current + offset + count) % count;
  const step = () => track.firstElementChild ? track.firstElementChild.offsetHeight + 14 : 0;

  function updateToggle() {
    toggle.setAttribute('aria-label', t(paused ? 'Lanjutkan putar otomatis' : 'Jeda putar otomatis'));
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.hidden = reduced.matches;
  }
  function schedule() {
    clearTimeout(timer);
    if (count > 1 && !paused && !reduced.matches && !hovering && !focusInside && !interacting && !document.hidden && !animating && !galleryLightbox.isOpen() && !destroyed) {
      timer = setTimeout(() => move(1), 5000);
    }
  }
  function slot(index, order) {
    const button = element('button', 'gallery-slide');
    const img = element('img');
    const fallback = uiText(element('span', 'gallery-image-placeholder'), 'Gambar tidak tersedia');
    button.type = 'button';
    button.dataset.index = String(index);
    button.dataset.order = String(order);
    button.setAttribute('aria-label', `${t("Gambar")} ${index + 1} ${t("dari")} ${count}${t(order === 0 ? ", buka gambar utama" : ", tampilkan sebagai gambar utama")}`);
    button.setAttribute('aria-pressed', String(order === 0));
    img.alt = `${title} — ${t("Gambar")} ${index + 1}`;
    img.loading = order < visibleCount() ? 'eager' : 'lazy';
    img.onerror = () => { img.hidden = true; fallback.hidden = false; };
    fallback.hidden = true;
    img.src = images[index];
    button.append(img, fallback);
    button.onclick = () => { if (animating) return; if (order > 0) { interact(); advance(order); } else galleryLightbox.open(index); };
    return button;
  }
  function draw() {
    track.style.transition = 'none';
    track.style.transform = 'translateY(0)';
    track.replaceChildren();
    const visible = visibleCount();
    viewport.style.setProperty('--gallery-visible', String(visible));
    placeholder.hidden = count !== 0;
    viewport.classList.toggle('is-empty', count === 0);
    top.hidden = bottom.hidden = count < 2;
    position.textContent = count ? `${current + 1} / ${count}` : '';
    for (let i = 0; i < visible; i++) track.append(slot(indexAt(i), i));
    updateToggle();
  }
  function move(direction, remaining = 1, restoreFocus = false) {
    if (count < 2 || animating || destroyed) return;
    clearTimeout(timer);
    animating = true;
    const visible = visibleCount();
    if (direction > 0 && count > visible) track.append(slot(indexAt(visible), visible));
    if (direction < 0) {
      if (count <= visible) track.lastElementChild.remove();
      track.prepend(slot(indexAt(-1), -1));
      track.style.transition = 'none';
      track.style.transform = `translateY(-${step()}px)`;
    }
    // The outgoing main image shrinks to the smaller row size while the next expands.
    const distance = direction > 0 ? track.children[1].offsetHeight + 14 : step();
    // Force layout before starting a real vertical translation.
    void track.offsetHeight;
    [...track.children].forEach(slide => { slide.dataset.order = String(Number(slide.dataset.order) - direction); });
    track.style.transition = reduced.matches ? 'none' : 'transform 500ms ease';
    track.style.transform = direction > 0 ? `translateY(-${distance}px)` : 'translateY(0)';
    const finish = () => {
      if (destroyed) return;
      current = indexAt(direction);
      animating = false;
      draw();
      if (remaining > 1) move(direction, remaining - 1, restoreFocus);
      else { if (restoreFocus) track.firstElementChild?.focus({preventScroll:true}); schedule(); }
    };
    animationTimer = setTimeout(finish, reduced.matches ? 0 : 500);
  }
  function advance(steps) { move(1, steps, document.activeElement?.classList.contains('gallery-slide')); }
  function interact() { interacting = true; clearTimeout(interactionTimer); clearTimeout(timer); interactionTimer = setTimeout(() => { interacting = false; schedule(); }, 1200); }
  const onUp = () => { interact(); move(1); };
  const onDown = () => { interact(); move(-1); };
  const onToggle = () => { paused = !paused; updateToggle(); schedule(); };
  const onEnter = () => { hovering = true; schedule(); };
  const onLeave = () => { hovering = false; schedule(); };
  const onFocus = () => { focusInside = true; schedule(); };
  const onBlur = event => { if (!root.contains(event.relatedTarget)) { focusInside = false; schedule(); } };
  const onVisibility = () => schedule();
  const onSettings = () => { if (!animating) draw(); schedule(); };
  up.addEventListener('click', onUp); down.addEventListener('click', onDown); toggle.addEventListener('click', onToggle);
  root.addEventListener('mouseenter', onEnter); root.addEventListener('mouseleave', onLeave);
  root.addEventListener('focusin', onFocus); root.addEventListener('focusout', onBlur);
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('portfolio-language', onSettings);
  mobile.addEventListener('change', onSettings); reduced.addEventListener('change', onSettings);
  disposeGallery = () => {
    destroyed = true; clearTimeout(timer); clearTimeout(animationTimer); clearTimeout(interactionTimer);
    galleryLightbox.dispose();
    up.removeEventListener('click', onUp); down.removeEventListener('click', onDown); toggle.removeEventListener('click', onToggle);
    root.removeEventListener('mouseenter', onEnter); root.removeEventListener('mouseleave', onLeave);
    root.removeEventListener('focusin', onFocus); root.removeEventListener('focusout', onBlur);
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('portfolio-language', onSettings);
    mobile.removeEventListener('change', onSettings); reduced.removeEventListener('change', onSettings);
  };
  const galleryLightbox = createImageLightbox(images, title, schedule);
  draw(); schedule();
}
async function loadDetail() {
  const title = byId('judul'), description = byId('deskripsi');
  uiText(title, 'Memuat...'); description.replaceChildren(); byId('tanggal').textContent = '';
  const params = new URLSearchParams(location.search), id = params.get('id');
  if (!params.has('pid') && !params.has('project') && !/^(0|[1-9]\d*)$/.test(id || '')) { uiText(title, 'ID proyek tidak valid.'); return; }
  try {
    const {header, rows} = await fetchSheet(sheetURL('projects'));
    const projects = projectRecords(header, rows);
    if (!projects.length) { uiText(title, 'Belum ada proyek.'); return; }
    const project = resolveProject(params, projects, rows);
    if (!project) { uiText(title, 'Proyek tidak ditemukan atau telah berubah.'); return; }
    const c = project.row;
    const canonical = document.querySelector?.('link[rel=canonical]');
    if (canonical) canonical.href = new URL(projectHref(project, projects, rows), canonical.href).href;
    delete title.dataset.i18n;
    bilingualContent(title, c[0], project.optional('English Title'));
    bilingualContent(description, c[2] || '', project.optional('English Description'));
    byId('tanggal').textContent = c[5] ? '📅 ' + c[5] : '';
    byId('project-status').textContent = project.status;
    byId('project-status').hidden = !project.status;
    renderTags(byId('tags'), c[6]);
    renderGallery(project.images, c[0]);
    [[4,'btn-github'],[7,'btn-youtube'],[8,'btn-jurnal']].forEach(([column,button]) => { const url = safeURL(c[column]); if (url) { byId(button).href = url; byId(button).style.display = 'block'; } });
  } catch (_) { uiText(title, 'Data gagal dimuat.'); showRetry(description, loadDetail, ''); }
}
loadDetail();
