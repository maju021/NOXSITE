(function () {
  "use strict";
  var root = document.documentElement;
  var toast = document.querySelector("[data-toast]");
  var toastTimer;
  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 2600);
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("nox-theme", theme); } catch (error) {}
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      var label = button.querySelector("span");
      if (label) label.textContent = theme === "dark" ? "حالت روز" : "حالت شب";
      button.setAttribute("aria-label", theme === "dark" ? "فعال‌کردن حالت روز" : "فعال‌کردن حالت شب");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#09090d" : "#f7f6f9");
  }
  var initialTheme = "dark";
  try { initialTheme = localStorage.getItem("nox-theme") || "dark"; } catch (error) {}
  applyTheme(initialTheme === "light" ? "light" : "dark");
  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", async function () {
      var value = button.getAttribute("data-copy") || "";
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
        else {
          var field = document.createElement("textarea");
          field.value = value; field.style.position = "fixed"; field.style.opacity = "0";
          document.body.appendChild(field); field.select();
          var copied = document.execCommand("copy"); field.remove();
          if (!copied) throw new Error("copy unavailable");
        }
        notify("اطلاعات تماس کپی شد.");
      } catch (error) { notify("کپی خودکار ممکن نیست؛ متن: " + value); }
    });
  });
  var filters = document.querySelectorAll("[data-filter]");
  if (filters.length) {
    var cards = document.querySelectorAll("[data-category]");
    var empty = document.querySelector("[data-filter-empty]");
    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        var category = button.getAttribute("data-filter");
        var visible = 0;
        filters.forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        cards.forEach(function (card) {
          var show = category === "all" || card.getAttribute("data-category") === category;
          card.hidden = !show;
          if (show) visible++;
        });
        if (empty) empty.hidden = visible !== 0;
      });
    });
  }
  var contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      var data = new FormData(contactForm);
      var message = [
        "درخواست همکاری با NOX",
        "نام: " + data.get("name"),
        "راه ارتباطی: " + data.get("reply"),
        "خدمت: " + data.get("service"),
        "توضیحات: " + data.get("details")
      ].join("\n");
      var url = "https://t.me/MAJU021?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
      notify("متن درخواست آماده شد؛ ارسال را در تلگرام تأیید کنید.");
    });
  }
})();