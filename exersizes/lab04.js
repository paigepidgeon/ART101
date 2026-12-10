let count = 0;

let buttonCreature = {
    name: "The Midnight Moth",
    species: "a tiny gothic interface spirit",
    favoriteFood: "moonlight and pixel crumbs",
    moods: ["drowsy", "curious", "glowing", "dramatic", "mischievous", "hopeful"]
};

$(document).ready(function () {
    $("#needy-button").click(function () {
        count = count + 1;

        let arrayPosition = count - 1;
        let currentMood = buttonCreature.moods[arrayPosition];

        console.log(count);
        console.log(arrayPosition);
        console.log(currentMood);

        let message;
        if (currentMood === undefined) {
            message = "<p>You have discovered every mood.</p>";
        } else {
            message = "<p>You clicked me " + count + " times.</p>";
            message = message + "<p>My current mood is " + currentMood + ".</p>";
            message = message + "<p>My name is " + buttonCreature.name + ".</p>";
            message = message + "<p>I am " + buttonCreature.species + ".</p>";
            message = message + "<p>My favorite food is " + buttonCreature.favoriteFood + ".</p>";
        }

        $("#output").html(message);
    });

    $("#reset-button").click(function () {
        count = 0;
        $("#output").html("<p>The mood sequence is ready to start again.</p>");
        console.log("Count reset to 0");
    });
});
