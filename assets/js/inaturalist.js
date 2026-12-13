// Shows the latest observations of an iNaturalist project, using the public
// iNaturalist API (https://api.inaturalist.org/v1/docs/). Without JavaScript,
// or if the API is unreachable, the link to the project page still works.
document.querySelectorAll("[data-inat-project]").forEach(function (box) {
  var status = box.querySelector(".observations__status");
  var grid = box.querySelector(".observations__grid");
  var limit = box.getAttribute("data-inat-limit") || "12";
  var url = "https://api.inaturalist.org/v1/observations?photos=true&order=desc&order_by=created_at" +
    "&per_page=" + encodeURIComponent(limit) +
    "&project_id=" + encodeURIComponent(box.getAttribute("data-inat-project"));

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  fetch(url)
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      var results = data.results || [];
      if (results.length === 0) {
        status.textContent = "No observations yet. They will appear here once the Bioblitz starts during the trip.";
        return;
      }
      results.forEach(function (obs) {
        var taxon = obs.taxon || {};
        var common = taxon.preferred_common_name;
        var scientific = taxon.name;
        var photo = obs.photos && obs.photos[0];

        var link = el("a");
        link.href = obs.uri || ("https://www.inaturalist.org/observations/" + obs.id);
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        if (photo && photo.url) {
          var img = el("img");
          img.src = photo.url.replace("/square.", "/medium.");
          img.alt = common || scientific || "Observation photo";
          img.loading = "lazy";
          if (photo.attribution) img.title = photo.attribution;
          link.appendChild(img);
        }

        var body = el("div", "observation__body");
        body.appendChild(el("p", "observation__name", common || scientific || "Unidentified"));
        if (common && scientific) body.appendChild(el("p", "observation__sci", scientific));
        // Non-breaking hyphens keep dates like 2026-12-09 on one line.
        var date = obs.observed_on && obs.observed_on.replace(/-/g, "\u2011");
        var meta = [obs.user && obs.user.login, date].filter(Boolean).join(" · ");
        if (meta) body.appendChild(el("p", "observation__meta", meta));
        link.appendChild(body);

        var item = el("li", "observation");
        item.appendChild(link);
        grid.appendChild(item);
      });
      status.textContent = data.total_results > results.length
        ? "Latest " + results.length + " of " + data.total_results + " observations."
        : results.length + (results.length === 1 ? " observation" : " observations") + " so far.";
      grid.hidden = false;
    })
    .catch(function () {
      status.textContent = "The latest observations could not be loaded. See them on iNaturalist instead.";
    });
});

// Fills in the Bioblitz highlights: each card names an observation id, and the
// photo and scientific name are loaded from iNaturalist. Without
// JavaScript, or if the API is unreachable, the cards still show the title,
// caption and a link to the observation.
(function () {
  var cards = document.querySelectorAll("[data-inat-observation]");
  if (cards.length === 0) return;
  var ids = Array.prototype.map.call(cards, function (card) {
    return card.getAttribute("data-inat-observation");
  });

  fetch("https://api.inaturalist.org/v1/observations/" + ids.map(encodeURIComponent).join(","))
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      var byId = {};
      (data.results || []).forEach(function (obs) { byId[String(obs.id)] = obs; });
      cards.forEach(function (card) {
        var obs = byId[card.getAttribute("data-inat-observation")];
        if (!obs) return;
        var photo = obs.photos && obs.photos[0];
        if (photo && photo.url) {
          var img = document.createElement("img");
          img.src = photo.url.replace("/square.", "/large.");
          img.alt = card.querySelector(".highlight__title").textContent;
          img.loading = "lazy";
          // Optional crop and rotation, set per highlight in the front matter.
          var focus = card.getAttribute("data-focus");
          var zoom = parseFloat(card.getAttribute("data-zoom"));
          var rotate = parseFloat(card.getAttribute("data-rotate"));
          var transforms = [];
          if (rotate) transforms.push("rotate(" + rotate + "deg)");
          if (zoom > 1) transforms.push("scale(" + zoom + ")");
          if (focus) {
            // focus is given as seen on the page; with the photo turned
            // 180 degrees, that point sits at the mirrored spot of the
            // original image. Rotation always turns around the centre.
            var position = focus;
            if (rotate === 180) {
              position = focus.split(/\s+/).map(function (v) {
                return (100 - parseFloat(v)) + "%";
              }).join(" ");
            }
            img.style.objectPosition = position;
            if (!rotate) img.style.transformOrigin = focus;
          }
          if (transforms.length) img.style.transform = transforms.join(" ");
          var media = card.querySelector(".highlight__media");
          media.appendChild(img);
          media.removeAttribute("aria-hidden");
        }
        var sci = card.querySelector(".highlight__sci");
        if (obs.taxon && obs.taxon.name) {
          sci.textContent = obs.taxon.name;
          sci.hidden = false;
        }
      });
    })
    .catch(function () {});
})();
