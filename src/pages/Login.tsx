import React from 'react';
// 1. Importa 'Box' junto al resto
import { Typography, Container, Button, Stack, Box } from '@mui/material';

const Login: React.FC = () => {
  return (
    // 2. Añade el componente Box aquí para que actúe como la etiqueta <main>
    <Box component="main">
      <Container sx={{ paddingTop: 4 }}>
        
        <Typography variant="h1" color="primary">
          Página de Login de Rayan Naim
        </Typography>
        
        <Typography variant="h2" color="secondary" sx={{ marginTop: 2 }}>
          Prueba de tema (h2)
        </Typography>
        
        {/* ... (El resto de tu código de Typography y Buttons queda igual) ... */}

        <Typography variant="h3" color="text.primary" sx={{ marginTop: 2 }}>
          Prueba de tema (h3)
        </Typography>
        
        <Typography variant="subtitle1" color="text.secondary">
          Prueba de subtítulo (subtitle1)
        </Typography>
        
        <Typography variant="body1" color="text.primary">
          Prueba de cuerpo de texto (body1). Este es el color por defecto.
        </Typography>
        
        <Typography variant="caption" color="error">
          Prueba de caption (caption) con color 'error'.
        </Typography>

        <Stack spacing={2} direction="row" sx={{ marginTop: 4 }}>
          
          <Button variant="text" color="primary">
            Text (Primary)
          </Button>
          
          <Button variant="contained" color="secondary">
            Contained (Secondary)
          </Button>
          
          <Button variant="outlined" color="primary">
            Outlined (Primary)
          </Button>
          
          <Button variant="contained" color="success">
            Success
          </Button>
          
          <Button variant="outlined" color="error">
            Error
          </Button>

        </Stack>
      </Container>
    </Box> // 3. Cierra el componente Box
  );
};

export default Login;