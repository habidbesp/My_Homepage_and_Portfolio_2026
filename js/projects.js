import data from "../data/projects.json" with { type: "json" };
import createCard from "./card.js";

const { projects } = data;

const displayCards = () => {
  return projects.map((project) => createCard(project)).join("");
};

export const projectsWrapper = document.querySelector(".projects-wrapper");

projectsWrapper.innerHTML = displayCards();

/** @type {NodeListOf<HTMLElement>} */
export const cards = document.querySelectorAll(".card");
