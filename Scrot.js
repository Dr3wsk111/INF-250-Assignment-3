const button = document.getElementById("themeBtn");
const message = document.getElementById("themeMessage");

button.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        message.textContent = "Current Theme: Dark Mode";
    } else {
        message.textContent = "Current Theme: Light Mode";
    }

});