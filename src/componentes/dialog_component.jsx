import Avatar from '@mui/material/Avatar';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import ICONS from './icons.jsx';

export default function DialogComponent({ open, title, typeIcon, onClose, children }) {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
            <DialogTitle component="div" sx={{ px: 4, pt: 3.5, pb: 2, pr: 8 }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    {typeIcon && (
                        <Avatar
                            variant="rounded"
                            sx={(t) => ({
                                width: 40,
                                height: 40,
                                borderRadius: 2.5,
                                color: 'primary.main',
                                bgcolor: alpha(t.palette.primary.main, 0.1),
                            })}
                        >
                            {ICONS[typeIcon]}
                        </Avatar>
                    )}
                    <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{title}</span>
                </Stack>
                <IconButton
                    aria-label="Fechar"
                    onClick={onClose}
                    sx={{ position: 'absolute', right: 20, top: 24 }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{ px: 4, pb: 4 }}>
                <Stack sx={{ pt: 1 }}>{children}</Stack>
            </DialogContent>
        </Dialog>
    );
}
