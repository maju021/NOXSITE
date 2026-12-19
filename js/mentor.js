(function () {
  "use strict";

  var root = document.querySelector("[data-contact-root]");
  if (!root) return;

  var panel = root.querySelector("#mentorContactPanel");
  var openButton = root.querySelector("[data-open-contact]");
  var closeButton = root.querySelector("[data-close-contact]");

  if (!panel || !openButton || !closeButton) return;

  function setOpen(isOpen) {
    panel.hidden = !isOpen;
    openButton.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) closeButton.focus();
    else openButton.focus();
  }

  openButton.addEventListener("click", function () {
    setOpen(panel.hidden);
  });

  closeButton.addEventListener("click", function () {
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });

  document.addEventListener("click", function (event) {
    if (!panel.hidden && !root.contains(event.target)) setOpen(false);
  });
})();
