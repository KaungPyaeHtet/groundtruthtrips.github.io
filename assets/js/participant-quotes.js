// Participants list: long quotes show their first three lines with a
// "More" button to expand them. Without JavaScript the full quote shows.
document.querySelectorAll(".participant__quote").forEach(function (quote) {
  quote.classList.add("is-clamped");
  if (quote.scrollHeight <= quote.clientHeight + 1) {
    quote.classList.remove("is-clamped");
    return;
  }
  var button = document.createElement("button");
  button.type = "button";
  button.className = "participant__more";
  button.textContent = "More";
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", function () {
    var expanded = quote.classList.toggle("is-clamped") === false;
    button.textContent = expanded ? "Less" : "More";
    button.setAttribute("aria-expanded", String(expanded));
  });
  quote.insertAdjacentElement("afterend", button);
});
