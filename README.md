# Frontend de Gestión de Tareas

Este es el frontend de la aplicación de gestión de tareas construido con React, Vite y Tailwind CSS.

## Características

- 🔐 **Autenticación completa**: Login y registro de usuarios
- 📝 **Gestión de tareas**: Crear, listar, marcar como completadas y eliminar tareas
- 🛡️ **Rutas protegidas**: Acceso controlado a páginas privadas
- 📱 **Diseño responsivo**: Optimizado para dispositivos móviles y de escritorio
- ⚡ **Interfaz moderna**: Diseño limpio con Tailwind CSS
- 🔄 **Estados de carga**: Indicadores visuales para todas las operaciones
- ❌ **Manejo de errores**: Mensajes de error claros y opciones de reintento

## Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de desarrollo rápida
- **React Router Dom** - Enrutamiento del lado del cliente
- **Axios** - Cliente HTTP para comunicación con el backend
- **Tailwind CSS** - Framework de CSS utilitario
- **Context API** - Gestión de estado de autenticación

## Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── ErrorMessage.jsx
│   ├── LoadingSpinner.jsx
│   ├── ProtectedRoute.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   └── TaskList.jsx
├── contexts/           # Contextos de React
│   └── AuthContext.jsx
├── pages/             # Páginas principales
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Tasks.jsx
├── services/          # Servicios de API
│   └── taskService.js
└── App.jsx           # Componente raíz
```

## Instalación y Configuración

### Prerrequisitos

- Node.js 16+ 
- npm o yarn
- Backend corriendo en `http://localhost:3000`

### Pasos de Instalación

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno** (opcional):
   Crear un archivo `.env` en la raíz del proyecto si necesitas cambiar la URL del backend:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. **Abrir la aplicación**:
   Navega a `http://localhost:5173` en tu navegador

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la construcción de producción
- `npm run lint` - Ejecuta el linter ESLint

## Funcionalidades

### Autenticación

- **Registro**: Los usuarios pueden crear una cuenta nueva
- **Login**: Autenticación con email y contraseña
- **Logout**: Cerrar sesión y limpiar tokens
- **Persistencia**: Las sesiones se mantienen entre recargas de página
- **Protección automática**: Redirección automática según el estado de autenticación

### Gestión de Tareas

- **Crear tareas**: Formulario con título y descripción opcional
- **Listar tareas**: Vista organizada de tareas pendientes y completadas
- **Marcar como completada**: Toggle del estado de las tareas
- **Eliminar tareas**: Confirmación antes de eliminar
- **Estadísticas**: Contador de tareas y progreso de completado

### Experiencia de Usuario

- **Estados de carga**: Spinners y indicadores de progreso
- **Manejo de errores**: Mensajes de error claros y útiles
- **Validación de formularios**: Validación en tiempo real
- **Diseño responsivo**: Optimizado para móviles y escritorio
- **Empty states**: Mensajes cuando no hay contenido para mostrar

## Conexión con el Backend

El frontend está configurado para conectarse con el backend en `http://localhost:3000/api`. 

### Endpoints utilizados:

- `POST /auth/register` - Registro de usuarios
- `POST /auth/login` - Autenticación
- `GET /users/profile` - Obtener perfil del usuario
- `GET /tasks` - Obtener tareas del usuario
- `POST /tasks` - Crear nueva tarea
- `PUT /tasks/:id` - Actualizar tarea
- `PATCH /tasks/:id/toggle` - Alternar estado de completado
- `DELETE /tasks/:id` - Eliminar tarea

### Autenticación automática:

- Los tokens JWT se almacenan en `localStorage`
- Se incluyen automáticamente en todas las peticiones HTTP
- La sesión se valida al cargar la aplicación
- Redirección automática en caso de token expirado

## Consideraciones de Producción

Para desplegar en producción:

1. **Construir la aplicación**:
   ```bash
   npm run build
   ```

2. **Configurar variables de entorno** para producción
3. **Servir archivos estáticos** desde el directorio `dist/`
4. **Configurar proxy reverso** para el backend si es necesario+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
