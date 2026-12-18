// PLATANON 創刊ティザーLP：スクロールに応じて円い窓が全面へ広がる演出
(function () {
  var iris = document.getElementById('iris');
  var lens = document.getElementById('lens');
  if (!iris || !lens) return;
  var img = lens.querySelector('img');
  var title = document.getElementById('iris-title');
  var hint = document.getElementById('hint');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function frame() {
    if (reduce.matches) return;
    var span = iris.offsetHeight - lens.offsetHeight;
    if (span <= 0) return;
    if (window.scrollY > iris.offsetHeight) return;
    var p = Math.min(1, Math.max(0, window.scrollY / span));
    var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    var r0 = 0.38 * Math.min(window.innerWidth, window.innerHeight);
    var r1 = Math.hypot(window.innerWidth, window.innerHeight) / 2;
    lens.style.clipPath = 'circle(' + (r0 + e * (r1 - r0)).toFixed(1) + 'px at 50% 50%)';
    if (img) {
      img.style.transform = 'scale(' + (1.14 - e * 0.14).toFixed(3) + ')';
      img.style.filter = 'brightness(' + (0.68 + e * 0.24).toFixed(2) + ')';
    }
    if (title) title.style.opacity = Math.max(0, 1 - p * 2.1).toFixed(2);
    if (hint) {
      hint.style.opacity = Math.max(0, 1 - p * 5.5).toFixed(2);
      hint.style.pointerEvents = p > 0.18 ? "none" : "";
    }
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(function () {
      pending = false;
      frame();
    });
  }
  function syncMotion() {
    [lens, img, title, hint].forEach(function (element) {
      if (element) element.removeAttribute('style');
    });
    frame();
  }
  reduce.addEventListener('change', syncMotion);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  frame();
})();
