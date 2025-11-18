import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// 1. Importaciones para Redux
import { Provider } from 'react-redux';
import { store } from './store/index';

// 2. Importaciones para el Tema de MUI
// Asegúrate de que la ruta a tu proveedor de tema sea correcta
import { ProveedorTema } from './tema/ProveedorTema'; 
import CssBaseline from '@mui/material/CssBaseline';

// Renderiza la aplicación en el DOM
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    
    {/* 3. El Provider de Redux envuelve todo */}
    <Provider store={store}>
      
      {/* 4. El ProveedorTema de MUI envuelve la App */}
      <ProveedorTema>
        <CssBaseline /> {/* Normaliza los estilos CSS */}
        <App /> {/* Tu aplicación principal */}
      </ProveedorTema>
      
    </Provider>
    
  </React.StrictMode>,
);