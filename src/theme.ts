import { createTheme } from '@mui/material/styles';

const mocha = {
  base: '#1e1e2e',
  mantle: '#181825',
  crust: '#11111b',
  surface0: '#313244',
  surface1: '#45475a',
  overlay0: '#6c7086',
  subtext0: '#a6adc8',
  text: '#cdd6f4',
  lavender: '#b4befe',
  mauve: '#cba6f7',
  green: '#a6e3a1',
  red: '#f38ba8',
  yellow: '#f9e2af',
  blue: '#89b4fa',
};

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: mocha.mauve,
      contrastText: mocha.crust,
    },
    background: {
      default: mocha.base,
      paper: mocha.mantle,
    },
    text: {
      primary: mocha.text,
      secondary: mocha.subtext0,
    },
    success: { main: mocha.green },
    error: { main: mocha.red },
    divider: mocha.surface0,
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", sans-serif',
    h1: { color: mocha.text },
    h4: { color: mocha.text },
    h5: { color: mocha.text },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: mocha.mantle,
          border: `1px solid ${mocha.surface0}`,
          borderRadius: 16,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          backgroundColor: mocha.mauve,
          color: mocha.crust,
          fontWeight: 700,
          '&:hover': {
            backgroundColor: mocha.lavender,
          },
          '&.Mui-disabled': {
            backgroundColor: mocha.surface0,
            color: mocha.overlay0,
          },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: mocha.base,
          color: mocha.text,
          minHeight: '100vh',
        },
      },
    },
  },
});

export { mocha };
