import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// 1. Importaciones necesarias de MUI
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const miTemaOscuro = createTheme({
  palette: {
    mode: 'dark', // Esto activa el modo oscuro
    primary: {
      main: '#3399ff', // Un azul brillante
      contrastText: '#000000',
    },
    secondary: {
      main: '#00e6b8', // Un verde azulado 
      contrastText: '#000000',
    },
    background: {
      default: '#121212', // Fondo oscuro estándar
      paper: '#1e1e1e', // Fondo para "hojas" como tarjetas o menús
    },
    text: {
      primary: '#ffffff', // Texto principal blanco
      secondary: '#b3b3b3', // Texto secundario gris claro
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
  },
});

// 3. Aquí renderizamos la aplicación
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 4. Envolvemos la aplicación con el ThemeProvider */}
    {/* Le pasamos nuestro tema en la prop "theme" */}
    <ThemeProvider theme={miTemaOscuro}>
      <CssBaseline /> {/* Esto aplica el fondo oscuro y normaliza el CSS */}
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);