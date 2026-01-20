const buttonElm = document.querySelector("button");
const span = document.querySelector("span");
const container = document.querySelector(".container");

const currentColor = localStorage.getItem("color") || "#f5f7fb";
container.style.backgroundColor = currentColor;

const changeColor = () => {
    const red = Math.floor(Math.random() * 256).toString(16);
    const blue = Math.floor(Math.random() * 256).toString(16);
    const green = Math.floor(Math.random() * 256).toString(16);

    const color = "#" + red + green + blue;
    container.style.backgroundColor = color;
    span.textContent = `${color}`

    localStorage.setItem("color", color);
}


buttonElm.addEventListener("click", changeColor);