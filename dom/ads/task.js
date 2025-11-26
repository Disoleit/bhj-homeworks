const rotators = document.querySelectorAll('.rotator__case')
let position = 0;
const maxPosition = rotators.length;

setInterval(()=>{
    if (position < maxPosition) {
        rotators.forEach(element => {
            element.classList.remove('rotator__case_active')
        });
        rotators[position] = rotators[position].classList.add('rotator__case_active')
        position += 1
    } else {
        position = 0;
    }
    
},1000)





