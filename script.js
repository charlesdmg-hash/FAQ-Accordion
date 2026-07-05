const answers = document.querySelectorAll(".answer");
const buttons = document.querySelectorAll(".plus");


buttons.forEach((button, index) => {
    button.addEventListener("click", function () {
        const answer = answers[index];
        const icon = button.querySelector("img");

        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            icon.src = "./assets/images/icon-plus.svg";
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.src = "./assets/images/icon-minus.svg";
        }
    });
});


