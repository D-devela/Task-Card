import React, { useState, useEffect } from 'react';

const TodoCard = () => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  
  const taskData = {
    title: "Complete project documentation",
    description: "Write comprehensive documentation for the new component library including API references and examples.",
    priority: "High",
    status: "Pending",
    tags: ["work", "urgent", "design"],
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
  };


  const calculateTimeRemaining = () => {
    const now = new Date();
    const due = new Date(taskData.dueDate);
    const diffMs = due - now;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMs < 0) {
      const overdueMins = Math.abs(diffMins);
      const overdueHours = Math.abs(diffHours);
      const overdueDays = Math.abs(diffDays);
      
      if (overdueDays > 0) {
        return `Overdue by ${overdueDays} day${overdueDays > 1 ? 's' : ''}`;
      } else if (overdueHours > 0) {
        return `Overdue by ${overdueHours} hour${overdueHours > 1 ? 's' : ''}`;
      } else if (overdueMins > 0) {
        return `Overdue by ${overdueMins} minute${overdueMins > 1 ? 's' : ''}`;
      } else {
        return "Overdue now!";
      }
    }

    if (diffDays > 1) {
      return `Due in ${diffDays} days`;
    } else if (diffDays === 1) {
      return "Due tomorrow";
    } else if (diffHours > 0) {
      return `Due in ${diffHours} hour${diffHours > 1 ? 's' : ''}`;
    } else if (diffMins > 0) {
      return `Due in ${diffMins} minute${diffMins > 1 ? 's' : ''}`;
    } else {
      return "Due now!";
    }
  };


  useEffect(() => {
    const updateTime = () => {
      setTimeRemaining(calculateTimeRemaining());
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const handleToggle = () => {
    setIsCompleted(!isCompleted);
  };

  const handleEdit = () => {
    console.log("edit clicked");
  };

  const handleDelete = () => {
    alert("Delete clicked");
  };

  const getPriorityColor = () => {
    switch(taskData.priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = () => {
    if (isCompleted) return 'bg-green-100 text-green-800';
    return 'bg-blue-100 text-blue-800';
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <article 
      data-testid="test-todo-card"
      className="w-full max-w-[500px] mx-auto bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden transition-shadow hover:shadow-lg"
    >
      <div className="p-4 sm:p-5">
    
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                id="completion-toggle"
                data-testid="test-todo-complete-toggle"
                checked={isCompleted}
                onChange={handleToggle}
                className="w-5 h-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Mark task as complete"
              />
              <h2 
                data-testid="test-todo-title"
                className={`text-lg sm:text-xl font-semibold text-gray-900 transition-all ${
                  isCompleted ? 'line-through text-gray-500' : ''
                }`}
              >
                {taskData.title}
              </h2>
            </div>
          </div>
          
          
          <div 
            data-testid="test-todo-status"
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}
            aria-label={`Task status: ${isCompleted ? 'Done' : taskData.status}`}
          >
            {isCompleted ? 'Done' : taskData.status}
          </div>
        </div>

   
        <p 
          data-testid="test-todo-description"
          className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed"
        >
          {taskData.description}
        </p>


        <div className="flex flex-wrap gap-3 mb-4">
          <div 
            data-testid="test-todo-priority"
            className={`px-2 py-1 rounded-md text-xs sm:text-sm font-medium ${getPriorityColor()}`}
            aria-label={`Priority: ${taskData.priority}`}
          >
            Priority: {taskData.priority}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <time 
              data-testid="test-todo-due-date"
              dateTime={taskData.dueDate.toISOString()}
              className="text-xs sm:text-sm text-gray-600 flex items-center gap-1"
            >
              📅 Due: {formatDate(taskData.dueDate)}
            </time>
            
            <time 
              data-testid="test-todo-time-remaining"
              dateTime={taskData.dueDate.toISOString()}
              className="text-xs sm:text-sm font-medium text-orange-600 flex items-center gap-1"
            >
              ⏰ {timeRemaining}
            </time>
          </div>
        </div>

       
        <div 
          data-testid="test-todo-tags"
          className="mb-5"
        >
          <ul className="flex flex-wrap gap-2" role="list">
            {taskData.tags.map((tag) => (
              <li key={tag}>
                <span 
                  data-testid={`test-todo-tag-${tag}`}
                  className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm"
                >
                  #{tag}
                </span>
              </li>
            ))}
          </ul>
        </div>

     
        <div className="flex gap-3 pt-3 border-t border-gray-200">
          <button
            data-testid="test-todo-edit-button"
            onClick={handleEdit}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            aria-label="Edit task"
          >
            Edit
          </button>
          <button
            data-testid="test-todo-delete-button"
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
            aria-label="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default TodoCard;