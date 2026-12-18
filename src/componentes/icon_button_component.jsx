import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ICONS from './icons.jsx';

export default function IconButtonComponent({ typeIcon, label, onClick, size = 'medium', color = 'default' }) {
    return (
        <Tooltip title={label}>
            <IconButton
                aria-label={label}
                onClick={onClick}
                size={size}
                color={color}
                sx={{ '&:hover': { color: 'primary.main' } }}
            >
                {ICONS[typeIcon]}
            </IconButton>
        </Tooltip>
    );
}
