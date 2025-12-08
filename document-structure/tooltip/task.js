const hrefs = document.querySelectorAll('.has-tooltip');


hrefs.forEach(a => {
    const title = document.createElement('div');
    title.className = 'tooltip';
    title.textContent = a.title;
    a.after(title);
    title.style.left = a.getBoundingClientRect().left + 'px';
    const tooltip = a.nextElementSibling;
    a.addEventListener('click', (e) => {
        e.preventDefault();
        console.log(a['title'])
        if (tooltip.classList.contains('tooltip_active')) {
            tooltip.classList.remove('tooltip_active')
        } else {
            tooltip.classList.add('tooltip_active')
        }
    })
});

