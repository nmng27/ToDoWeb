import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { STATUS_LABELS, categoryColor, categoryLabel, formatDate } from './task_labels.js';

function DetailItem({ label, children }) {
    return (
        <Stack spacing={0.75} sx={{ p: 2, borderRadius: 3, bgcolor: 'background.default' }}>
            <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
                {label}
            </Typography>
            <Box sx={{ fontWeight: 500 }}>{children}</Box>
        </Stack>
    );
}

export default function TaskDetailsComponent({ task }) {
    const done = task.status === 'DONE';
    const color = categoryColor(task.category);

    return (
        <Stack spacing={3}>
            <Typography variant="h5" sx={{ fontWeight: 700, wordBreak: 'break-word' }}>
                {task.name}
            </Typography>

            <Box
                sx={{
                    display: 'grid',
                    gap: 2,
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                }}
            >
                <DetailItem label="Categoria">
                    <Chip label={categoryLabel(task.category)} sx={{ bgcolor: alpha(color, 0.12), color }} />
                </DetailItem>
                <DetailItem label="Status">
                    <Chip
                        label={STATUS_LABELS[task.status] ?? task.status}
                        color={done ? 'success' : 'warning'}
                        variant="outlined"
                    />
                </DetailItem>
                <DetailItem label="Data de criação">{formatDate(task.date_created)}</DetailItem>
                <DetailItem label="ID">#{task.id}</DetailItem>
            </Box>
        </Stack>
    );
}
