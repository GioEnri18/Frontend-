import { useState } from 'react';
import { taskService } from '../services/taskService';

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    if (!title.trim()) {
      setErrors({ title: 'El título es obligatorio' });
      return;
    }
    setLoading(true);
    const result = await taskService.createTask({ title });
    if (result.success) {
      setTitle('');
      onTaskCreated(result.data);
    } else {
      setErrors({ title: result.message || 'Error al crear tarea' });
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-8 bg-white rounded-xl shadow p-4 border border-gray-100">
      <div className="relative flex-1">
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg shadow-sm text-base placeholder-gray-400 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
          placeholder="Nueva tarea..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          disabled={loading}
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </div>
      <button
        type="submit"
        className="flex items-center gap-1 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-4 py-2 rounded-lg shadow font-semibold text-sm transition disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-300"
        disabled={loading}
        title="Crear tarea"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Crear
      </button>
      {errors.title && (
        <span className="text-red-500 text-xs ml-2 animate-pulse">{errors.title}</span>
      )}
    </form>
  );
};

export default TaskForm;
