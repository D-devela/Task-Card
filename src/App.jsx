import React from 'react';
import TodoCard from './TodoCard';
import './index.css'


const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Task Manager</h1>
        <TodoCard />
      </div>
    </div>
  );
};

export default App;