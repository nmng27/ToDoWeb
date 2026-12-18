import { useCallback, useEffect, useState } from 'react';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import FilterListIcon from '@mui/icons-material/FilterList';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import TaskController from '../controller/task_controller.js';
import ListComponent from '../componentes/list_component.jsx';
import DialogComponent from '../componentes/dialog_component.jsx';
import TaskDetailsComponent from '../componentes/task_details_component.jsx';
import AddTaskComponent from '../componentes/add_task_component.jsx';
import EditTaskComponent from '../componentes/edit_task_component.jsx';
import TaskFilterComponent from '../componentes/task_filter_component.jsx';
import { EMPTY_FILTERS, STATUS_LABELS, categoryLabel } from '../componentes/task_labels.js';

const DIALOGS = {
    filter: { title: 'Filtrar tarefas', icon: 'filter' },
    info: { title: 'Detalhes da tarefa', icon: 'info' },
    add: { title: 'Adicionar tarefa', icon: 'add' },
    edit: { title: 'Editar tarefa', icon: 'edit' },
};

function StatItem({ label, value }) {
    return (
        <Stack spacing={0.25}>
            <Typography sx={{ fontSize: 28, fontWeight: 700, lineHeight: 1.1 }}>{value}</Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
                {label}
            </Typography>
        </Stack>
    );
}

function matchesFilters(task, { name, category, status }) {
    const search = name.trim().toLowerCase();

    if (search && !task.name.toLowerCase().includes(search)) return false;
    if (category && task.category !== category) return false;
    if (status && task.status !== status) return false;
    return true;
}

