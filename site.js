(function () {
  var header = document.getElementById('top');
  var toggle = document.querySelector('.navtoggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var btns = document.querySelectorAll('.navlinks .navbtn');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.parentNode;
      var was = li.classList.contains('open');
      document.querySelectorAll('.navlinks > li.open').forEach(function (x) { x.classList.remove('open'); });
      if (!was) li.classList.add('open');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.navlinks')) {
      document.querySelectorAll('.navlinks > li.open').forEach(function (x) { x.classList.remove('open'); });
    }
  });
})();
