const SQUARE_COUNT = 100;
const TIMER_SPEED = 16.6;
const SPEED = 5;
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#square").addEventListener("click", () => {
        alert("OMG YOU CLICKED ME!");
    });
    document.querySelector("#square").addEventListener("mouseover", () => {
        document.querySelector("#square").style.backgroundColor = "yellow";
    });
    document.querySelector("#square").addEventListener("mouseout", () => {
        document.querySelector("#square").style.backgroundColor = "";
    });

    let box = document.querySelector("#box");

    for (let i = 0; i < SQUARE_COUNT; i++) {
        //Make an element, but its not snything or on
        let square = document.createElement("img");
        //Set the attributes/properties of that element
        square.src = "laughing_man.jpg";
        square.alt = "Catch the laughing man!";
        square.className = "square";
        square.addEventListener("mouseover", () => {
            square.src = "orochimaru.jpg";
        });
        square.addEventListener("mouseout", () => {
            square.src = "laughing_man.jpg";
        });
        box.appendChild(square);
    }
    Array.from(box.children).forEach((element) => {
        const parent = element.parentElement;
        const maxX = parent.clientWidth - element.clientWidth;
        const maxY = parent.clientHeight - element.clientHeight;

        let dx = SPEED * (Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);

        let x =parseInt(element.style.left) || 225;
        let y = parseInt(element.style.top) || 175;
        setInterval(() => {

            if (x <= 0 || x >= maxX) {
                dx *= -1;
                element.style.borderColor = "red";
            }
            if (y <= 0 || y >= maxY) {
                dy *= -1;
                element.style.borderColor = "red";
            }
            x += dx;
            y += dy;

            element.style.left = x + "px";
            element.style.top = y + "px";
        }, TIMER_SPEED);
    });
});