export default function TaskPage({ controller: externalController }) {
    const [controller] = useState(() => externalController ?? new TaskController());
    const [tasks, setTasks] = useState([]);
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    // type e task continuam no estado ao fechar, para o conteúdo não sumir durante a animação
    const [dialog, setDialog] = useState({ open: false, type: null, task: null });

    const loadTasks = useCallback(async () => {
        setTasks(await controller.getAllTasks());
    }, [controller]);

    useEffect(() => {
        controller.getAllTasks().then(setTasks);
    }, [controller]);

    const openDialog = (type, task = null) => setDialog({ open: true, type, task });
    const closeDialog = () => setDialog((current) => ({ ...current, open: false }));

    const handleSaved = async () => {
        closeDialog();
        await loadTasks();
    };

    const handleToggleStatus = async (id, status) => {
        await controller.updateTask(id, { status });
        await loadTasks();
    };

    const handleApplyFilters = (newFilters) => {
        setFilters(newFilters);
        closeDialog();
    };

    const visibleTasks = tasks.filter((task) => matchesFilters(task, filters));
    const todoTasks = visibleTasks.filter((task) => task.status === 'DO');
    const doneTasks = visibleTasks.filter((task) => task.status === 'DONE');

    const totalDone = tasks.filter((task) => task.status === 'DONE').length;
    const progress = tasks.length ? Math.round((totalDone / tasks.length) * 100) : 0;

    const activeFilters = [
        filters.name.trim() && { key: 'name', label: `Nome: ${filters.name.trim()}`, reset: '' },
        filters.category && { key: 'category', label: categoryLabel(filters.category), reset: null },
        filters.status && { key: 'status', label: STATUS_LABELS[filters.status], reset: null },
    ].filter(Boolean);
    const hasFilters = activeFilters.length > 0;

    const showTodo = filters.status !== 'DONE';
    const showDone = filters.status !== 'DO';

    const listProps = {
        onToggleStatus: handleToggleStatus,
        onInfo: (task) => openDialog('info', task),
        onEdit: (task) => openDialog('edit', task),
    };

    const currentDialog = DIALOGS[dialog.type] ?? {};

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 6 }}>
            <Box
                component="header"
                sx={{
                    color: 'common.white',
                    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #a855f7 100%)',
                    pt: { xs: 4, md: 6 },
                    pb: { xs: 9, md: 11 },
                }}
            >
                <Container maxWidth="lg">
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        justifyContent="space-between"
                        alignItems={{ xs: 'flex-start', md: 'flex-end' }}
                        spacing={3}
                    >
                        <Stack spacing={1}>
                            <Stack direction="row" alignItems="center" spacing={1.5}>
                                <TaskAltIcon sx={{ fontSize: 34 }} />
                                <Typography variant="h1" component="h1">
                                    Tarefas
                                </Typography>
                            </Stack>
                            <Typography sx={{ opacity: 0.85 }}>
                                Organize o seu dia e acompanhe o que já foi concluído.
                            </Typography>
                        </Stack>

                        <Stack direction="row" spacing={4}>
                            <StatItem label="Total" value={tasks.length} />
                            <StatItem label="A fazer" value={tasks.length - totalDone} />
                            <StatItem label="Concluídas" value={totalDone} />
                        </Stack>
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={2} sx={{ mt: 4 }}>
                        <LinearProgress
                            variant="determinate"
                            value={progress}
                            aria-label="Progresso das tarefas"
                            sx={{
                                flex: 1,
                                height: 8,
                                borderRadius: 99,
                                bgcolor: 'rgba(255,255,255,0.25)',
                                '& .MuiLinearProgress-bar': { borderRadius: 99, bgcolor: 'common.white' },
                            }}
                        />
                        <Typography variant="body2" sx={{ fontWeight: 700, minWidth: 40 }}>
                            {progress}%
                        </Typography>
                    </Stack>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ mt: { xs: -6, md: -7 } }}>
                <Stack spacing={3}>
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        alignItems={{ xs: 'stretch', sm: 'center' }}
                        justifyContent="space-between"
                        spacing={2}
                        sx={{
                            p: 1.5,
                            pl: 2.5,
                            bgcolor: 'background.paper',
                            borderRadius: 4,
                            boxShadow: '0 10px 30px rgba(28, 32, 36, 0.08)',
                        }}
                    >
                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                            {hasFilters ? (
                                activeFilters.map((filter) => (
                                    <Chip
                                        key={filter.key}
                                        label={filter.label}
                                        size="small"
                                        color="primary"
                                        variant="outlined"
                                        onDelete={() => setFilters({ ...filters, [filter.key]: filter.reset })}
                                    />
                                ))
                            ) : (
                                <Typography variant="body2" color="text.secondary">
                                    Mostrando todas as tarefas
                                </Typography>
                            )}
                        </Stack>

                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                            <Badge color="secondary" badgeContent={activeFilters.length} invisible={!hasFilters}>
                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    startIcon={<FilterListIcon />}
                                    onClick={() => openDialog('filter')}
                                    sx={{ borderColor: 'divider' }}
                                >
                                    Filtro
                                </Button>
                            </Badge>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={() => openDialog('add')}
                            >
                                Adicionar
                            </Button>
                        </Stack>
                    </Stack>

                    <Box
                        sx={{
                            display: 'grid',
                            gap: 3,
                            alignItems: 'start',
                            gridTemplateColumns: {
                                xs: '1fr',
                                md: showTodo && showDone ? 'repeat(2, 1fr)' : '1fr',
                            },
                        }}
                    >
                        {showTodo && (
                            <ListComponent
                                title="A fazer"
                                accent="#f59e0b"
                                tasks={todoTasks}
                                emptyMessage={hasFilters ? 'Nenhuma tarefa encontrada.' : 'Nenhuma tarefa a fazer.'}
                                {...listProps}
                            />
                        )}

                        {showDone && (
                            <ListComponent
                                title="Feitas"
                                accent="#30a46c"
                                tasks={doneTasks}
                                emptyMessage={hasFilters ? 'Nenhuma tarefa encontrada.' : 'Nenhuma tarefa feita.'}
                                {...listProps}
                            />
                        )}
                    </Box>
                </Stack>
            </Container>

            <DialogComponent
                open={dialog.open}
                title={currentDialog.title}
                typeIcon={currentDialog.icon}
                onClose={closeDialog}
            >
                {dialog.type === 'filter' && (
                    <TaskFilterComponent values={filters} onApply={handleApplyFilters} />
                )}
                {dialog.type === 'info' && <TaskDetailsComponent task={dialog.task} />}
                {dialog.type === 'add' && (
                    <AddTaskComponent controller={controller} onSaved={handleSaved} />
                )}
                {dialog.type === 'edit' && (
                    <EditTaskComponent
                        controller={controller}
                        task={dialog.task}
                        onSaved={handleSaved}
                    />
                )}
            </DialogComponent>
        </Box>
    );
}
