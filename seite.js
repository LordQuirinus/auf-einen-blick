// Auf einen Blick — Video erst auf Klick laden (youtube-nocookie), sonst kein fremder Server.
(function () {
  document.querySelectorAll('.video[data-video]').forEach(function (fig) {
    var knopf = fig.querySelector('.video-knopf');
    if (!knopf) return;
    knopf.addEventListener('click', function () {
      var id = fig.getAttribute('data-video');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&hl=de';
      iframe.title = knopf.getAttribute('aria-label') || 'Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      knopf.replaceWith(iframe);
      iframe.focus();
    });
  });
})();

// Wischstreifen (Zeitstrahl): Pfeile gehen knapp eine Bildschirmbreite weiter; ohne Überbreite bleiben sie unsichtbar.
(function () {
  document.querySelectorAll('[data-wisch]').forEach(function (leiste) {
    var bahn = document.getElementById(leiste.getAttribute('data-wisch'));
    if (!bahn) return;
    var k = leiste.querySelectorAll('button');
    function stand() {
      leiste.hidden = bahn.scrollWidth <= bahn.clientWidth + 4;
      k[0].disabled = bahn.scrollLeft < 8;
      k[1].disabled = bahn.scrollLeft + bahn.clientWidth > bahn.scrollWidth - 8;
    }
    k[0].addEventListener('click', function () { bahn.scrollBy({ left: -bahn.clientWidth * 0.7 }); });
    k[1].addEventListener('click', function () { bahn.scrollBy({ left: bahn.clientWidth * 0.7 }); });
    bahn.addEventListener('scroll', stand, { passive: true });
    window.addEventListener('resize', stand);
    stand();
  });
})();
