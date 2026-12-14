let first = document.getElementById("first");
let last = document.getElementById("last");
let major = document.getElementById("major");
let language = document.getElementById("language");
let submitButton = document.getElementById("submit");
let outputDiv = document.getElementById("output");

submitButton.addEventListener("click", function(event) {
    event.preventDefault(); // Prevent the form from submitting and refreshing the page

    let firstName = first.value;
    let lastName = last.value;
    let studentMajor = major.value;
    let favoriteLanguage = language.value;

    outputDiv.replaceChildren();

    [
        ["First Name", firstName],
        ["Last Name", lastName],
        ["Major", studentMajor],
        ["Favorite Programming Language", favoriteLanguage]
    ].forEach(function([label, value]) {
        let detail = document.createElement("p");
        detail.textContent = `${label}: ${value}`;
        outputDiv.appendChild(detail);
    });

    let confirmationBox = document.createElement("div");
    let confirmationText = document.createElement("p");
    confirmationText.textContent = "Is this information correct?";

    let yesButton = document.createElement("button");
    yesButton.type = "button";
    yesButton.textContent = "yes";

    let noButton = document.createElement("button");
    noButton.type = "button";
    noButton.textContent = "no";

    confirmationBox.append(confirmationText, yesButton, noButton);
    outputDiv.appendChild(confirmationBox);

    yesButton.addEventListener("click", function() {
        let thankYouBox = document.createElement("div");
        thankYouBox.textContent = "Thank you for registering. Check your email for more information.";
        outputDiv.replaceChildren(thankYouBox);
    });

    noButton.addEventListener("click", function() {
        outputDiv.textContent = "Please resubmit your information.";
        first.value = "";
        last.value = "";
        major.value = "";
        language.value = "";
        first.focus();
    });
});
