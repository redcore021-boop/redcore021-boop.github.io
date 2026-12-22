// The legal pages (terms, privacy, returns, accessibility): the text saved in the admin ("עמודים משפטיים") takes the
// place of the one in this file, which stays as a fallback. Loaded right after <main>, so the old text is never seen first.
(() => {
  const main = document.querySelector('main');
  const slug = (location.pathname.match(/(terms|privacy|returns|accessibility)(?:\.html)?$/) || [])[1];
  if (!main || !slug) return;
  main.style.visibility = 'hidden';
  const show = () => { main.style.visibility = ''; };
  const late = setTimeout(show, 1500);
  fetch(`/api/public/legal/${slug}`).then((r) => (r.ok ? r.json() : null)).then((page) => {
    const box = document.createElement('template');
    box.innerHTML = (page && page.body_html) || '';
    const saved = box.content.querySelector('main');
    if (!saved) return;
    main.replaceWith(saved);
    const to = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (to) to.scrollIntoView();
  }).catch(() => {}).finally(() => { clearTimeout(late); show(); });
})();
