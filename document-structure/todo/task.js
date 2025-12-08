const taskInput = document.getElementById('task__input')
const tasksList = document.getElementById('tasks__list')

function textInsert(task){
    const newTask = document.createElement('div')
    newTask.classList.add('task')
    tasksList.appendChild(newTask);
    newTask.innerHTML =
        `<div class="task__title">
        ${task}
        </div>
        <a href="#" class="task__remove">&times;</a>`;

        const removeBtn = newTask.querySelector('.task__remove');
            removeBtn.onclick = () => {
            newTask.remove();
    };
    console.log(task)

}


taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && taskInput.value != '') {
        // console.log(taskInput.value);
        textInsert(taskInput.value)
        taskInput.value = '';
    }
      
}); 


