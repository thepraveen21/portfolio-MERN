import React from 'react';
import './SkillCard.css';

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card">
      <div className="skill-header">
        <h3>{skill.name}</h3>
        <span className="skill-category">{skill.category}</span>
      </div>
      <div className="skill-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${skill.proficiency}%` }}
          >
            <span className="progress-text">{skill.proficiency}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;