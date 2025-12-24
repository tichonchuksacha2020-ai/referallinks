// ❄ Генератор новорічного снігу
function snow() {
    let snow = document.createElement("div");
    snow.classList.add("snowflake");
    snow.style.position = "fixed";
    snow.style.top = "-10px";
    snow.style.left = Math.random() * window.innerWidth + "px";
    snow.style.width = "5px";
    snow.style.height = "5px";
    snow.style.background = "white";
    snow.style.borderRadius = "50%";
    snow.style.opacity = Math.random();
    snow.style.animation = "fall 5s linear";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 5000);
}

setInterval(snow, 80);