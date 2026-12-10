
function askNumber(whatNumber) {

    let userNumber = prompt("Guess a number between 1 and 10:");

  
    if (userNumber === null) {
        document.querySelector("#output").innerHTML = "<p>You canceled the prompt. Try again!</p>";
        return;
    }


    userNumber = parseInt(userNumber);

    if (isNaN(userNumber)) {
        document.querySelector("#output").innerHTML = "<p class='incorrect'>That's not a number! Please enter a valid number.</p>";
        return;
    }


    if (userNumber === whatNumber) {
        document.querySelector("#output").innerHTML = `
            <p class='correct'>🎉 Correct! The number was ${whatNumber}.</p>
            <p>You guessed it right!</p>
        `;
    } else {
        document.querySelector("#output").innerHTML = `
            <p class='incorrect'>❌ Incorrect! The number was ${whatNumber}.</p>
            <p>Try again!</p>
        `;
    }
}


let randomNumber = Math.floor(Math.random() * 10) + 1;

document.querySelector("#good-button").addEventListener("click", function () {
    askNumber(randomNumber);
});
