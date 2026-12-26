// Image map resizing
window.addEventListener("load", function () {const result = imageMapResize();});

// Littlefoot footnotes
littlefoot.littlefoot()

// Mission Roadmap modals
const open = document.getElementById("open")
const modal_container = document.getElementById("modal_container");
const close = document.getElementById("close")

open.addEventListener("click", () => {
    modal_container.classList.add("show");
});

close.addEventListener("click", () => {
    modal_container.classList.remove("show");
});