import data from "../data/projects.json" with { type: "json" };

const { projects } = data;

const card = (project) => {
  return `<article class="card">
          <div class="card-content">
            <div class="media-wrapper">
                ${
                  project.video
                    ? `<video
                    data-src="${project.video}"
                    poster="${project.poster}"
                    preload="none"
                    muted
                    loop
                    playsinline
                    ></video>`
                    : `<picture>
                            <img src="${project.poster}" />
                        </picture>`
                }  
            
                ${
                  project.video
                    ? `<span class="play-badge">
                    <svg aria-hidden="true" class="icon">
                    <use
                        href="assets/icons/sprites/icon-sprite.svg#icon-play"
                    ></use>
                    </svg>
                </span>`
                    : ""
                }
            </div>
            <div class="card-info">
              <div class="card-header">
                <h3 class="text-heading-lg-monospace text-accent-primary">
                  ${project.title}
                </h3>
    
                <div class="scope">

                    ${
                      project.scope === "full-stack"
                        ? `<svg aria-hidden="true" class="icon">
                    <use
                      href="assets/icons/sprites/icon-sprite.svg#icon-monitor"
                    ></use>
                  </svg>
                  <svg aria-hidden="true" class="icon">
                    <use
                      href="assets/icons/sprites/icon-sprite.svg#icon-server"
                    ></use>
                  </svg>`
                        : project.scope === "frontend"
                          ? `<svg aria-hidden="true" class="icon">
                    <use
                      href="assets/icons/sprites/icon-sprite.svg#icon-monitor"
                    ></use>
                  </svg>`
                          : project.scope === "backend"
                            ? `<svg aria-hidden="true" class="icon">
                    <use
                      href="assets/icons/sprites/icon-sprite.svg#icon-server"
                    ></use>
                  </svg>`
                            : ""
                    }
                  <span class="text-location-monospace">${project.scope}</span>
                </div>
              </div>
              <div class="card-description">
              ${project.description.map((parag) => `<p class="text-paragraph-monospace">${parag}</p>`).join("")}
            
              </div>
              <div class="card-tech-badges">
                ${project.technologies.map((tech) => `<span class="badge text-code-monospace">${tech}</span>`).join("")}
              </div>
              <div class="card-links">
                <a
                  href="${project.links.repository}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-link"
                >
                  <div class="icon-wrapper">
                    <svg aria-hidden="true" class="icon">
                      <use
                        href="assets/icons/sprites/icon-sprite.svg#icon-github"
                      ></use>
                    </svg>
                  </div>
                  <span class="text-media-monospace">Source Code</span>
                </a>
                <a
                  href="${project.links.demo}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-link"
                >
                  <div class="icon-wrapper">
                    <svg aria-hidden="true" class="icon">
                      <use
                        href="assets/icons/sprites/icon-sprite.svg#icon-external-link"
                      ></use>
                    </svg>
                  </div>
                  <span class="text-media-monospace">Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        </article>`;
};

const projectsWrapper = document.querySelector(".projects-wrapper");

const displayCards = () => {
  return projects.map((project) => card(project)).join("");
};

projectsWrapper.innerHTML = displayCards();

/** @type {NodeListOf<HTMLElement>} */
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const mediaWrapper = card.querySelector(".media-wrapper");

  const video = mediaWrapper.querySelector("video");
  if (!video) return;

  /** @type {HTMLElement | null} */
  const playBadge = mediaWrapper.querySelector(".play-badge");
  if (playBadge) {
    mediaWrapper.addEventListener("mouseenter", async () => {
      try {
        playBadge.style.opacity = "0";

        if (!video.hasAttribute("src") && video.dataset.src) {
          video.src = video.dataset.src;
        }

        await video.play();
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    });

    mediaWrapper.addEventListener("mouseleave", () => {
      playBadge.style.opacity = "1";
      video.pause();
      video.currentTime = 0;
    });
  }
});
