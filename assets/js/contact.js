// The pages that are fixed files (desks, the builders, the legal pages): the phone, WhatsApp, email and hours saved in the admin
// ("פרטי העסק והגדרות") take the place of the ones written in the file, which stay as a fallback. order.js reads RC_CONTACT too.
// The text of a legal page is left alone: what is written there is edited in "עמודים משפטיים".
(() => {
  const was = { phone: '052-595-6062', tel: '+972525956062', wa: '972525956062', email: 'redcore021@gmail.com', hours: '10:00–17:00' };
  fetch('/api/public/contact', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).then((saved) => {
    if (!saved) return;
    const now = Object.fromEntries(Object.keys(was).map((k) => [k, saved[k] || was[k]]));
    window.RC_CONTACT = now;
    const legal = document.querySelector('script[src*="legal.js"]');
    const all = (sel) => [...document.querySelectorAll(sel)].filter((el) => !(legal && el.closest('main')));
    const write = (el, from, to) => {
      if (from === to) return;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) if (walk.currentNode.data.includes(from)) walk.currentNode.data = walk.currentNode.data.replace(from, to);
    };
    if (now.tel !== was.tel || now.phone !== was.phone) all(`a[href="tel:${was.tel}"]`).forEach((a) => { a.href = `tel:${now.tel}`; write(a, was.phone, now.phone); });
    if (now.wa !== was.wa) all(`a[href^="https://wa.me/${was.wa}"]`).forEach((a) => { a.href = a.href.replace(was.wa, now.wa); });
    if (now.email !== was.email) all(`a[href="mailto:${was.email}"]`).forEach((a) => { a.href = `mailto:${now.email}`; write(a, was.email, now.email); });
    all('.tabular').forEach((el) => write(el, was.hours, now.hours));
  }).catch(() => { /* keep what the page came with */ });
})();
