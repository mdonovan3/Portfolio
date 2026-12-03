import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2b2f34',
      light: '#3a3f45',
      dark: '#17191c',
    },
    secondary: {
      main: '#95a5a6',
      light: '#bdc3c7',
      dark: '#7f8c8d',
    },
    background: {
      default: '#2a2d31',
      paper: '#ffffff',
    },
    text: {
      primary: '#24272b',
      secondary: '#7f8c8d',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 600,
      fontSize: '2.5rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    h3: {
      fontWeight: 500,
      fontSize: '1.5rem',
    },
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1e2124',
          color: '#e6e6e6',
          borderRight: '1px solid #2e3237',
        },
      },
    },
  },
});

export default theme;
