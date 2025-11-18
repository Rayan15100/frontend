import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/index.ts';
import { authActions } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  
  // 1. Lee los datos del store de Redux usando useSelector
  // Apuntamos a la "rebanada" (slice) que llamamos "authenticator" en index.ts
  const userData = useSelector((state: RootState) => state.authenticator);

  // 2. Inicializa los hooks para dispatch (enviar acciones) y navigate (navegar)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 3. Función que se ejecuta al pulsar el botón SALIR
  const handleLogout = () => {
    // Despacha la acción "logout" para limpiar el store de Redux
    dispatch(authActions.logout());
    
    // Navega al usuario de vuelta a la página de login (la raíz)
    navigate('/');
  };

  // Comprobación opcional en la consola
  console.log('Datos del store:', userData);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Página Home de Rayan
      </Typography>
      
      {/* 4. Muestra los datos leídos del store */}
      <Typography variant="h6">
        Hola, <b>{userData.userName}</b>
      </Typography>
      <Typography>
        Tu rol es: <b>{userData.userRol}</b>
      </Typography>
      
      {/* 5. Botón SALIR que llama a handleLogout */}
      <Button 
        variant="contained" 
        color="secondary" 
        sx={{ mt: 3 }}
        onClick={handleLogout}
      >
        SALIR
      </Button>
    </Box>
  );
}