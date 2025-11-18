import React from 'react';
import { Box, Typography } from '@mui/material';

export default function Home() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Página Home de Rayan
      </Typography>
      <Typography>
        ¡Has iniciado sesión correctamente!
      </Typography>
    </Box>
  );
}