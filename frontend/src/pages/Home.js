import React from 'react';
import './Home.css';

const Home = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="home">
      <div className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Praveen Shayamal</span>
            </h1>
            <h2 className="hero-subtitle">Full Stack Developer</h2>
            <p className="hero-description">
              I build amazing web applications using modern technologies like React, Node.js, and MongoDB.
              Passionate about creating seamless user experiences and solving complex problems.
            </p>
            <div className="hero-buttons">
              <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
                View Projects
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="intro">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I'm a passionate full-stack developer with expertise in building modern web applications.
            I love turning ideas into reality through clean, efficient code and beautiful design.
          </p>
          <div className="stats">
            <div className="stat">
              <h3>10+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat">
              <h3>5+</h3>
              <p>Technologies</p>
            </div>
            <div className="stat">
              <h3>2+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;