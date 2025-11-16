const dead = document.getElementById('dead')
const lost = document.getElementById('lost')

for (let i = 1; i <=9; i++) {
    console.log(`index${i}`)
    const hole = document.getElementById(`hole${i}`)
    console.log(hole.classList.contains('hole_has-mole'))
    hole.onclick = () => {
        if (hole.classList.contains('hole_has-mole')) {
            dead.textContent = Number(dead.textContent) + 1
            if (Number(dead.textContent) === 10) {
                alert('Победа!');
                dead.textContent = 0;
                lost.textContent = 0;
            }
        } else {
            lost.textContent = Number(lost.textContent) + 1
            if (Number(lost.textContent) === 5) {
                alert('Вы проиграли!');
                dead.textContent = 0;
                lost.textContent = 0;
            }
        }
    }
    

}
