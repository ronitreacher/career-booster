// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', // Use dark mode for a modern feel
    primary: {
      main: '#00b0ff', // A vibrant light blue
    },
    secondary: {
      main: '#ff4081', // A contrasting pink
    },
    background: {
      paper: 'rgba(20, 20, 40, 0.85)', // Semi-transparent dark paper
      default: '#121212',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0bec5',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 'bold',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(10px)', // The key to the "glassmorphism" effect
          border: '1px solid rgba(255, 255, 255, 0.12)',
        },
      },
    },
  },
});

export default theme;
