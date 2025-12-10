const generateBtn = document.getElementById("generate-btn");
const sortBtn = document.getElementById("sort-btn");
let curretArray = [];

function generateElement() {
  return Math.floor(Math.random() * 100) + 1;
}
function generateArray() {
  const arr = [];
  for (let i = 0; i < 5; i++) {
    arr.push(generateElement());
  }
  return arr;
}
const generateContainer = () => document.createElement("div");

function fillArrContainer(container, array) {
  container.innerHTML = "";
  array.forEach((num) => {
    const span = document.createElement("span");
    span.textContent = num;
    container.appendChild(span);
  });
}

function isOrdered(numA, numB) {
  return numA <= numB;
}

function swapElements(array, index) {
  if (index < 0 || index >= array.length - 1) return;

  const a = array[index];
  const b = array[index + 1];

  if (!isOrdered(a, b)) {
    array[index] = b;
    array[index + 1] = a;
  }
}
function highlightCurrentEls(htmlEl, index) {
  const child1 = htmlEl.children[index];
  const child2 = htmlEl.children[index + 1];
  if (child1) child1.style.border = "2px dashed red";
  if (child2) child2.style.border = "2px dashed red";
}

generateBtn.addEventListener("click", () => {
  const arrayContainer = document.getElementById("array-container");
  const startingArray = document.getElementById("starting-array");
  Array.from(arrayContainer.children).forEach((child) => {
    if (child !== startingArray) {
      arrayContainer.removeChild(child);
    }
  });
  curretArray = generateArray();
  fillArrContainer(startingArray, curretArray);
});

sortBtn.addEventListener("click", () => {
  if (curretArray.length === 0) return;
  const startingArrayEl = document.getElementById("starting-array");
  const arrayContainer = document.getElementById("array-container");

  fillArrContainer(startingArrayEl, curretArray);
  highlightCurrentEls(startingArrayEl, 0);
  const arr = curretArray.slice();
  const n = arr.length;
  let comparisonCount = 0;
  for (let i = 0; i < n - 2; i++) {
    for (let j = 0; j < n - 1; j++) {
      comparisonCount++;
      if (comparisonCount === 1) {
        if (!isOrdered(arr[j], arr[j + 1])) {
          swapElements(arr, j);
        }
      } else {
        const stepContainer = generateContainer();
        fillArrContainer(stepContainer, arr);
        highlightCurrentEls(stepContainer, j);
        arrayContainer.appendChild(stepContainer);

        if (!isOrdered(arr[j], arr[j + 1])) {
          swapElements(arr, j);
        }
      }
    }
  }
  const finalContainer = generateContainer();
  fillArrContainer(finalContainer, arr);
  arrayContainer.appendChild(finalContainer);
});
