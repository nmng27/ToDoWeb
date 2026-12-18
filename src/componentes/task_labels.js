import taskSchema from '../schemas/task_schema.js';

export const CATEGORIES = taskSchema.shape.category.options;

export const STATUSES = taskSchema.shape.status.options;

export const EMPTY_FILTERS = { name: '', category: null, status: null };

export const STATUS_LABELS = {
    DO: 'A fazer',
    DONE: 'Concluída',
};

export const CATEGORY_LABELS = {
    ESTUDO: 'Estudo',
    FAMILIA: 'Família',
    LAZER: 'Lazer',
    RELIGIAO: 'Religião',
    TRABALHO: 'Trabalho',
};

export const CATEGORY_COLORS = {
    ESTUDO: '#3b82f6',
    FAMILIA: '#ec4899',
    LAZER: '#f59e0b',
    RELIGIAO: '#8b5cf6',
    TRABALHO: '#14b8a6',
};

export const categoryLabel = (category) => CATEGORY_LABELS[category] ?? category;

export const categoryColor = (category) => CATEGORY_COLORS[category] ?? '#60646c';

export const formatDate = (date) =>
    new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
