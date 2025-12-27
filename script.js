let bgContainerEl = document.getElementById("bgContainer");
let headingEl = document.getElementById("heading");
let themeUserInputEl = document.getElementById("themeUserInput");

function changeTheme(event) {
    if (event.key === "Enter") { // Check if Enter key is pressed
        let userInput = themeUserInputEl.value.trim(); // Get user input & remove spaces

        if (userInput === "Light") {
            bgContainerEl.style.backgroundImage = "url('https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/change-theme-light-bg.png')";
            headingEl.style.color = "black"; // Light theme: Black text
        } else if (userInput === "Dark") {
            bgContainerEl.style.backgroundImage = "url('https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/change-theme-dark-bg.png')";
            headingEl.style.color = "white"; // Dark theme: White text
        } else {
            alert("Enter a valid theme"); // Show alert for invalid input
        }
    }
}

themeUserInputEl.addEventListener("keydown", changeTheme); // Listen for Enter key