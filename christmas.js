// Christmas theme: OFF. No page loads it. To bring it back next season, add the
// christmas.css / christmas.js tags to the pages again (see commit fa3734d).
(function () {
  document.documentElement.classList.add('xmas');

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.querySelector('.xmas-snow')) {
      var snow = document.createElement('div');
      snow.className = 'xmas-snow';
      snow.setAttribute('aria-hidden', 'true');
      snow.innerHTML = '<i></i><i></i><i></i>';
      document.body.appendChild(snow);
    }
    var mark = document.querySelector('.brand-mark');
    if (mark) mark.textContent = '🎄';
  });
})();
