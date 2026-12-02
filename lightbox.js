function createImageLightbox(images, title, onStateChange = () => {}) {
  const byId = id => document.getElementById(id);
  const mobile = window.matchMedia('(max-width: 800px)');
  const count = images.length;
  let trigger;
  const lightbox = byId('image-lightbox'), lightboxImg = byId('lightbox-image'), lightboxStage = byId('lightbox-stage');
  const lightboxError = byId('lightbox-error'), lightboxPosition = byId('lightbox-position');
  const closeButton = byId('lightbox-close'), previous = byId('lightbox-prev'), next = byId('lightbox-next');
  const zoomIn = byId('lightbox-zoom-in'), zoomOut = byId('lightbox-zoom-out'), zoomReset = byId('lightbox-zoom-reset');
  let lightboxIndex = 0, zoom = 1, previousOverflow = '', pinchDistance = 0, pinchZoom = 1;
  function fitLightboxImage() {
    if (!lightboxImg.naturalWidth || !lightboxImg.naturalHeight) return;
    const fit = Math.min(window.innerWidth * .95 / lightboxImg.naturalWidth, window.innerHeight * (mobile.matches ? .82 : .9) / lightboxImg.naturalHeight);
    lightboxImg.style.width = `${lightboxImg.naturalWidth * fit * zoom}px`;
    lightboxImg.style.height = `${lightboxImg.naturalHeight * fit * zoom}px`;
    zoomReset.textContent = `${Math.round(zoom * 100)}%`;
  }
  function setZoom(value) { zoom = Math.min(4, Math.max(1, value)); fitLightboxImage(); }
  function showLightboxImage(index) {
    lightboxIndex = (index + count) % count;
    zoom = 1; zoomReset.textContent = '100%';
    lightboxPosition.textContent = `${lightboxIndex + 1} / ${count}`;
    previous.hidden = next.hidden = count < 2;
    lightboxImg.hidden = true; lightboxError.hidden = true;
    lightboxImg.alt = `${title} — ${t("Gambar")} ${lightboxIndex + 1} ${t("dari")} ${count}`;
    lightboxImg.onload = () => { fitLightboxImage(); lightboxImg.hidden = false; };
    lightboxImg.onerror = () => { lightboxImg.hidden = true; lightboxError.hidden = false; };
    lightboxImg.src = images[lightboxIndex];
    lightboxStage.scrollTop = lightboxStage.scrollLeft = 0;
  }
  function openLightbox(index) {
    trigger = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    showLightboxImage(index);
    lightbox.showModal();
    closeButton.focus();
    onStateChange();
  }
  const closeLightbox = () => lightbox.close();
  const onClose = () => { document.body.style.overflow = previousOverflow; trigger?.focus({preventScroll:true}); onStateChange(); };
  const onBackdrop = event => { if (event.target === lightbox) lightbox.close(); };
  const onLightboxKey = event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showLightboxImage(lightboxIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showLightboxImage(lightboxIndex + 1); }
  };
  const onPrevious = () => showLightboxImage(lightboxIndex - 1);
  const onNext = () => showLightboxImage(lightboxIndex + 1);
  const onZoomIn = () => setZoom(zoom + .25);
  const onZoomOut = () => setZoom(zoom - .25);
  const onZoomReset = () => setZoom(1);
  const onLightboxResize = () => { if (lightbox.open) fitLightboxImage(); };
  const touchDistance = touches => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
  const onTouchStart = event => { if (event.touches.length === 2) { pinchDistance = touchDistance(event.touches); pinchZoom = zoom; } };
  const onTouchMove = event => { if (event.touches.length === 2 && pinchDistance) { event.preventDefault(); setZoom(pinchZoom * touchDistance(event.touches) / pinchDistance); } };
  const onTouchEnd = event => { if (event.touches.length < 2) pinchDistance = 0; };
  lightbox.addEventListener('close', onClose); lightbox.addEventListener('click', onBackdrop); lightbox.addEventListener('keydown', onLightboxKey);
  closeButton.addEventListener('click', closeLightbox);
  previous.addEventListener('click', onPrevious); next.addEventListener('click', onNext);
  zoomIn.addEventListener('click', onZoomIn); zoomOut.addEventListener('click', onZoomOut); zoomReset.addEventListener('click', onZoomReset);
  lightboxStage.addEventListener('touchstart', onTouchStart, {passive:true}); lightboxStage.addEventListener('touchmove', onTouchMove, {passive:false});
  lightboxStage.addEventListener('touchend', onTouchEnd); lightboxStage.addEventListener('touchcancel', onTouchEnd);
  window.addEventListener('resize', onLightboxResize);
  return {
    isOpen: () => lightbox.open,
    open: openLightbox,
    dispose() {
      if (lightbox.open) { document.body.style.overflow = previousOverflow; lightbox.close(); }
      lightbox.removeEventListener('close', onClose); lightbox.removeEventListener('click', onBackdrop); lightbox.removeEventListener('keydown', onLightboxKey);
      closeButton.removeEventListener('click', closeLightbox); previous.removeEventListener('click', onPrevious); next.removeEventListener('click', onNext);
      zoomIn.removeEventListener('click', onZoomIn); zoomOut.removeEventListener('click', onZoomOut); zoomReset.removeEventListener('click', onZoomReset);
      lightboxStage.removeEventListener('touchstart', onTouchStart); lightboxStage.removeEventListener('touchmove', onTouchMove);
      lightboxStage.removeEventListener('touchend', onTouchEnd); lightboxStage.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('resize', onLightboxResize);
    }
  };
}
