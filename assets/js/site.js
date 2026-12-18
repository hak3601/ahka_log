// Language filter on the home page
(function () {
  var chips = document.querySelectorAll('.filters .chip');
  if (!chips.length) return;
  var cards = document.querySelectorAll('.cards .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
      cards.forEach(function (card) {
        card.hidden = !(f === 'all' || card.getAttribute('data-lang') === f);
      });
    });
  });
})();

// About page: show one language at a time (all three show without JS)
(function () {
  var btns = document.querySelectorAll('.lang-switch .chip');
  if (!btns.length) return;
  var secs = document.querySelectorAll('.about-lang');
  function show(l) {
    btns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-lang') === l); });
    secs.forEach(function (s) { s.hidden = s.getAttribute('data-lang') !== l; });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-lang')); }); });
  show('my');
})();
