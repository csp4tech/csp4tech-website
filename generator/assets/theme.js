/* Sets light or dark mode before the page paints, so there is no flash.
   Light is the site's default look (owner's choice, Dec 2026). A visitor who
   picks dark with the sun/moon button keeps dark on every page. Loaded as a
   small file because the site's security policy does not allow inline
   scripts. */
(function () {
  var t = "light";
  try {
    if (localStorage.getItem("csp-theme") === "dark") t = "dark";
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", t);
})();
