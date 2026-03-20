const STORAGE_KEY = "taskflow_tasks";

export function getTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY);

    if (tasks) {
        return JSON.parse(tasks);
    }

    return [];
}

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}