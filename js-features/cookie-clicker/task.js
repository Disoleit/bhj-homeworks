const cookie = document.getElementById('cookie')
const counter = document.getElementById('clicker__counter')
const originalWidth = cookie.width;
const originalHeight = cookie.height;

cookie.onmousedown = () => {
    cookie.width = originalWidth + 20;
    cookie.height = originalHeight + 20;
    counter.textContent = Number(counter.textContent) + 1
}
cookie.onmouseup = () => {
    cookie.width = originalWidth
    cookie.height = originalHeight
}