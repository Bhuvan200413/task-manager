let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks(filter = 'all') {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  const filtered = tasks.filter(task => 
    filter === 'all' || 
    (filter === 'completed' && task.completed) ||
    (filter === 'pending' && !task.completed)
  );
  
  filtered.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task' + (task.completed ? ' completed' : '');
    li.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <button onclick="deleteTask(${index})">Delete</button>
    `;
    li.onclick = () => toggleComplete(index);
    list.appendChild(li);
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask(e) {
  e.preventDefault();
  const title = document.getElementById('taskTitle').value.trim();
  const desc = document.getElementById('taskDesc').value.trim();
  if (title === '') return;

  tasks.push({ title, description: desc, completed: false });
  renderTasks();
  document.getElementById('taskForm').reset();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function filterTasks(filter) {
  renderTasks(filter);
}

document.getElementById('taskForm').addEventListener('submit', addTask);
renderTasks();
