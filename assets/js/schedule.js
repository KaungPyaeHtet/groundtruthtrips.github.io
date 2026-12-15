// Opening a schedule day closes the open one (<details name>). When that one
// sat above, the page shifts up and the new day's row can end up off-screen:
// bring it back to just below the sticky header.
document.querySelectorAll('.schedule__details').forEach(function (details) {
  details.addEventListener('toggle', function () {
    if (!details.open) return;
    var header = document.querySelector('.site-header');
    var headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    var top = details.getBoundingClientRect().top;
    if (top < headerBottom) {
      window.scrollBy({ top: top - headerBottom - 8 });
    }
  });
});
