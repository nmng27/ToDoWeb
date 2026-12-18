import taskDTO from '../dtos/task_dto.js';
import TaskFormComponent from './task_form_component.jsx';

export default function AddTaskComponent({ controller, onSaved }) {
    const handleSubmit = async ({ name, category }) => {
        const tasks = await controller.getAllTasks();
        const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;

        const dto = taskDTO.parse({
            id: nextId,
            name,
            category,
            date_created: new Date(),
            status: 'DO',
        });

        const task = await controller.createTask(dto);
        onSaved?.(task);
    };

    return (
        <TaskFormComponent
            onSubmit={handleSubmit}
            submitLabel="Adicionar"
            typeIcon="add"
            resetOnSubmit
        />
    );
}
