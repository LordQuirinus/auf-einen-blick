// Teilen-Knopf der Folgenseiten: Teilen-Menü des Geräts, sonst Link kopieren. Kein fremder Server.
(function () {
  document.querySelectorAll('[data-teilen]').forEach(function (k) {
    var url = k.getAttribute('data-teilen'), titel = k.getAttribute('data-titel');
    k.hidden = false;
    if (!navigator.share) k.textContent = 'Link kopieren';
    k.addEventListener('click', function () {
      if (navigator.share) { navigator.share({ title: titel, url: url }).catch(function () {}); return; }
      navigator.clipboard.writeText(url).then(function () { k.textContent = 'Link kopiert'; },
                                              function () { window.prompt('Link zum Kopieren:', url); });
    });
  });
})();
