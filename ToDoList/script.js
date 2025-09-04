document.addEventListener('DOMContentLoaded', () => {

    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    const getTasks = () => JSON.parse(localStorage.getItem('tasks')) || [];
    const saveTasks = (tasks) => localStorage.setItem('tasks', JSON.stringify(tasks));

    function checkAndClearTasksOnNewDay() {
        const today = new Date().toISOString().split('T')[0];
        const lastVisitDate = localStorage.getItem('lastVisitDate');

        if (lastVisitDate !== today) {
            // É um novo dia ou a primeira visita, limpa as tarefas.
            saveTasks([]);
            localStorage.setItem('lastVisitDate', today);
        }
    }

    function renderTask(task) {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        taskItem.setAttribute('data-id', task.id);
        if (task.completed) {
            taskItem.classList.add('completed');
        }

        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.textContent = task.text;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTaskCompleted(task.id));

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.innerHTML = '<i class="fas fa-trash-alt"></i>';
        deleteButton.setAttribute('aria-label', `Delete task: ${task.text}`);
        deleteButton.addEventListener('click', () => deleteTask(task.id));

        taskItem.appendChild(textSpan);
        taskItem.appendChild(checkbox);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    }

    function loadTasks() {
        taskList.innerHTML = '';
        const tasks = getTasks();
        tasks.forEach(renderTask);
    }

    function addTask(event) {
        event.preventDefault();
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }

        const tasks = getTasks();
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);
        saveTasks(tasks);
        renderTask(newTask);

        taskInput.value = '';
        taskInput.focus();
    }

    function deleteTask(id) {
        const taskItem = document.querySelector(`[data-id='${id}']`);
        if (!taskItem) return;

        taskItem.classList.add('removing');
        taskItem.addEventListener('animationend', () => {
            let tasks = getTasks();
            tasks = tasks.filter(task => task.id !== id);
            saveTasks(tasks);
            taskItem.remove();
        });
    }

    function toggleTaskCompleted(id) {
        const taskItem = document.querySelector(`[data-id='${id}']`);
        if (!taskItem) return;

        taskItem.classList.toggle('completed');
        const tasks = getTasks();
        const taskIndex = tasks.findIndex(task => task.id === id);
        if (taskIndex > -1) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            saveTasks(tasks);
        }
    }

    checkAndClearTasksOnNewDay();
    loadTasks();
    taskForm.addEventListener('submit', addTask);
});