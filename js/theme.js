// Light/dark theme toggle. Without this script the site still follows the
// device's light/dark setting; this only adds a manual override, remembered
// in localStorage (never sent anywhere).
(function () {
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var COLORS = { light: "#FAF8F5", dark: "#1C1B22" };

  function stored() {
    try {
      var t = localStorage.getItem("theme");
      return t === "light" || t === "dark" ? t : null;
    } catch (e) {
      return null;
    }
  }

  function current() {
    return stored() || (media.matches ? "dark" : "light");
  }

  // Runs in <head>, before the page paints, so there is no flash.
  var saved = stored();
  if (saved) root.setAttribute("data-theme", saved);

  function sync(button) {
    // Fixed label "Dark theme"; aria-pressed says whether it is on.
    button.setAttribute("aria-pressed", current() === "dark" ? "true" : "false");
    // Browser UI colour: match a manual choice, else follow each tag's media query.
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      var own = metas[i].getAttribute("media").indexOf("dark") > -1 ? "dark" : "light";
      metas[i].setAttribute("content", COLORS[stored() || own]);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    button.hidden = false;
    sync(button);
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", next); } catch (e) {}
      root.setAttribute("data-theme", next);
      sync(button);
    });
    media.addEventListener("change", function () { sync(button); });
  });
})();
