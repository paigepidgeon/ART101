let count = 0;


let buttonCreature = {
    name: "Needy Button",
    species: "interface creature",
    favoriteFood: "clicks",
    moods: ["sleepy", "nervous", "glowing", "dramatic", "hopeful", "confused"]
};


$(document).ready(function() {

    $("#needy-button").click(function() {

        count = count + 1;

        let randomIndex = Math.floor(Math.random() * buttonCreature.moods.length);
        let currentMood = buttonCreature.moods[randomIndex];


        console.log("Count:", count);
        console.log("Random Mood:", currentMood);

  
        $("#output").html(`
            <p>Button has been clicked <strong>${count}</strong> times!</p>
            <p>Current mood: <strong>${currentMood}</strong></p>
            <p>${buttonCreature.name} loves ${buttonCreature.favoriteFood}!</p>
        `);

        let randomColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        $("#output").css("background-color", randomColor);
    });


    $("#reset-button").click(function() {
        count = 0;
        $("#output").html(`
            <p>Button has been clicked <strong>${count}</strong> times!</p>
            <p>Current mood: <strong>Reset!</strong></p>
            <p>${buttonCreature.name} is ready for more ${buttonCreature.favoriteFood}!</p>
        `);
        $("#output").css("background-color", "white");
        console.log("Count reset to 0");
    });
});
