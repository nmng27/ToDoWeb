import TaskFormComponent from './task_form_component.jsx';

export default function EditTaskComponent({ controller, task, onSaved }) {
    const handleSubmit = async ({ name, category }) => {
        const updated = await controller.updateTask(task.id, { name, category });
        onSaved?.(updated);
    };

    return (
        <TaskFormComponent
            key={task.id}
            defaultValues={{ name: task.name, category: task.category }}
            onSubmit={handleSubmit}
            submitLabel="Salvar"
            typeIcon="save"
        />
    );
}
