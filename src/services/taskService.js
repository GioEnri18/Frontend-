import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const taskService = {
  // Obtener todas las tareas del usuario
  getTasks: async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener las tareas'
      };
    }
  },

  // Crear una nueva tarea
  createTask: async (taskData) => {
    try {
      const response = await axios.post(`${API_URL}/tasks`, taskData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al crear la tarea'
      };
    }
  },

  // Actualizar una tarea
  updateTask: async (taskId, taskData) => {
    try {
      const response = await axios.put(`${API_URL}/tasks/${taskId}`, taskData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al actualizar la tarea'
      };
    }
  },

  // Alternar el estado de completado de una tarea
  toggleTask: async (taskId) => {
    try {
      const response = await axios.patch(`${API_URL}/tasks/${taskId}/toggle`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al actualizar la tarea'
      };
    }
  },

  // Eliminar una tarea
  deleteTask: async (taskId) => {
    try {
      await axios.delete(`${API_URL}/tasks/${taskId}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al eliminar la tarea'
      };
    }
  }
};