// Suuru Wellness demo: menu and placeholders. Nothing here sends or stores data.
{
  document.documentElement.classList.add('js');

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Links such as contact.html?for=food choose the matching service in the form.
  const select = document.getElementById('en-service');
  const wanted = new URLSearchParams(location.search).get('for');
  if (select && [...select.options].some(o => o.value === wanted)) select.value = wanted;

  // Every WhatsApp button opens this note instead of WhatsApp.
  // To go live, link to https://wa.me/<number>?text=<message> with a real number.
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'wa-title');
  dialog.innerHTML = `
    <h2 id="wa-title">This is a demo button</h2>
    <p>Suuru isn’t a live health service. On a real site, WhatsApp would open with this message ready to send:</p>
    <blockquote>Hello Suuru, I’d like to ask about your sessions.</blockquote>
    <form method="dialog"><button class="btn btn-ink">Got it</button></form>`;
  document.body.append(dialog);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  document.querySelectorAll('[data-whatsapp]').forEach(b => b.addEventListener('click', () => dialog.showModal()));

  // The form is UI only. Replace this handler when a real form service is connected.
  document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    f.reset();
    f.querySelector('.done').textContent = 'The form works, but this is a demo. Nothing was sent or saved.';
  }));
}
