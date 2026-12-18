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
