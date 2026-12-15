// Adds a small link button after each section heading on trip pages.
// Clicking it puts the section's address (page URL + #section-id) on the
// clipboard and in the address bar; without clipboard access it just
// follows the link.
(function () {
  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';

  document.querySelectorAll(".edition-section[id]").forEach(function (section) {
    var heading = section.querySelector("h2");
    if (!heading) return;
    var link = document.createElement("a");
    link.className = "section-link";
    link.href = "#" + section.id;
    link.innerHTML = ICON + '<span class="section-link__status" aria-live="polite"></span>';
    link.setAttribute("aria-label", "Copy link to the " + heading.textContent.trim() + " section");
    heading.appendChild(link);

    var status = link.querySelector(".section-link__status");
    var reset = null;
    link.addEventListener("click", function (e) {
      if (!navigator.clipboard) return;
      e.preventDefault();
      var url = location.href.split("#")[0] + "#" + section.id;
      navigator.clipboard.writeText(url).then(function () {
        history.replaceState(null, "", "#" + section.id);
        status.textContent = "Link copied";
        link.classList.add("is-copied");
        clearTimeout(reset);
        reset = setTimeout(function () { status.textContent = ""; link.classList.remove("is-copied"); }, 2000);
      }, function () { location.hash = section.id; });
    });
  });
})();
