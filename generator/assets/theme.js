/* Sets light or dark mode before the page paints, so there is no flash.
   A visitor's own choice (sun/moon button) wins; otherwise the site follows
   the device setting. Loaded as a small file because the site's security
   policy does not allow inline scripts. */
(function () {
  try {
    var t = localStorage.getItem("csp-theme");
    if (t !== "dark" && t !== "light") {
      t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
