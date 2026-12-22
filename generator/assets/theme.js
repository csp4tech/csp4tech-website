/* Sets light or dark mode before the page paints, so there is no flash.
   Dark is the site's default look (owner's choice, Dec 2026). A visitor who
   picks light with the sun/moon button keeps light on every page. Loaded as
   a small file because the site's security policy does not allow inline
   scripts. */
(function () {
  var t = "dark";
  try {
    if (localStorage.getItem("csp-theme") === "light") t = "light";
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", t);
})();
