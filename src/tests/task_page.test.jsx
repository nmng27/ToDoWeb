import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import TaskController from '../controller/task_controller.js';
import TaskPage from '../pages/task_pages.jsx';

const today = new Date();

async function seedController() {
    const controller = new TaskController();
    await controller.createTask({ id: 1, name: 'Estudar React', category: 'ESTUDO', date_created: today, status: 'DO' });
    await controller.createTask({ id: 2, name: 'Ir ao cinema', category: 'LAZER', date_created: today, status: 'DO' });
    await controller.createTask({ id: 3, name: 'Estudar Zod', category: 'ESTUDO', date_created: today, status: 'DONE' });
    return controller;
}

const todoList = () => screen.getByRole('region', { name: 'A fazer' });
const doneList = () => screen.getByRole('region', { name: 'Feitas' });

async function selectOption(container, label, optionText) {
    const input = within(container).getByLabelText(label);
    fireEvent.mouseDown(input);
    fireEvent.change(input, { target: { value: optionText.slice(0, 3) } });
    fireEvent.click(await screen.findByRole('option', { name: optionText }));
}

async function waitDialogClosed() {
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
}

describe('TaskPage', () => {
    let controller;

    beforeEach(async () => {
        controller = await seedController();
        render(<TaskPage controller={controller} />);
        await screen.findByText('Estudar React');
    });

    it('mostra o app bar com o título e os ícones de filtro e adicionar', () => {
        expect(screen.getByRole('heading', { name: 'Tarefas' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Filtro' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Adicionar' })).toBeInTheDocument();
    });

    it('separa as tarefas em "A fazer" e "Feitas"', () => {
        expect(within(todoList()).getByText('Estudar React')).toBeInTheDocument();
        expect(within(todoList()).getByText('Ir ao cinema')).toBeInTheDocument();
        expect(within(doneList()).getByText('Estudar Zod')).toBeInTheDocument();
        expect(within(todoList()).queryByText('Estudar Zod')).toBeNull();
    });

    it('move a tarefa para "Feitas" ao marcar e volta ao desmarcar', async () => {
        fireEvent.click(within(todoList()).getByLabelText('Estudar React'));
        await waitFor(() =>
            expect(within(doneList()).getByText('Estudar React')).toBeInTheDocument(),
        );
        expect(within(doneList()).getByText('Estudar React')).toHaveStyle({
            textDecoration: 'line-through',
        });

        fireEvent.click(within(doneList()).getByLabelText('Estudar React'));
        await waitFor(() =>
            expect(within(todoList()).getByText('Estudar React')).toBeInTheDocument(),
        );
    });

    it('adiciona uma tarefa pelo popup e ela aparece em "A fazer"', async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Adicionar' }));
        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByText('Adicionar tarefa')).toBeInTheDocument();

        fireEvent.change(within(dialog).getByLabelText(/nome/i), { target: { value: 'Comprar leite' } });
        await selectOption(dialog, /categoria/i, 'Família');
        fireEvent.click(within(dialog).getByRole('button', { name: /^adicionar$/i }));

        await waitDialogClosed();
        expect(within(todoList()).getByText('Comprar leite')).toBeInTheDocument();
        expect((await controller.getAllTasks()).at(-1)).toMatchObject({ id: 4, status: 'DO' });
    });

    it('não adiciona com o formulário inválido', async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Adicionar' }));
        const dialog = await screen.findByRole('dialog');
        fireEvent.click(within(dialog).getByRole('button', { name: /^adicionar$/i }));

        expect(await within(dialog).findByText('Selecione uma categoria.')).toBeInTheDocument();
        expect(within(dialog).getByText(/mínimo 3/)).toBeInTheDocument();
        expect(await controller.getAllTasks()).toHaveLength(3);
    });

    it('abre os detalhes pelo ícone de info', async () => {
        const card = within(doneList()).getByText('Estudar Zod').closest('.MuiCard-root');
        fireEvent.click(within(card).getByRole('button', { name: 'Detalhes' }));

        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByText('Detalhes da tarefa')).toBeInTheDocument();
        expect(within(dialog).getByText('Estudar Zod')).toBeInTheDocument();
        expect(within(dialog).getByText('Concluída')).toBeInTheDocument();
    });

    it('edita pelo ícone de editar com os campos preenchidos', async () => {
        const card = within(todoList()).getByText('Ir ao cinema').closest('.MuiCard-root');
        fireEvent.click(within(card).getByRole('button', { name: 'Editar' }));

        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByLabelText(/nome/i)).toHaveValue('Ir ao cinema');
        expect(within(dialog).getByLabelText(/categoria/i)).toHaveValue('Lazer');

        fireEvent.change(within(dialog).getByLabelText(/nome/i), { target: { value: 'Ir ao teatro' } });
        fireEvent.click(within(dialog).getByRole('button', { name: /salvar/i }));

        await waitDialogClosed();
        expect(within(todoList()).getByText('Ir ao teatro')).toBeInTheDocument();
        expect(screen.queryByText('Ir ao cinema')).toBeNull();
    });

    it('filtra por nome', async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Filtro' }));
        const dialog = await screen.findByRole('dialog');
        fireEvent.change(within(dialog).getByLabelText(/nome/i), { target: { value: 'estudar' } });
        fireEvent.click(within(dialog).getByRole('button', { name: /filtrar/i }));

        await waitDialogClosed();
        expect(screen.getByText('Estudar React')).toBeInTheDocument();
        expect(screen.getByText('Estudar Zod')).toBeInTheDocument();
        expect(screen.queryByText('Ir ao cinema')).toBeNull();
    });

    it('filtra por categoria', async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Filtro' }));
        const dialog = await screen.findByRole('dialog');
        await selectOption(dialog, /categoria/i, 'Lazer');
        fireEvent.click(within(dialog).getByRole('button', { name: /filtrar/i }));

        await waitDialogClosed();
        expect(screen.getByText('Ir ao cinema')).toBeInTheDocument();
        expect(screen.queryByText('Estudar React')).toBeNull();
        expect(screen.queryByText('Estudar Zod')).toBeNull();
    });

    it('filtra por status e limpa os filtros', async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Filtro' }));
        let dialog = await screen.findByRole('dialog');
        await selectOption(dialog, /status/i, 'Concluída');
        fireEvent.click(within(dialog).getByRole('button', { name: /filtrar/i }));

        await waitDialogClosed();
        expect(screen.queryByRole('region', { name: 'A fazer' })).toBeNull();
        expect(within(doneList()).getByText('Estudar Zod')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Filtro' }));
        dialog = await screen.findByRole('dialog');
        fireEvent.click(within(dialog).getByRole('button', { name: /limpar/i }));

        await waitDialogClosed();
        expect(within(todoList()).getByText('Estudar React')).toBeInTheDocument();
        expect(within(doneList()).getByText('Estudar Zod')).toBeInTheDocument();
    });
});
