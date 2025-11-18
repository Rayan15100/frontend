import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ProveedorTema } from './tema/ProveedorTema'; // Importa el tema

// Importa todas las páginas
import Login from './pages/Login';
import Home from './pages/Homes';
import Reports from './pages/Reports';
import ErrorPage from './pages/ErrorPage'; // Importa la página de error

// 1. Define la estructura de navegación
const router = createBrowserRouter([ 
  {
    path: '/', 
    errorElement: <ErrorPage />, // Página de error para la ruta raíz y sus hijas 
    children: [
      {
        index: true, // Indica que esta es la ruta raíz ('/') 
        element: <Login /> 
      },
      {
        path: 'home', // Ruta hija, URL completa: /home 
        element: <Home />
      },
      {
        path: 'reports', // Ruta hija, URL completa: /reports
        element: <Reports />
      }
    ]
  }
]);

// 2. Componente App que provee el Tema y el Router
export default function App() {
  return (
    <ProveedorTema> {/* Aplica el tema de MUI a toda la app */} 
      <RouterProvider router={router} /> {/* Activa el enrutamiento */} 
    </ProveedorTema>
  );
}