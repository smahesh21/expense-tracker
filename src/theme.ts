import { createTheme, alpha } from '@mui/material/styles';

export const buildTheme = (mode: 'light' | 'dark') =>
  createTheme({
    palette: {
      mode,
      primary: { main: '#1f7a8c' },
      secondary: { main: '#e76f51' },
      success: { main: '#2a9d8f' },
      warning: { main: '#f2c94c' },
      background: {
        default: mode === 'light' ? '#f5f7fb' : '#101418',
        paper: mode === 'light' ? '#ffffff' : '#171d23'
      }
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: ['Inter', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'].join(','),
      h4: { fontWeight: 800 },
      h5: { fontWeight: 800 },
      h6: { fontWeight: 750 },
      button: { textTransform: 'none', fontWeight: 700 }
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            border: `1px solid ${alpha(theme.palette.divider, 0.7)}`,
            boxShadow: mode === 'light' ? '0 12px 34px rgba(15, 23, 42, 0.07)' : '0 12px 34px rgba(0, 0, 0, 0.25)'
          })
        }
      },
      MuiButton: { defaultProps: { disableElevation: true } },
      MuiTableCell: {
        styleOverrides: {
          head: ({ theme }) => ({
            fontWeight: 800,
            backgroundColor: theme.palette.background.paper
          })
        }
      }
    }
  });
