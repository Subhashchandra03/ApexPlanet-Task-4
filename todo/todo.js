const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  taskList.innerHTML = '';
  tasks.forEach((task,index) => {
    const li = document.createElement('li');
    li.textContent = task;
    li.addEventListener('click',()=>deleteTask(index));
    taskList.appendChild(li);
  });
}

function addTask() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  if(taskInput.value.trim()!==''){
    tasks.push(taskInput.value);
    localStorage.setItem('tasks',JSON.stringify(tasks));
    taskInput.value='';
    loadTasks();
  }
}

function deleteTask(index){
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.splice(index,1);
  localStorage.setItem('tasks',JSON.stringify(tasks));
  loadTasks();
}

document.getElementById('addBtn').addEventListener('click',addTask);
window.onload = loadTasks;
