
function askNumber(whatNumber) {

    let userNumber = prompt("Guess a number between 1 and 10:");

  
    if (userNumber === null) {
        $("#output").html("<p>You canceled the prompt. Try again!</p>");
        return;
    }


    userNumber = parseInt(userNumber);

    if (isNaN(userNumber)) {
        $("#output").html("<p class='incorrect'>That's not a number! Please enter a valid number.</p>");
        return;
    }


    if (userNumber === whatNumber) {
        $("#output").html(`
            <p class='correct'>🎉 Correct! The number was ${whatNumber}.</p>
            <p>You guessed it right!</p>
        `);
    } else {
        $("#output").html(`
            <p class='incorrect'>❌ Incorrect! The number was ${whatNumber}.</p>
            <p>Try again!</p>
        `);
    }
}


$(document).ready(function() {

    let randomNumber = Math.floor(Math.random() * 10) + 1;


    $("#good-button").click(function() {

        askNumber(randomNumber);
    });
});
