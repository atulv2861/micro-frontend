import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-b1">
        <div className="app-b1-content">
          <h2>📁 Project Management - Module 1</h2>
          <p>Manage your projects and track progress</p>
          
          <div className="project-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="progress">
                  <div className="progress-bar" style={{ width: `${project.progress}%` }}></div>
                </div>
                <p>{project.progress}% Complete</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Router>
  );
};

const projects = [
  {
    id: 1,
    name: 'Website Redesign',
    description: 'Complete redesign of company website',
    progress: 75
  },
  {
    id: 2,
    name: 'Mobile App',
    description: 'Development of new mobile application',
    progress: 45
  },
  {
    id: 3,
    name: 'API Integration',
    description: 'Integrate third-party APIs',
    progress: 90
  },
  {
    id: 4,
    name: 'Database Migration',
    description: 'Migrate to new database system',
    progress: 30
  }
];

export default App;
