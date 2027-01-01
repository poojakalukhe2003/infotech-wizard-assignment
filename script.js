(() => {
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const mobileLinks = document.querySelectorAll(".mobile-nav__item, .mobile-drawer__cta");

  if (!menuToggleBtn || !drawerBackdrop || !drawerCloseBtn) return;

  const openDrawer = () => {
    drawerBackdrop.classList.add("is-open");
    drawerBackdrop.setAttribute("aria-hidden", "false");
    menuToggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    drawerCloseBtn.focus();
  };

  const closeDrawer = () => {
    drawerBackdrop.classList.remove("is-open");
    drawerBackdrop.setAttribute("aria-hidden", "true");
    menuToggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    menuToggleBtn.focus();
  };

  menuToggleBtn.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);

  drawerBackdrop.addEventListener("click", (event) => {
    if (event.target === drawerBackdrop) {
      closeDrawer();
    }
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawerBackdrop.classList.contains("is-open")) {
      closeDrawer();
    }
  });
})();
