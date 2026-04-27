const imgs = document.querySelectorAll("image")

imgs[0].classList.add("visible")

console.log(active)

function clear(img){
    img.classList.remove("visible")
}
function next() {
    imgs.forEach(clear)
    active++
    if (active+1 > imgs.length){
        active = 0
    };
    imgs[active].classList.add("visible")
}

function previous() {
    imgs.forEach(clear)
    active--
    imgs[active].classList.add("visible")
}

