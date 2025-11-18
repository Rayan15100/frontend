import { configureStore } from '@reduxjs/toolkit'; 
import authReducer from './authSlice'; // Importamos el reducer del slice 

// 1. Creamos el store y registramos nuestro slice 
export const store = configureStore({
  reducer: {
    // Le damos una clave a nuestro slice (ej: "authenticator") 
    authenticator: authReducer, 
  },
});

// 2. Exportamos los tipos de TypeScript para usarlos en la app 
// Esto nos ayudará con el autocompletado y la detección de errores
export type RootState = ReturnType<typeof store.getState>; 
export type AppDispatch = typeof store.dispatch; 