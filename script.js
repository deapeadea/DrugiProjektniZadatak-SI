const form = document.getElementById('taskForm');
const tableBody = document.querySelector('#taskTable tbody');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];


function renderTasks() {
tableBody.innerHTML = '';
tasks.forEach((t, i) => {
const row = document.createElement('tr');
row.innerHTML = `
<td>${i + 1}</td>
<td>${t.subject}</td>
<td class="${t.completed ? 'completed' : ''}">${t.task}</td>
<td>${t.deadline}</td>
<td>${t.completed ? '✅ Završeno' : '🕒 U toku'}</td>
<td>
<button class="btn btn-sm btn-outline-success me-2" onclick="toggleComplete(${i})">✔</button>
<button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${i})">🗑</button>
</td>`;
tableBody.appendChild(row);
});
}


function toggleComplete(index) {
tasks[index].completed = !tasks[index].completed;
saveAndRender();
}


function deleteTask(index) {
tasks.splice(index, 1);
saveAndRender();
}


function saveAndRender() {
localStorage.setItem('tasks', JSON.stringify(tasks));
renderTasks();
}


form.addEventListener('submit', (e) => {
e.preventDefault();
const subject = document.getElementById('subject').value.trim();
const task = document.getElementById('task').value.trim();
const deadline = document.getElementById('deadline').value;
if (subject && task && deadline) {
tasks.push({ subject, task, deadline, completed: false });
saveAndRender();
form.reset();
}
});


renderTasks();