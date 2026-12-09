const styleButton = document.querySelector("#style-button");
const profile = document.querySelector(".profile");

styleButton.addEventListener("click", function () {
    profile.classList.toggle("alternate");
});
