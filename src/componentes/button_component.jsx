import Button from '@mui/material/Button';
import ICONS from './icons.jsx';

export default function ButtonComponent({
    label,
    typeIcon,
    onClick,
    type = 'button',
    disabled = false,
}) {
    return (
        <Button
            variant="contained"
            type={type}
            disabled={disabled}
            onClick={onClick}
            size="large"
            startIcon={ICONS[typeIcon] ?? null}
        >
            {label}
        </Button>
    );
}
