// Завдання 1 — Gallery keyboard navigation
const gallery = document.querySelector(".gallery");
const images = document.querySelectorAll(".gallery .image");
let currentIndex = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % images.length;
  } else if (e.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
  } else {
    return;
  }

  const image = images[currentIndex];
  const offsetLeft = image.offsetLeft - gallery.offsetLeft;
  gallery.scrollTo({ left: offsetLeft, behavior: "smooth" });
});

// Завдання 2 — Create and destroy boxes
function createBoxes(amount) {
  const container = document.getElementById("boxes");
  for (let i = 0; i < amount; i++) {
    const div = document.createElement("div");
    const size = 30 + i * 10;
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    div.style.width = size + "px";
    div.style.height = size + "px";
    div.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    container.appendChild(div);
  }
}

function destroyBoxes() {
  document.getElementById("boxes").innerHTML = "";
}

document
  .querySelector('[data-action="render"]')
  .addEventListener("click", () => {
    const amount = parseInt(
      document.querySelector("#controls input").value,
      10,
    );
    if (!isNaN(amount) && amount >= 0) createBoxes(amount);
  });

document
  .querySelector('[data-action="destroy"]')
  .addEventListener("click", destroyBoxes);
