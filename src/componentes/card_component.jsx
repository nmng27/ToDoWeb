import Card from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import IconButtonComponent from './icon_button_component.jsx';
import { categoryColor, categoryLabel, formatDate } from './task_labels.js';

export default function CardComponent({ task, onToggleStatus, onInfo, onEdit }) {
    const done = task.status === 'DONE';
    const color = categoryColor(task.category);
    const inputId = `task-${task.id}`;

    const handleChange = (event) => {
        onToggleStatus?.(task.id, event.target.checked ? 'DONE' : 'DO');
    };

    return (
        <Card
            sx={{
                position: 'relative',
                overflow: 'hidden',
                opacity: done ? 0.8 : 1,
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    insetBlock: 0,
                    left: 0,
                    width: 4,
                    bgcolor: color,
                },
                '&:hover .task-actions': { opacity: 1 },
            }}
        >
            <Stack direction="row" alignItems="flex-start" spacing={1.5} sx={{ p: 2, pl: 2.5 }}>
                <Checkbox
                    id={inputId}
                    name={inputId}
                    checked={done}
                    onChange={handleChange}
                    icon={<RadioButtonUncheckedIcon />}
                    checkedIcon={<CheckCircleIcon />}
                    color="success"
                    sx={{ p: 0.5, mt: -0.25 }}
                />

                <Stack spacing={1} sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                        component="label"
                        htmlFor={inputId}
                        sx={{
                            cursor: 'pointer',
                            fontWeight: 500,
                            lineHeight: 1.4,
                            wordBreak: 'break-word',
                            textDecoration: done ? 'line-through' : 'none',
                            color: done ? 'text.secondary' : 'text.primary',
                        }}
                    >
                        {task.name}
                    </Typography>

                    <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
                        <Chip
                            label={categoryLabel(task.category)}
                            size="small"
                            sx={{ bgcolor: alpha(color, 0.12), color, height: 22, fontSize: 12 }}
                        />
                        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'text.secondary' }}>
                            <CalendarTodayOutlinedIcon sx={{ fontSize: 14 }} />
                            <Typography variant="caption">{formatDate(task.date_created)}</Typography>
                        </Stack>
                    </Stack>
                </Stack>

                <Stack
                    direction="row"
                    className="task-actions"
                    sx={{ opacity: { xs: 1, md: 0.55 }, transition: 'opacity .2s', mt: -0.5 }}
                >
                    <IconButtonComponent
                        typeIcon="info"
                        label="Detalhes"
                        size="small"
                        onClick={() => onInfo?.(task)}
                    />
                    <IconButtonComponent
                        typeIcon="edit"
                        label="Editar"
                        size="small"
                        onClick={() => onEdit?.(task)}
                    />
                </Stack>
            </Stack>
        </Card>
    );
}
