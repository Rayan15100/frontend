import { createSlice } from '@reduxjs/toolkit'; // Importamos la función 

// 1. Definimos la forma de nuestro estado de autenticación
export interface AuthState {
  isAutenticated: boolean;
  userName: string;
  userRol: string;
}

// 2. Definimos el estado inicial (usuario no logueado)
const initialAuthState: AuthState = {
  isAutenticated: false,
  userName: "",
  userRol: ""
};

// 3. Creamos el "slice"
const authSlice = createSlice({
  name: 'authentication', // Nombre del slice 
  initialState: initialAuthState, // Estado inicial
  
  // 4. Definimos los "reducers": las funciones que cambian el estado 
  reducers: {
    
    // Reducer para "login": se activa cuando el usuario entra
    login: (state, action) => {
      // action.payload contendrá los datos que enviemos (nombre y rol) 
      const userData = action.payload; 
      state.isAutenticated = true; // Cambiamos el estado a autenticado 
      state.userName = userData.name; // Guardamos el nombre 
      state.userRol = userData.rol; // Guardamos el rol
    },
    
    // Reducer para "logout": se activa cuando el usuario sale
    logout: (state) => {
      // Reseteamos el estado al inicial 
      state.isAutenticated = false;
      state.userName = "";
      state.userRol = "";
      // O simplemente: return initialAuthState;
    }
  }
});

// 5. Exportamos las "acciones" (login, logout) para usarlas en los componentes 
export const authActions = authSlice.actions;

// 6. Exportamos el reducer para registrarlo en el store central 
export default authSlice.reducer;