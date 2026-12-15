/* CUTECH Student Showcase
   JavaScript is used only for the responsive navigation and student search.
   Student cards and their content are written directly in index.html.
*/
document.addEventListener("DOMContentLoaded", () => {
  // Responsive hamburger navigation
  const hamburgerButton = document.querySelector(".hamburger-button");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (hamburgerButton && mobileMenu) {
    const menuLinks = mobileMenu.querySelectorAll("a");

    function openMenu() {
      mobileMenu.classList.add("active");
      hamburgerButton.setAttribute("aria-expanded", "true");
      hamburgerButton.setAttribute("aria-label", "Close navigation menu");
      mobileMenu.setAttribute("aria-hidden", "false");
      document.body.classList.add("menu-open");
    }

    function closeMenu() {
      mobileMenu.classList.remove("active");
      hamburgerButton.setAttribute("aria-expanded", "false");
      hamburgerButton.setAttribute("aria-label", "Open navigation menu");
      mobileMenu.setAttribute("aria-hidden", "true");
      document.body.classList.remove("menu-open");
    }

    hamburgerButton.addEventListener("click", () => {
      const isOpen = hamburgerButton.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" &&
          hamburgerButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        hamburgerButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) closeMenu();
    });
  }

  // Search filters the HTML cards; it does not create or render cards.
  const searchInput = document.querySelector("#student-search");
  const studentCards = document.querySelectorAll("#student-grid .student-card");
  const emptyMessage = document.querySelector("#student-empty");

  if (searchInput && studentCards.length && emptyMessage) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      let visibleCount = 0;

      studentCards.forEach((card) => {
        const searchableText = card.textContent.toLocaleLowerCase();
        const matches = searchableText.includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      emptyMessage.hidden = visibleCount > 0;
    });
  }
});
