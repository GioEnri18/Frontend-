import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext({});

// Configurar axios para incluir el token en todas las peticiones
axios.defaults.baseURL = 'http://localhost:3001';
axios.defaults.headers.common['Content-Type'] = 'application/json';
axios.defaults.headers.common['Accept'] = 'application/json';

// Interceptor para agregar el token automáticamente
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de autenticación
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Verificar si el token es válido
      axios.get('/auth/profile')
        .then(response => {
          setUser(response.data);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/auth/login', { email, password });
      console.log('Respuesta del login:', response.data);
      
      const { access_token } = response.data;
      
      localStorage.setItem('token', access_token);
      
      // Obtener información del usuario usando el token
      try {
        const userResponse = await axios.get('/auth/profile', {
          headers: { Authorization: `Bearer ${access_token}` }
        });
        setUser(userResponse.data);
      } catch (profileError) {
        console.warn('No se pudo obtener el perfil del usuario:', profileError);
        setUser({ email }); // Fallback básico
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error en login:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al iniciar sesión' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      console.log('=== REGISTER FUNCTION ===');
      console.log('Intentando registrar usuario:', { name, email, password: '***' });
      console.log('URL del backend:', axios.defaults.baseURL);
      
      const requestData = { name, email, password };
      console.log('Datos de la petición:', requestData);
      
      const response = await axios.post('/auth/register', requestData);
      console.log('Respuesta del registro EXITOSA:', response.data);
      
      const { access_token } = response.data;
      
      if (!access_token) {
        console.error('No se recibió access_token en la respuesta');
        return { 
          success: false, 
          error: 'No se recibió token del servidor' 
        };
      }
      
      localStorage.setItem('token', access_token);
      
      // Obtener información del usuario usando el token
      try {
        const userResponse = await axios.get('/auth/profile', {
          headers: { Authorization: `Bearer ${access_token}` }
        });
        console.log('Perfil obtenido:', userResponse.data);
        setUser(userResponse.data);
      } catch (profileError) {
        console.warn('No se pudo obtener el perfil del usuario:', profileError);
        setUser({ name, email }); // Fallback básico
      }
      
      console.log('Registro completado exitosamente');
      return { success: true };
    } catch (error) {
      console.error('=== ERROR EN REGISTRO ===');
      console.error('Error completo:', error);
      console.error('Error response:', error.response);
      console.error('Error message:', error.message);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);
      
      let errorMessage = 'Error al registrarse';
      
      if (error.response) {
        // El servidor respondió con un código de error
        errorMessage = error.response.data?.message || `Error ${error.response.status}`;
      } else if (error.request) {
        // La petición se hizo pero no hubo respuesta
        errorMessage = 'No se pudo conectar con el servidor';
      } else {
        // Algo más pasó
        errorMessage = error.message;
      }
      
      console.error('Error final a mostrar:', errorMessage);
      
      return { 
        success: false, 
        error: errorMessage
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};