import { alpha, createTheme } from '@mui/material/styles';

const primary = '#5b5bd6';

const theme = createTheme({
    palette: {
        primary: { main: primary, light: '#8b8bf0', dark: '#4040b0', contrastText: '#fff' },
        secondary: { main: '#e5484d' },
        success: { main: '#30a46c' },
        background: { default: '#f6f7fb', paper: '#ffffff' },
        text: { primary: '#1c2024', secondary: '#60646c' },
        divider: '#e4e6ec',
    },
    shape: { borderRadius: 12 },
    typography: {
        fontFamily: '"Roboto", "Segoe UI", system-ui, sans-serif',
        h1: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em' },
        h6: { fontWeight: 600 },
        subtitle1: { fontWeight: 600 },
        button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: { borderRadius: 10, paddingInline: 16 },
            },
        },
        MuiCard: {
            defaultProps: { variant: 'outlined' },
            styleOverrides: {
                root: ({ theme: t }) => ({
                    borderColor: t.palette.divider,
                    transition: 'box-shadow .2s ease, transform .2s ease, border-color .2s ease',
                    '&:hover': {
                        boxShadow: '0 6px 20px rgba(28, 32, 36, 0.08)',
                        borderColor: alpha(t.palette.primary.main, 0.35),
                    },
                }),
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { fontWeight: 600, borderRadius: 8 },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: { borderRadius: 18, boxShadow: '0 24px 60px rgba(28, 32, 36, 0.18)' },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: { borderRadius: 10 },
            },
        },
        MuiTooltip: {
            defaultProps: { arrow: true },
        },
    },
});

export default theme;
