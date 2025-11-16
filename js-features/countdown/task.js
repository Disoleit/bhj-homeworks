const timer = document.getElementById('timer')
const timeInterval = setInterval(() => {
    let newValue = Number(timer.textContent) - 1;
    timer.textContent = newValue;
    
    if (newValue == 0) {
        clearInterval(timeInterval);
        setTimeout(() => {
            alert('Вы победили в конкурсе!');
        }, 1000);
    }
}, 1000)