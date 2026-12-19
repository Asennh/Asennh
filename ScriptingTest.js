const text = document.getElementById("Test");
const button = document.getElementById("Button");

const textArray = ["Text1", "Text2", "Text3"];

let index = 0;

button.addEventListener("click", () => {SetText()})

function SetText()
{
    text.textContent = textArray[index++];
    if (index >= textArray.length)
        index = 0;
}