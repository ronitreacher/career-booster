import React from 'react';
import HomePage from './pages/HomePage';
import './App.css';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme'; // Import our custom theme
import CssBaseline from '@mui/material/CssBaseline';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Normalizes styles and applies background color */}
      <div className="App">
        <HomePage />
      </div>
    </ThemeProvider>
  );
}

export default App;
