let count = 0;


let buttonCreature = {
    name: "Needy Button",
    species: "interface creature",
    favoriteFood: "clicks",
    moods: ["sleepy", "nervous", "glowing", "dramatic", "hopeful", "confused"]
};


const output = document.querySelector("#output");
const needyButton = document.querySelector("#needy-button");
const resetButton = document.querySelector("#reset-button");

needyButton.addEventListener("click", function () {
    count = count + 1;
    let randomIndex = Math.floor(Math.random() * buttonCreature.moods.length);
    let currentMood = buttonCreature.moods[randomIndex];

    output.innerHTML = `
        <p>Button has been clicked <strong>${count}</strong> times!</p>
        <p>Current mood: <strong>${currentMood}</strong></p>
        <p>${buttonCreature.name} loves ${buttonCreature.favoriteFood}!</p>
    `;

    let randomColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    output.style.backgroundColor = randomColor;
});

resetButton.addEventListener("click", function () {
    count = 0;
    output.innerHTML = `
        <p>Button has been clicked <strong>${count}</strong> times!</p>
        <p>Current mood: <strong>Reset!</strong></p>
        <p>${buttonCreature.name} is ready for more ${buttonCreature.favoriteFood}!</p>
    `;
    output.style.backgroundColor = "white";
});
