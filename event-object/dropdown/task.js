const value = document.querySelector('.dropdown__value')
const list = document.querySelector('.dropdown__list')
value.onclick = () => list.classList.add('dropdown__list_active')

const links = document.querySelectorAll('.dropdown__link')

links.forEach((link) => {
    link.addEventListener('click', () => {
        event.preventDefault()
        console.log(link.textContent);
        list.classList.remove('dropdown__list_active');
        value.textContent = link.textContent;
    });
});
