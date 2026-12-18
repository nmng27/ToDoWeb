import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import taskSchema from '../schemas/task_schema.js';
import InputComponent from './input_component.jsx';
import DropdownComponent from './dropdown_component.jsx';
import ButtonComponent from './button_component.jsx';
import { CATEGORIES, categoryLabel } from './task_labels.js';

const taskFormSchema = taskSchema.pick({ name: true }).extend({
    category: z.enum(CATEGORIES, { error: 'Selecione uma categoria.' }),
});

const EMPTY_VALUES = { name: '', category: null };

export default function TaskFormComponent({
    defaultValues = EMPTY_VALUES,
    onSubmit,
    submitLabel,
    typeIcon,
    resetOnSubmit = false,
}) {
    const {
        control,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(taskFormSchema),
        defaultValues,
    });

    const submit = async (data) => {
        try {
            await onSubmit(data);
            if (resetOnSubmit) reset(EMPTY_VALUES);
        } catch (error) {
            setError('root', { message: error.message });
        }
    };

    return (
        <form onSubmit={handleSubmit(submit)} noValidate>
            <Stack spacing={2.5}>
                {errors.root && <Alert severity="error">{errors.root.message}</Alert>}

                <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                        <InputComponent
                            {...field}
                            label="Nome"
                            required
                            error={!!errors.name}
                            helperText={errors.name?.message}
                        />
                    )}
                />

                <Controller
                    name="category"
                    control={control}
                    render={({ field }) => (
                        <DropdownComponent
                            {...field}
                            label="Categoria"
                            options={CATEGORIES}
                            getOptionLabel={categoryLabel}
                            required
                            error={!!errors.category}
                            helperText={errors.category?.message}
                        />
                    )}
                />

                <Stack direction="row" justifyContent="flex-end" sx={{ pt: 1 }}>
                    <ButtonComponent
                        type="submit"
                        label={submitLabel}
                        typeIcon={typeIcon}
                        disabled={isSubmitting}
                    />
                </Stack>
            </Stack>
        </form>
    );
}
