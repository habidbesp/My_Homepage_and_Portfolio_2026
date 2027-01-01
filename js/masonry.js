import { cards } from "./projects.js";
import { projectsWrapper } from "./projects.js";

const cardHeights = [];
cards.forEach((card) => {
  const cardHeight = card.getBoundingClientRect().height;
  cardHeights.push(cardHeight);
});

const gapRow = 32;
const columns = [];
columns[0] = cardHeights[0];
columns[1] = cardHeights[1];
columns[2] = cardHeights[2];

const grid = [
  [], // Column 1
  [], // Column 2
  [], // Column 3
];

grid[0][0] = cards[0];
grid[1][0] = cards[1];
grid[2][0] = cards[2];

for (let i = 3; i < cards.length; i++) {
  const colSmall = columns.reduce(
    (acc, currVal, index) => {
      if (currVal < acc.minHeightCol) {
        return { minHeightCol: currVal, index };
      }
      return acc;
    },
    { minHeightCol: Infinity, index: -1 },
  );
  columns[colSmall.index] += gapRow + cardHeights[i];

  grid[colSmall.index].push(cards[i]);
}

for (let col of grid) {
  let columnGrid = document.createElement("div");
  columnGrid.classList.add("column-grid");

  for (let element of col) {
    columnGrid.appendChild(element);
  }
  projectsWrapper.appendChild(columnGrid);
}
