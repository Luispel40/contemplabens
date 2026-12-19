export function initializeNavigation() {
  const menuButton = document.querySelector("#hamburgerBtn");
  const closeButton = document.querySelector("#closeMenu");
  const menu = document.getElementById("menuNav");

  menuButton?.addEventListener("click", () => menu?.classList.toggle("active"));
  closeButton?.addEventListener("click", () => menu?.classList.remove("active"));

  document.getElementById("reloadPageButton")?.addEventListener("click", event => {
    event.preventDefault();
    location.reload();
  });
}
