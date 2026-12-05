(() => {
  const gallery = document.querySelector('[data-project-gallery]');
  if (!gallery) return;
  const items = window.portfolioMedia?.[gallery.dataset.projectGallery] || [];
  const section = gallery.closest('.gallery-section');
  if (!items.length) {
    if (section) section.hidden = true;
    return;
  }
  const root = document.body.dataset.root || './';
  const resolve = (path) => {
    // Media is kept on this website; external scripts/URLs are not media sources.
    if (typeof path !== 'string' || !path.startsWith('assets/') || path.includes('..')) return null;
    return root + path;
  };
  if (items.some(item => item.type === 'video' && resolve(item.src))) {
    document.querySelectorAll('[data-media-pending]').forEach(note => { note.hidden = true; });
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'media-dialog';
  dialog.setAttribute('aria-label', 'Project image preview');
  const close = document.createElement('button');
  close.className = 'dialog-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Close image preview');
  close.textContent = '×';
  const preview = document.createElement('img');
  const description = document.createElement('p');
  dialog.append(close, preview, description);
  document.body.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  for (const item of items) {
    const source = resolve(item.src);
    if (!source || !['image', 'video'].includes(item.type)) continue;
    const figure = document.createElement('figure');
    figure.className = 'media-card';
    const caption = document.createElement('figcaption');
    caption.textContent = item.caption || '';
    if (item.type === 'image') {
      const link = document.createElement('a');
      link.className = 'media-open';
      link.href = source;
      link.setAttribute('aria-label', `Enlarge image: ${item.caption || item.alt || 'Project image'}`);
      const image = document.createElement('img');
      image.src = source;
      image.alt = item.alt || '';
      image.loading = 'lazy';
      image.width = 800;
      image.height = 500;
      link.append(image);
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
        event.preventDefault();
        preview.src = source;
        preview.alt = item.alt || '';
        description.textContent = item.caption || '';
        dialog.showModal();
      });
      figure.append(link);
    } else {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', item.caption || 'Project demonstration');
      const poster = resolve(item.poster);
      if (poster) video.poster = poster;
      for (const track of item.tracks || []) {
        const path = resolve(track.src);
        if (!path) continue;
        const element = document.createElement('track');
        element.kind = 'captions'; element.src = path;
        element.label = track.label || 'English'; element.srclang = track.srclang || 'en';
        video.append(element);
      }
      const fallback = document.createElement('a');
      fallback.href = source; fallback.textContent = 'Download video';
      video.append(fallback);
      video.addEventListener('error', () => {
        const message = document.createElement('p');
        message.className = 'media-load-error';
        message.append('This video could not be loaded. ', fallback.cloneNode(true));
        video.replaceWith(message);
      }, { once: true });
      // Assign after registering error handling.
      video.src = source;
      figure.append(video);
    }
    figure.append(caption);
    gallery.append(figure);
  }
  if (section) section.hidden = !gallery.childElementCount;
})();
