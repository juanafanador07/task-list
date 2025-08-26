const tasks = load() || [
  {
    name: "Tarea 1",
    status: false,
  },
  {
    name: "Tarea 2",
    status: true,
  },
];

function createTask(task) {
  tasks.push(task);
  render();
}

function toggleTask(index) {
  const task = tasks[index];

  tasks[index] = {
    ...task,
    status: !task.status,
  };

  render();
}

function deleteTask(index) {
  tasks.splice(index, 1);

  render();
}

function load() {
  if (!localStorage.getItem("tasks")) return;

  return JSON.parse(localStorage.getItem("tasks"));
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  let html = "";

  for (const index in tasks) {
    const task = tasks[index];

    html += `
      <div class="task" onclick="toggleTask(${index})"> 
        <input class="task__check" type="checkbox" ${
          task.status && "checked"
        } />
        <p class="task__content ${task.status && "task__content--checked"}">${
      task.name
    }</p>
        <button class="task__delete" onclick="deleteTask(${index})">Borrar</button>
      </div>
    `;
  }

  document.querySelector("[task-list]").innerHTML = html;
  save();
}

document.querySelector("[form-add-task]").addEventListener("submit", (e) => {
  e.preventDefault();

  const taskInput = e.target.querySelector("[name=name]");

  createTask({
    name: taskInput.value,
    status: false,
  });
});

document.addEventListener("DOMContentLoaded", render);
