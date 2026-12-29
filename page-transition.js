
/* ==========================================================================
   Portfolio Page Transition Controller
   ========================================================================== */

(function () {
  const pages = [
    "index.html",
    "biodata.html",
    "experience.html",
    "skills.html",
    "education.html",
    "project.html",
    "family.html",
    "gallery.html",
    "contact.html"
  ];

  const storageKey = "portfolioTransitionDirection";

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  // Apply entrance animation
  const savedDirection = sessionStorage.getItem(storageKey);

  if (savedDirection) {
    sessionStorage.removeItem(storageKey);

    document.body.classList.add(
      savedDirection === "next"
        ? "page-enter-next"
        : "page-enter-previous"
    );
  }

  // Handle internal page navigation
  document.addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");

    if (!link) return;

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.metaKey ||
      (link.target && link.target !== "_self")
    ) return;

    const destination = new URL(link.href, window.location.href);

    // Ignore external links
    if (destination.origin !== window.location.origin) return;

    // Ignore same-page anchor links
    if (
      destination.pathname === window.location.pathname &&
      destination.hash
    ) return;

    const targetPage = destination.pathname.split("/").pop();

    const currentIndex = pages.indexOf(currentPage);
    const targetIndex = pages.indexOf(targetPage);

    // Only animate the nine portfolio pages
    if (currentIndex === -1 || targetIndex === -1) return;

    if (currentPage === targetPage) return;

    event.preventDefault();

    const direction =
      targetIndex > currentIndex ? "next" : "previous";

    sessionStorage.setItem(storageKey, direction);

    document.body.classList.remove(
      "page-enter-next",
      "page-enter-previous"
    );

    document.body.classList.add(
      direction === "next"
        ? "page-exit-next"
        : "page-exit-previous"
    );

    setTimeout(function () {
      window.location.href = destination.href;
    }, 320);
  });
})();
