const answer = document.querySelector(".answer");
const button = document.querySelector(".plus");
const minus = document.querySelector("button img");



button.addEventListener ("click", function() {
    answer.style.maxHeight = answer.scrollHeight + "px";
    answer.style.overflow = "visible";
    minus.src = "/assets/images/icon-minus.svg"
});
