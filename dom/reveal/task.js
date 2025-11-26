
const reveal = document.querySelectorAll('.reveal');

function isVisible(element) {
    const { top, bottom } = element.getBoundingClientRect();
    if (bottom < 0) {
        return false;
    } else if (top > window.innerHeight) {
        return false;
    }
    return true;
}

function checkVisibility() {
    reveal.forEach(element => {
        if (isVisible(element)) {
            element.classList.add('reveal_active');
        } else {
            element.classList.remove('reveal_active');
        }
    });
}

document.addEventListener('scroll', checkVisibility);