import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, onTaskUpdated, onTaskDeleted }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl shadow-lg p-8 flex flex-col items-center border border-blue-200 animate-pulse">
          <svg className="animate-spin h-10 w-10 text-blue-500 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-lg text-blue-700 font-semibold">Cargando tareas...</span>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl shadow-lg p-10 flex flex-col items-center border border-blue-100">
          <svg className="h-12 w-12 text-blue-400 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-bold text-blue-800 mb-1">¡No hay tareas aún!</h3>
          <p className="text-blue-500 mb-2">Agrega una arriba para comenzar</p>
        </div>
      </div>
    );
  }

  // Separar tareas completadas y pendientes
  const pendingTasks = tasks.filter(task => !task.done);
  const completedTasks = tasks.filter(task => task.done);

  return (
    <div className="space-y-8">
      {/* Tareas pendientes */}
      {pendingTasks.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-900">
                Tareas Pendientes
              </h3>
              <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                {pendingTasks.length}
              </span>
            </div>
            
            {pendingTasks.length > 0 && (
              <div className="text-sm text-gray-500">
                {Math.round((completedTasks.length / tasks.length) * 100)}% completado
              </div>
            )}
          </div>
          
          <div className="grid gap-4">
            {pendingTasks.map(task => (
              <TaskItem
                key={task._id}
                task={task}
                onTaskUpdated={onTaskUpdated}
                onTaskDeleted={onTaskDeleted}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tareas completadas */}
      {completedTasks.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-900">
                Tareas Completadas
              </h3>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                {completedTasks.length}
              </span>
            </div>
            
            {completedTasks.length > 3 && (
              <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                Ver todas
              </button>
            )}
          </div>
          
          <div className="grid gap-4">
            {completedTasks.slice(0, 3).map(task => (
              <TaskItem
                key={task._id}
                task={task}
                onTaskUpdated={onTaskUpdated}
                onTaskDeleted={onTaskDeleted}
              />
            ))}
            
            {completedTasks.length > 3 && (
              <div className="glass-effect rounded-xl p-4 text-center border border-gray-200">
                <p className="text-sm text-gray-600">
                  Y {completedTasks.length - 3} tareas completadas más...
                </p>
                <button className="mt-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                  Ver todas las tareas completadas
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Indicador de productividad */}
      {tasks.length > 0 && (
        <div className="glass-effect rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">Tu Progreso Hoy</h4>
            <div className="text-2xl font-bold text-green-600">
              {Math.round((completedTasks.length / tasks.length) * 100)}%
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div 
              className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(completedTasks.length / tasks.length) * 100}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-sm text-gray-600">
            <span>{completedTasks.length} de {tasks.length} completadas</span>
            <span>{pendingTasks.length} pendientes</span>
          </div>
          
          {completedTasks.length === tasks.length && tasks.length > 0 && (
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <svg className="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium text-green-800">
                  ¡Felicidades! Has completado todas tus tareas 🎉
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskList;