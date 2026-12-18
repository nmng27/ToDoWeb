import Task from "../models/task.js";

export default class TaskController {
    #tasks = [];

    #findTask(id) {
        const task = this.#tasks.find((t) => t.id === id);

        if (!task) {
            throw new Error(`Tarefa com id ${id} não encontrada.`);
        }

        return task;
    }

    async createTask(dto) {
        if (this.#tasks.some((t) => t.id === dto.id)) {
            throw new Error(`Já existe uma tarefa com id ${dto.id}.`);
        }

        const task = new Task(dto.id, dto.name, dto.category, dto.date_created, dto.status);
        this.#tasks.push(task);
        return task;
    }

    async updateTask(id, { name, date_created, category, status }) {
        const task = this.#findTask(id);

        if (name !== undefined) task.name = name;
        if (date_created !== undefined) task.date_created = date_created;
        if (category !== undefined) task.category = category;
        if (status !== undefined) task.status = status;

        return task;
    }

    async completeTask(id) {
        const task = this.#findTask(id);
        task.status = "DONE";
        return task;
    }

    async getAllTasks() {
        return [...this.#tasks];
    }

    async getDetailsTask(id) {
        return this.#findTask(id);
    }
}
