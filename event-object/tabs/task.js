const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab__content');

tabs.forEach((element, index) => {
    console.log(element)
    element.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('tab_active'));
        element.classList.add('tab_active')
        console.log(tabs)
        contents.forEach(c => c.classList.remove('tab__content_active'))
        contents[index].classList.add('tab__content_active')
    })

});
