(function () {
  var dialog = document.getElementById('player');
  var title = document.getElementById('player-title');
  var openLink = document.getElementById('player-open');
  var closeBtn = document.getElementById('player-close');
  var frameWrap = document.getElementById('player-frame');
  var trigger = null;

  function open(btn) {
    trigger = btn;
    var name = btn.getAttribute('data-title');
    var url = btn.getAttribute('data-url');
    title.textContent = name;
    dialog.setAttribute('aria-label', name);
    openLink.href = url;
    var f = document.createElement('iframe');
    f.title = name;
    f.setAttribute('allow', 'fullscreen; gamepad; autoplay');
    f.src = url;
    frameWrap.appendChild(f);
    document.body.classList.add('modal-open');
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  }

  function close() {
    if (dialog.close) dialog.close(); else dialog.removeAttribute('open');
    cleanup();
  }

  function cleanup() {
    frameWrap.textContent = '';
    document.body.classList.remove('modal-open');
    if (trigger) { trigger.focus(); trigger = null; }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.run'), function (b) {
    b.addEventListener('click', function () { open(b); });
  });
  closeBtn.addEventListener('click', close);
  dialog.addEventListener('close', function () { if (frameWrap.firstChild) cleanup(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });

  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('no-anim'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.1 });
  Array.prototype.forEach.call(items, function (el) { io.observe(el); });
})();
