import { cards } from "./projects.js";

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
