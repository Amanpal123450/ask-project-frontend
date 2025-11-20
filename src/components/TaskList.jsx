import React from 'react';

export default function TaskList({ tasks = [], onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No tasks yet. Create your first task!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map(t => (
        <div 
          key={t._id} 
          className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-800 mb-1">
                {t.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                {t.description}
              </p>
              <p className="text-xs text-gray-400">
                📅 {new Date(t.createdAt).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })}
              </p>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => onEdit(t)} 
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
              >
                ✏️ Edit
              </button>
              <button 
                onClick={() => onDelete(t)} 
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}