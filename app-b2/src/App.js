import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-b2">
        <div className="app-b2-content">
          <h2>👥 Team Collaboration - Module 2</h2>
          <p>Connect with your team members</p>
          
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-member">
                <div className="avatar">{member.avatar}</div>
                <h3>{member.name}</h3>
                <div className="role">{member.role}</div>
                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.8 }}>
                  {member.department}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Router>
  );
};

const teamMembers = [
  { id: 1, name: 'John Doe', role: 'Frontend Developer', department: 'Engineering', avatar: '👨‍💻' },
  { id: 2, name: 'Jane Smith', role: 'Backend Developer', department: 'Engineering', avatar: '👩‍💻' },
  { id: 3, name: 'Bob Johnson', role: 'Product Manager', department: 'Product', avatar: '👨‍💼' },
  { id: 4, name: 'Alice Williams', role: 'UI/UX Designer', department: 'Design', avatar: '👩‍🎨' },
  { id: 5, name: 'Charlie Brown', role: 'QA Engineer', department: 'Quality', avatar: '👨‍🔬' },
  { id: 6, name: 'Diana Prince', role: 'DevOps Engineer', department: 'Infrastructure', avatar: '👩‍🔧' }
];

export default App;
