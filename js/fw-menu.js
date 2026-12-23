/* Fading West website: MENU button and full-screen menu for phones and tablets.
   The menu is built from the page footer's links, so it always matches the footer. */
(function () {
  var BARS = '<svg width="28" height="16" viewBox="0 0 28 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 1h28M0 8h28M0 15h18"/></svg>';
  var CROSS = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 2l16 16M18 2L2 18"/></svg>';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'fw-menubtn';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = BARS + 'Menu';
  document.body.appendChild(btn);

  var panel = null;
  var here = (location.pathname.split('/').pop() || 'index.html');

  function link(a, cls) {
    var el = document.createElement('a');
    el.href = a.getAttribute('href') || '#';
    el.textContent = a.textContent.trim();
    if (cls) el.className = cls;
    if (el.getAttribute('href') === here) el.setAttribute('aria-current', 'page');
    return el;
  }

  function build() {
    var p = document.createElement('div');
    p.className = 'fw-mnav';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-label', 'Menu');

    var bar = document.createElement('div');
    bar.className = 'fw-mnav-bar';
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'fw-mnav-close';
    close.innerHTML = CROSS + 'Close';
    close.addEventListener('click', shut);
    bar.appendChild(close);
    var logoImg = document.querySelector('#app footer img');
    var home = document.createElement('a');
    home.className = 'fw-mnav-logo';
    home.href = 'index.html';
    home.setAttribute('aria-label', 'Fading West home');
    if (logoImg) { var im = document.createElement('img'); im.src = logoImg.getAttribute('src'); im.alt = ''; home.appendChild(im); }
    else { home.textContent = 'Fading West'; }
    bar.appendChild(home);
    p.appendChild(bar);

    var body = document.createElement('div');
    body.className = 'fw-mnav-body';
    var more = document.createElement('ul');
    more.className = 'fw-mnav-more';
    var navs = document.querySelectorAll('#app footer nav');
    for (var i = 0; i < navs.length; i++) {
      var head = navs[i].querySelector('p');
      var headLink = head && head.querySelector('a');
      var as = navs[i].querySelectorAll(head ? 'ul a' : 'a');
      if (head) {
        var g = document.createElement('div');
        g.className = 'fw-mnav-group';
        var h = document.createElement('p');
        if (headLink) h.appendChild(link(headLink)); else h.textContent = head.textContent.trim();
        g.appendChild(h);
        var ul = document.createElement('ul');
        for (var j = 0; j < as.length; j++) { var li = document.createElement('li'); li.appendChild(link(as[j])); ul.appendChild(li); }
        g.appendChild(ul);
        body.appendChild(g);
      } else {
        for (var k = 0; k < as.length; k++) { var li2 = document.createElement('li'); li2.appendChild(link(as[k])); more.appendChild(li2); }
      }
    }
    if (more.children.length) body.appendChild(more);
    var contact = document.querySelector('#app header .fw-contact');
    if (contact) body.appendChild(link(contact, 'fw-mnav-cta'));
    var addr = document.querySelector('#app footer address');
    if (addr) {
      var c = document.createElement('p');
      c.className = 'fw-mnav-contact';
      var tel = addr.querySelector('a[href^="tel:"]'), mail = addr.querySelector('a[href^="mailto:"]');
      if (tel) c.appendChild(link(tel));
      if (tel && mail) c.appendChild(document.createElement('br'));
      if (mail) c.appendChild(link(mail));
      if (c.childNodes.length) body.appendChild(c);
    }
    p.appendChild(body);
    p.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (a && (a.getAttribute('href') || '').length > 1 && a.getAttribute('href').charAt(0) === '#') shut();
    });
    p.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); shut(); return; }
      if (e.key !== 'Tab') return;
      var f = p.querySelectorAll('a[href], button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    return p;
  }

  function open() {
    if (panel) return;
    panel = build();
    document.body.appendChild(panel);
    document.documentElement.classList.add('fw-mnav-lock');
    btn.setAttribute('aria-expanded', 'true');
    panel.querySelector('.fw-mnav-close').focus();
  }
  function shut() {
    if (!panel) return;
    panel.parentNode.removeChild(panel);
    panel = null;
    document.documentElement.classList.remove('fw-mnav-lock');
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }
  btn.addEventListener('click', open);
  if (window.matchMedia) {
    var wide = window.matchMedia('(min-width: 1024px)');
    var onWide = function () { if (wide.matches) shut(); };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
  }
})();
