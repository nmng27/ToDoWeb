import { Controller, useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import InputComponent from './input_component.jsx';
import DropdownComponent from './dropdown_component.jsx';
import ButtonComponent from './button_component.jsx';
import { CATEGORIES, EMPTY_FILTERS, STATUSES, STATUS_LABELS, categoryLabel } from './task_labels.js';

export default function TaskFilterComponent({ values = EMPTY_FILTERS, onApply }) {
    const { control, handleSubmit } = useForm({ defaultValues: values });

    return (
        <form onSubmit={handleSubmit(onApply)} noValidate>
            <Stack spacing={2.5}>
                <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <InputComponent {...field} label="Nome" />}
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
                        />
                    )}
                />

                <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                        <DropdownComponent
                            {...field}
                            label="Status"
                            options={STATUSES}
                            getOptionLabel={(status) => STATUS_LABELS[status] ?? status}
                        />
                    )}
                />

                <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ pt: 1 }}>
                    <Button color="inherit" size="large" onClick={() => onApply(EMPTY_FILTERS)}>
                        Limpar
                    </Button>
                    <ButtonComponent type="submit" label="Filtrar" typeIcon="filter" />
                </Stack>
            </Stack>
        </form>
    );
}
