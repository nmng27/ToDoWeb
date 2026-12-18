import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function DropdownComponent({
    label,
    name,
    value,
    onChange,
    onBlur,
    required = false,
    error = false,
    helperText,
    options = [],
    getOptionLabel,
}) {
    return (
        <Autocomplete
            options={options}
            getOptionLabel={getOptionLabel}
            value={value ?? null}
            onChange={(event, newValue) =>
                onChange?.({ target: { name, value: newValue } })
            }
            onBlur={onBlur}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    name={name}
                    required={required}
                    error={error}
                    helperText={helperText}
                    fullWidth
                />
            )}
        />
    );
}
