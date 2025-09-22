import { useState } from 'react';
import { taskService } from '../services/taskService';

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    const result = await taskService.toggleTask(task._id);
    if (result.success) {
      onTaskUpdated(result.data);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) return;
    setDeleting(true);
    const result = await taskService.deleteTask(task._id);
    if (result.success) {
      onTaskDeleted(task._id);
    }
    setDeleting(false);
  };

  return (
    <div className={`flex items-center bg-gradient-to-r from-white to-blue-50 rounded-xl shadow px-5 py-3 mb-3 border border-blue-100 transition-all ${task.done ? 'opacity-60' : 'hover:shadow-lg hover:border-blue-300'}`}>
      {/* Toggle */}
      <button
        onClick={handleToggleComplete}
        disabled={loading}
        className="mr-3 focus:outline-none relative"
        title={task.done ? 'Marcar como pendiente' : 'Marcar como completada'}
        style={{ width: 36, height: 24 }}
      >
        <span className={`block w-9 h-5 rounded-full transition-colors duration-200 ${task.done ? 'bg-blue-500' : 'bg-gray-300'}`}></span>
        <span className={`absolute left-0 top-0 mt-0.5 ml-0.5 w-4 h-4 rounded-full bg-white border border-gray-300 shadow transition-transform duration-200 ${task.done ? 'translate-x-5 border-blue-500' : ''}`}></span>
      </button>

      {/* Título clickable */}
      <span
        className={`flex-1 text-base font-semibold cursor-pointer select-text ${task.done ? 'line-through text-gray-400' : 'text-blue-900'} transition-colors`}
        title={task.title}
        tabIndex={0}
      >
        {task.title}
      </span>

      {/* Botón eliminar */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="ml-3 p-2 rounded-full bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-300 transition"
        title="Eliminar tarea"
      >
        <svg className="h-5 w-5 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default TaskItem;
