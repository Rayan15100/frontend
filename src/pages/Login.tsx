import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Alert, Container } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

// 1. Importaciones de Redux
import { useDispatch } from 'react-redux'; 
import { authActions } from '../store/authSlice';

// Definimos las credenciales "correctas"
const bduser = 'rayan'; // O tu usuario
const bdpasswd = '1234';   // O tu contraseña

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  // 2. Inicializar el hook useDispatch
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // Evita que la página se recargue
    e.preventDefault();

    // Comprobamos las credenciales
    if (usuario === bduser && password === bdpasswd) {
      
      // 3. Despachar la acción de login al store de Redux
      // Enviamos el nombre de usuario y un rol 
      dispatch(authActions.login({
        name: usuario, // 'usuario' es el valor del state
        rol: 'administrador' 
      }));

      // 4. Navegar a /home (después de guardar en Redux)
      navigate('/home');

    } else {
      // Si son incorrectas, mostramos un error
      setError('Usuario y/o contraseña incorrectos');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <LockOutlinedIcon sx={{ m: 1 }} />
        <Typography component="h1" variant="h5">
          Sistema de acceso
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="usuario"
            label="Usuario"
            name="usuario"
            autoFocus
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Contraseña"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {/* Muestra la alerta de error si existe */}
          {error && (
            <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
              {error}
            </Alert>
          )}
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Acceder
          </Button>
        </Box>
      </Box>
    </Container>
  );
}