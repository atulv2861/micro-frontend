import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import ContainerRoute from './ContainerRoute.jsx';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-b">
        <AppBHeader />
        <div style={{ flex: 1, width: '100%' }}>
          <Routes>
            <Route path="/app-b" element={<Navigate to="/app-b/module1/" replace />} />
            <Route path="/app-b/" element={<Navigate to="/app-b/module1/" replace />} />
            <Route path="/app-b/tasks" element={<TaskManager />} />
            <Route path="/app-b/module1/*" element={<ContainerRoute name="app-b1" host="http://localhost:4001" />} />
            <Route path="/app-b/module2/*" element={<ContainerRoute name="app-b2" host="http://localhost:4002" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

const AppBHeader = () => {
  const location = useLocation();
  
  return (
    <div className="app-b-header">
      <h1>📋 App B - Task Management Module</h1>
      <p>This is a micro-frontend application running independently</p>
      <nav style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
        <Link 
          to="/app-b/tasks" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname === '/app-b/tasks' || location.pathname === '/app-b/tasks/' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Tasks
        </Link>
        <Link 
          to="/app-b/module1/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname.startsWith('/app-b/module1') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Module 1
        </Link>
        <Link 
          to="/app-b/module2/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname.startsWith('/app-b/module2') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Module 2
        </Link>
      </nav>
    </div>
  );
};

const TaskManager = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete micro-frontend demo', completed: false },
    { id: 2, text: 'Review architecture documentation', completed: true },
    { id: 3, text: 'Prepare presentation slides', completed: false },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { 
        id: Date.now(), 
        text: newTask, 
        completed: false 
      }]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="app-b-content">
      <h2>Task Manager</h2>
      <p>Manage your tasks and stay organized</p>
      
      <div className="task-form">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div style={{ 
        marginBottom: '1rem', 
        padding: '1rem', 
        background: '#e9ecef', 
        borderRadius: '8px' 
      }}>
        <strong>Progress: {completedCount} / {totalCount} tasks completed</strong>
      </div>

      <div className="task-list">
        {tasks.map(task => (
          <div 
            key={task.id} 
            className={`task-item ${task.completed ? 'completed' : ''}`}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span>{task.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Analytics = () => {
  return (
    <div className="app-b-content">
      <h2>Analytics Dashboard</h2>
      <p>View insights and statistics about your tasks</p>
      
      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="number">156</div>
          <div className="label">Total Tasks</div>
        </div>
        <div className="analytics-card">
          <div className="number">89</div>
          <div className="label">Completed</div>
        </div>
        <div className="analytics-card">
          <div className="number">67</div>
          <div className="label">Pending</div>
        </div>
        <div className="analytics-card">
          <div className="number">57%</div>
          <div className="label">Completion Rate</div>
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
        <h3>Recent Activity</h3>
        <ul style={{ lineHeight: '2' }}>
          <li>Completed "Review architecture documentation" - 2 hours ago</li>
          <li>Created "Prepare presentation slides" - 5 hours ago</li>
          <li>Completed "Setup development environment" - Yesterday</li>
        </ul>
      </div>
    </div>
  );
};

const Settings = () => {
  return (
    <div className="app-b-content">
      <h2>Settings</h2>
      <p>Configure your task management preferences</p>
      
      <div style={{ marginTop: '2rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Notification Preferences
          </label>
          <select style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '2px solid #ddd' }}>
            <option>Enable all notifications</option>
            <option>Task reminders only</option>
            <option>Disable notifications</option>
          </select>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" defaultChecked />
            <span>Auto-save tasks</span>
          </label>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" />
            <span>Show completed tasks</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default App;
