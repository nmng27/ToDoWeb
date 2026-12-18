import TextField from '@mui/material/TextField';

export default function InputComponent({
    label,
    name,
    value,
    onChange,
    onBlur,
    required = false,
    typeInput = 'text',
    error = false,
    helperText,
}) {
    return (
        <TextField
            label={label}
            name={name}
            value={value ?? ''}
            onChange={onChange}
            onBlur={onBlur}
            required={required}
            type={typeInput}
            error={error}
            helperText={helperText}
            fullWidth
        />
    );
}
