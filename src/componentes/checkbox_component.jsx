import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function CheckboxComponent({
    label,
    name,
    checked = false,
    onChange,
    disabled = false,
}) {
    return (
        <FormControlLabel
            control={
                <Checkbox
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    disabled={disabled}
                />
            }
            label={label}
            sx={{
                '& .MuiFormControlLabel-label': {
                    textDecoration: checked ? 'line-through' : 'none',
                    color: checked ? 'text.secondary' : 'text.primary',
                },
            }}
        />
    );
}
