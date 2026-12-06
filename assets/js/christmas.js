document.addEventListener("DOMContentLoaded", function () {
  const siteTitle = document.querySelector("#main-header .nav-left > a");
  if (!siteTitle || siteTitle.querySelector(".christmas-hat-anchor")) return;

  const anchor = document.createElement("span");
  anchor.className = "christmas-hat-anchor";
  anchor.setAttribute("aria-hidden", "true");
  siteTitle.appendChild(anchor);
});
