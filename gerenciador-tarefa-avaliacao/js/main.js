import { getTasks, saveTasks } from "./storage.js";
import { renderTasks, updateSummary, filterTasks } from "./ui.js";
import { initTheme, toggleTheme } from "./theme.js";

const form = document.getElementById("taskForm");
const inputTitle = document.getElementById("title");
const inputDescription = document.getElementById("descricao");
const inputCategory = document.getElementById("categoria");
const inputPriority = document.getElementById("prioridade");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("search");
const themeButton = document.getElementById("themeToggle");

let tasks = getTasks();

initTheme();
renderTasks(tasks, taskList);
updateSummary(tasks);

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const newTask = {
        id: Date.now(),
        title: inputTitle.value.trim(),
        description: inputDescription.value.trim(),
        category: inputCategory.value,
        priority: inputPriority.value,
        done: false
    };

    if (newTask.title === "" || newTask.category === "") {
        alert("Preencha os campos obrigatórios");
    }

    tasks.push(newTask);
    saveTasks(tasks);
    renderTasks(tasks, taskList);
    updateSummary(tasks);
	console.log("asddfdf");
    form.reset();
});

searchInput.addEventListener("keyup", () => {
    const filtered = filterTasks(tasks, searchInput.value);
    renderTasks(filtered, taskList);
});

taskList.addEventListener("click", (event) => {
    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains("btn-delete")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks(tasks);
        renderTasks(tasks, taskList);
        updateSummary(tasks);
    }

    if (event.target.classList.contains("btn-done")) {
        const task = tasks.find(task => task.id === id);

        if (task) {
            task.done = !task.done;
        }

        saveTasks(tasks);
        renderTasks(tasks, taskList);
        updateSummary(tasks);
    }
});

themeButton.addEventListener("click", toggleTheme);