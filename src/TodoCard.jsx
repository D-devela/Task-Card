// Part 1: TodoCard.jsx - Stage 1A (Fully compliant with all requirements)
import React, { useState, useEffect, useRef } from 'react';

const TodoCard = () => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [status, setStatus] = useState('Pending');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isOverdue, setIsOverdue] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: 'Complete project documentation and review pull requests',
    description: 'Write comprehensive documentation for the new component library including API references, examples, and best practices. This is a long description that will be truncated in collapsed mode to demonstrate the expand/collapse functionality properly. Additionally, review all open PRs and provide feedback before the end of the week.',
    priority: 'High',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000)
  });
  
  const [displayData, setDisplayData] = useState({ ...editFormData });
  const editButtonRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const saveButtonRef = useRef(null);
  const titleInputRef = useRef(null);

  const calculateTimeRemaining = (dueDate, completed) => {
    if (completed) return { text: 'Completed', isOverdue: false };
    
    const now = new Date();
    const due = new Date(dueDate);
    const diffMs = due - now;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMs < 0) {
      const overdueMins = Math.abs(diffMins);
      const overdueHours = Math.abs(diffHours);
      const overdueDays = Math.abs(diffDays);
      
      let text = '';
      if (overdueDays > 0) text = `Overdue by ${overdueDays} day${overdueDays > 1 ? 's' : ''}`;
      else if (overdueHours > 0) text = `Overdue by ${overdueHours} hour${overdueHours > 1 ? 's' : ''}`;
      else text = `Overdue by ${overdueMins} minute${overdueMins > 1 ? 's' : ''}`;
      
      return { text, isOverdue: true };
    }

    let text = '';
    if (diffDays > 1) text = `Due in ${diffDays} days`;
    else if (diffDays === 1) text = "Due tomorrow";
    else if (diffHours > 0) text = `Due in ${diffHours} hour${diffHours > 1 ? 's' : ''}`;
    else if (diffMins > 0) text = `Due in ${diffMins} minute${diffMins > 1 ? 's' : ''}`;
    else text = "Due now!";
    
    return { text, isOverdue: false };
  };

  useEffect(() => {
    const updateTime = () => {
      const result = calculateTimeRemaining(displayData.dueDate, isCompleted);
      setTimeRemaining(result.text);
      setIsOverdue(result.isOverdue);
    };
    
    updateTime();
    if (!isCompleted) {
      const interval = setInterval(updateTime, 45000);
      return () => clearInterval(interval);
    }
  }, [displayData.dueDate, isCompleted]);

  const handleToggle = () => {
    if (!isCompleted) {
      setIsCompleted(true);
      setStatus('Done');
    } else {
      setIsCompleted(false);
      setStatus('Pending');
    }
  };

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setIsCompleted(newStatus === 'Done');
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditFormData({ ...displayData });
    setTimeout(() => {
      if (titleInputRef.current) titleInputRef.current.focus();
    }, 100);
  };

  const handleSave = () => {
    setDisplayData({ ...editFormData });
    setIsEditing(false);
    setTimeout(() => {
      if (editButtonRef.current) editButtonRef.current.focus();
    }, 0);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTimeout(() => {
      if (editButtonRef.current) editButtonRef.current.focus();
    }, 0);
  };

  const getPriorityColor = () => {
    if (isOverdue && !isCompleted) return 'border-l-4 border-red-600 bg-red-50';
    switch(displayData.priority) {
      case 'High': return 'border-l-4 border-red-500 bg-red-50';
      case 'Medium': return 'border-l-4 border-yellow-500 bg-yellow-50';
      case 'Low': return 'border-l-4 border-green-500 bg-green-50';
      default: return 'border-l-4 border-gray-500';
    }
  };

  const getPriorityIndicator = () => {
    switch(displayData.priority) {
      case 'High': return 'bg-red-500 shadow-lg ring-2 ring-red-200';
      case 'Medium': return 'bg-yellow-500 ring-2 ring-yellow-200';
      case 'Low': return 'bg-green-500 ring-2 ring-green-200';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = () => {
    if (status === 'Done') return 'bg-green-100 text-green-800';
    if (status === 'In Progress') return 'bg-blue-100 text-blue-800 font-semibold border-l-2 border-blue-500';
    return 'bg-gray-100 text-gray-800';
  };

  const getTitleStyle = () => {
    if (isCompleted) return 'line-through text-gray-500';
    if (displayData.priority === 'High') return 'text-red-900 font-bold';
    return 'text-gray-900';
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (isEditing) {
    return (
      <article data-testid="test-todo-card" className="w-full max-w-[500px] mx-auto bg-white rounded-lg shadow-md border border-gray-200 p-4 sm:p-5">
        <form 
          data-testid="test-todo-edit-form" 
          onSubmit={(e) => e.preventDefault()} 
          className="space-y-4"
        >
          <div>
            <label htmlFor="title-input" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              id="title-input"
              ref={titleInputRef}
              data-testid="test-todo-edit-title-input"
              type="text"
              value={editFormData.title}
              onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              aria-label="Task title"
            />
          </div>
          
          <div>
            <label htmlFor="desc-input" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              id="desc-input"
              data-testid="test-todo-edit-description-input"
              value={editFormData.description}
              onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Task description"
            />
          </div>
          
          <div>
            <label htmlFor="priority-select" className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              id="priority-select"
              data-testid="test-todo-edit-priority-select"
              value={editFormData.priority}
              onChange={(e) => setEditFormData({ ...editFormData, priority: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Priority level"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="due-date-input" className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <input
              id="due-date-input"
              data-testid="test-todo-edit-due-date-input"
              type="date"
              value={editFormData.dueDate.toISOString().split('T')[0]}
              onChange={(e) => setEditFormData({ ...editFormData, dueDate: new Date(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              aria-label="Due date"
            />
          </div>
          
          <div className="flex gap-3 pt-3 flex-col sm:flex-row">
            <button
              type="button"
              data-testid="test-todo-save-button"
              onClick={handleSave}
              ref={saveButtonRef}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              aria-label="Save changes"
            >
              Save
            </button>
            <button
              type="button"
              data-testid="test-todo-cancel-button"
              onClick={handleCancel}
              ref={cancelButtonRef}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              aria-label="Cancel editing"
            >
              Cancel
            </button>
          </div>
        </form>
      </article>
    );
  }

  return (
    <article 
      data-testid="test-todo-card"
      className={`w-full max-w-[500px] mx-auto bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden transition-all ${getPriorityColor()}`}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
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
                className={`text-lg sm:text-xl font-semibold transition-all ${getTitleStyle()}`}
              >
                {displayData.title}
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div 
              data-testid="test-todo-priority-indicator"
              className={`w-3.5 h-3.5 rounded-full ${getPriorityIndicator()}`}
              aria-label={`Priority indicator: ${displayData.priority}`}
              title={`Priority: ${displayData.priority}`}
            />
            <div 
              data-testid="test-todo-status"
              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}
              aria-label={`Current status: ${status}`}
            >
              {status}
            </div>
          </div>
        </div>

      {displayData.description.length > 100 ? (
  <button
    data-testid="test-todo-expand-toggle"
    onClick={() => setIsExpanded(!isExpanded)}
    aria-expanded={isExpanded}
    aria-controls="collapsible-section"
    className="mb-3 text-sm text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1 font-medium"
  >
    {isExpanded ? 'Show less ▲' : 'Show more ▼'}
  </button>
) : null}
        <div id="collapsible-section" data-testid="test-todo-collapsible-section">
          {isExpanded || displayData.description.length <= 100 ? (
            <p 
              data-testid="test-todo-description"
              className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed"
            >
              {displayData.description}
            </p>
          ) : (
            <p 
              data-testid="test-todo-description"
              className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed"
            >
              {displayData.description.substring(0, 100)}...
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3 mb-4 items-center">
          <div 
            data-testid="test-todo-priority"
            className="text-xs sm:text-sm font-medium"
            aria-label={`Priority: ${displayData.priority}`}
          >
            📊 Priority: {displayData.priority}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <time 
              data-testid="test-todo-due-date"
              dateTime={displayData.dueDate.toISOString()}
              className="text-xs sm:text-sm text-gray-600"
            >
              📅 Due: {formatDate(displayData.dueDate)}
            </time>
            
            <time 
              data-testid="test-todo-time-remaining"
              dateTime={displayData.dueDate.toISOString()}
              className={`text-xs sm:text-sm font-medium flex items-center gap-1 ${isOverdue && !isCompleted ? 'text-red-600 font-bold' : 'text-orange-600'}`}
              aria-live="polite"
            >
              ⏰ {timeRemaining}
            </time>

            {isOverdue && !isCompleted && (
              <div 
                data-testid="test-todo-overdue-indicator"
                className="text-xs sm:text-sm font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded"
                aria-label="Task is overdue"
              >
                ⚠️ OVERDUE
              </div>
            )}
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="status-control" className="text-sm font-medium text-gray-700 mr-2">Status:</label>
          <select
            id="status-control"
            data-testid="test-todo-status-control"
            value={status}
            onChange={handleStatusChange}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Task status selector"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>

        <div data-testid="test-todo-tags" className="mb-5">
          <ul className="flex flex-wrap gap-2" role="list" aria-label="Task tags">
            <li><span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm">#work</span></li>
            <li><span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm">#urgent</span></li>
            <li><span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm">#documentation</span></li>
          </ul>
        </div>

        <div className="flex gap-3 pt-3 border-t border-gray-200">
          <button
            data-testid="test-todo-edit-button"
            onClick={handleEdit}
            ref={editButtonRef}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            aria-label="Edit task"
          >
            ✏️ Edit
          </button>
          <button
            data-testid="test-todo-delete-button"
            onClick={() => alert("Delete clicked")}
            className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
            aria-label="Delete task"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default TodoCard;