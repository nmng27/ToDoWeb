import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import CardComponent from './card_component.jsx';

export default function ListComponent({
    title,
    tasks,
    accent = '#5b5bd6',
    emptyMessage = 'Nenhuma tarefa.',
    onToggleStatus,
    onInfo,
    onEdit,
}) {
    return (
        <Stack component="section" aria-label={title} spacing={1.5}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ px: 0.5 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: accent }} />
                <Typography variant="subtitle1" component="h2">
                    {title}
                </Typography>
                <Box
                    component="span"
                    sx={{
                        px: 1,
                        py: 0.125,
                        borderRadius: 99,
                        fontSize: 12,
                        fontWeight: 700,
                        color: accent,
                        bgcolor: alpha(accent, 0.12),
                    }}
                >
                    {tasks.length}
                </Box>
            </Stack>

            {tasks.length === 0 ? (
                <Stack
                    alignItems="center"
                    spacing={1}
                    sx={{
                        py: 5,
                        border: '1.5px dashed',
                        borderColor: 'divider',
                        borderRadius: 3,
                        color: 'text.secondary',
                        bgcolor: 'background.paper',
                    }}
                >
                    <InboxOutlinedIcon sx={{ fontSize: 36, opacity: 0.5 }} />
                    <Typography variant="body2">{emptyMessage}</Typography>
                </Stack>
            ) : (
                tasks.map((task) => (
                    <CardComponent
                        key={task.id}
                        task={task}
                        onToggleStatus={onToggleStatus}
                        onInfo={onInfo}
                        onEdit={onEdit}
                    />
                ))
            )}
        </Stack>
    );
}
