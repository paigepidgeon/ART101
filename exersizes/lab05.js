
function askNumber(whatNumber) {

    let userNumber = prompt("Guess a number between 1 and 10:");

    if (userNumber === null) {
        document.querySelector("#output").innerHTML = "<p>You canceled the prompt. Try again!</p>";
        return;
    }

    userNumber = Number(userNumber.trim());

    if (!Number.isInteger(userNumber) || userNumber < 1 || userNumber > 10) {
        document.querySelector("#output").innerHTML =
            "<p class='incorrect'>Enter a whole number from 1 to 10.</p>";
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
