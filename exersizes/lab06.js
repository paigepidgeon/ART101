
let following = false;

const creature = document.querySelector("#creature");
const thought = document.querySelector("#thought");
const status = document.querySelector("#status");

creature.addEventListener("click", function () {
  creature.classList.toggle("transformed");
  status.textContent = "The creature changed shape.";
});

creature.addEventListener("mouseenter", function () {
  thought.style.display = "block";
  status.textContent = "The creature revealed a thought.";
});

creature.addEventListener("mouseleave", function () {
  thought.style.display = "none";
  status.textContent = "The thought disappeared.";
});

document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    following = !following;
    if (following) {
      creature.classList.add("following");
      status.textContent = "The creature is now following your cursor. Press Space to stop.";
    } else {
      creature.classList.remove("following");
      status.textContent = "The creature stopped following your cursor. Press Space to start.";
    }
  }
});

document.addEventListener("mousemove", function (event) {
  if (following) {
    creature.style.left = `${event.pageX - 60}px`;
    creature.style.top = `${event.pageY - 60}px`;
  }
});
