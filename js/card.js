const createCard = (project) => {
  const displayDescription = () => {
    return project.description
      .map(
        (paragraph) => `<p class="text-paragraph-monospace">${paragraph}</p>`,
      )
      .join("");
  };

  const displayBadges = () => {
    return project.technologies
      .map((tech) => `<span class="badge text-code-monospace">${tech}</span>`)
      .join("");
  };

  const scopeIcons = {
    "full-stack": ["monitor", "server"],
    frontend: ["monitor"],
    backend: ["server"],
  };

  const displayScopeIcons = (scope) => {
    return (scopeIcons[scope] ?? [])
      .map(
        (iconId) => `<svg aria-hidden="true" class="icon">
                        <use
                        href="assets/icons/sprites/icon-sprite.svg#icon-${iconId}"
                        ></use>
                    </svg>`,
      )
      .join("");
  };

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
                            <img src="${project.poster}" alt="${project.title}" loading="lazy"/>
                        </picture>`
                }  
            
                ${
                  (project.video &&
                    `<span class="play-badge">
                    <svg aria-hidden="true" class="icon">
                    <use
                        href="assets/icons/sprites/icon-sprite.svg#icon-play"
                    ></use>
                    </svg>
                </span>`) ??
                  ""
                }
            </div>
            <div class="card-info">
              <div class="card-header">
                <h3 class="text-heading-lg-monospace text-accent-primary">
                  ${project.title}
                </h3>
    
                <div class="scope">

                ${displayScopeIcons(project.scope)}

                  <span class="text-location-monospace">${project.scope}</span>
                </div>
              </div>
              <div class="card-description">
              ${displayDescription()}
            
              </div>
              <div class="card-tech-badges">
                ${displayBadges()}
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

export default createCard;
