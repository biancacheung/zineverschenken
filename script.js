const aboutToggle = document.getElementById("about-toggle");
const about = document.getElementById("about");

aboutToggle.addEventListener("click", () => {
  const isOpen = aboutToggle.classList.toggle("is-open");

  about.classList.toggle("hidden", !isOpen);
  aboutToggle.setAttribute("aria-expanded", isOpen);
});
