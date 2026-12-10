let environmentTitle = "The Sploink Waiting World";

let environmentElements = [
    "web-covered sky",
    "spiderweb",
    "the quiet waiting place"
];

let mainEntity = {
    name: "Mr. Sploink",
    type: "spider",
    mood: "patient",
    isWaiting: true,
    favoriteElement: environmentElements[1]
};

let discoveryCount = 0;

$(document).ready(function () {
    $("#show-title").click(function () {
        $("#environment-output").html("<p>The world is called <strong>" + environmentTitle + "</strong>.</p>");
        console.log("Environment title:", environmentTitle);
    });

    $("#show-elements").click(function () {
        let elementsList = "<ul>";
        for (let index = 0; index < environmentElements.length; index++) {
            elementsList += "<li>" + environmentElements[index] + "</li>";
        }
        elementsList += "</ul>";
        $("#environment-output").html("<p>Things in this world:</p>" + elementsList);
        console.log("Environment elements:", environmentElements);
    });

    $("#show-entity").click(function () {
        let waitingStatus = mainEntity.isWaiting ? "waiting for a visitor" : "exploring";
        $("#environment-output").html(
            "<p><strong>" + mainEntity.name + "</strong> is a " + mainEntity.mood + " " +
            mainEntity.type + ", " + waitingStatus + ". Favorite detail: " +
            mainEntity.favoriteElement + ".</p>"
        );
        console.log("Main entity:", mainEntity);
    });

    $("#count-clicks").click(function () {
        discoveryCount++;
        $("#environment-output").html(
            "<p>You have made <strong>" + discoveryCount + "</strong> discoveries.</p>"
        );
        console.log("Discovery count:", discoveryCount);
    });
});
