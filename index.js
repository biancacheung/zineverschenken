const aboutToggle = document.getElementById("about-toggle");
const about = document.getElementById("about");

aboutToggle.addEventListener("click", () => {
  const isOpen = aboutToggle.classList.toggle("is-open");

  about.classList.toggle("hidden", !isOpen);
  aboutToggle.setAttribute("aria-expanded", isOpen);
});

fetch("editions.json")
  .then((response) => response.json())
  .then((editions) => {
    const container = document.querySelector("#editions");
    const template = document.querySelector("#edition-template");

    editions.forEach((edition) => {
      const element = template.content.cloneNode(true);

      element.querySelector(".edition-title").textContent = edition.title;

      element.querySelector(".edition-content").textContent = edition.content;

      element.querySelector(".edition-artists-list").textContent =
        edition.artists.map((artist) => artist.name).join(", ");

      element.querySelector(".edition-pdf").href = edition.zineIssue.url;

      element.querySelector(".edition-cover-image").src =
        edition.coverImage.url;

      element.querySelector(".edition-cover").alt = edition.title;

      container.appendChild(element);
    });
  })
  .catch((error) => {
    console.error("Could not load editions:", error);
  });
