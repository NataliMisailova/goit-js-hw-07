const userName = document.querySelector("#name-input");
const userOutput = document.querySelector("#name-output");

userName.addEventListener("input", handlerInput)
function handlerInput(event) {
    const name = userName.value.trim();
    userOutput.textContent = name === "" ? "Anonymous" : name; 
}