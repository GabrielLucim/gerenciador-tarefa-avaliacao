export function renderTasks(tasks, taskList) {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

	tasks.forEach((task) => {
		const article = document.createElement("article");
		article.className = "task-card";

		if (task.done === true) {
			article.classList.add("completed");
		}
		
		article.innerHTML = `
			<h3>${task.title}</h3>
			<p class="meta">Categoria: ${task.category} | Prioridade: ${task.priority}</p>
			<p>${task.description}</p>
			<div class="actions">
				<button class="btn-done" data-id="${task.id}">Concluir</button>
				<button class="btn-delete" data-id="${task.id}">Excluir</button>
			</div>
		`;

		taskList.append(article);
	});
	
}

export function updateSummary(tasks) {
    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
	
    totalTasks.textContent = tasks.length;
	
    const doneCount = tasks.filter(task => task.done === true).length;
    completedTasks.innerHTML = doneCount;
}

export function filterTasks(tasks, term) {
    return tasks.filter(task => {
        return task.title.toLowerCase().includes(term.toLowerCase()) ||
               task.description.toLowerCase().includes(term.toLowerCase());
    });
}