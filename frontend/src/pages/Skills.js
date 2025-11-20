import React, { useState, useEffect } from 'react';
import SkillCard from '../components/SkillCard';
import { getSkills } from '../services/api';
import './Skills.css';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const data = await getSkills();
      setSkills(data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load skills. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools', 'Other'];

  const filteredSkills = filter === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === filter);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2>My Skills</h2>
          <p>Technologies and tools I work with</p>
        </div>

        {loading ? (
          <div className="loading">Loading skills...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <>
            <div className="filter-buttons">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`filter-btn ${filter === category ? 'active' : ''}`}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {filteredSkills.length === 0 ? (
              <div className="no-skills">
                <p>No skills in this category yet.</p>
              </div>
            ) : (
              <div className="skills-grid">
                {filteredSkills.map((skill) => (
                  <SkillCard key={skill._id} skill={skill} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Skills;