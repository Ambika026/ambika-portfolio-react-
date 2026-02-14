import React from "react";
import html from "../assets/HTML.png";
import css from "../assets/css.png";
import js from "../assets/js.jpg";
import react from "../assets/react.png";

const About = () => {
  return (
    <section className="about-page">
      <h1>About Me</h1>

      <p className="about-intro">
        I am an MCA graduate and a passionate Frontend Developer.
        I love building responsive, user-friendly web applications using
        modern frontend technologies.
      </p>

      {/* Info Cards */}
      <div className="about-cards">
        <div className="about-card">
          <h3>🎓 Education</h3>
          <p>MCA – 2024</p>
          <p>
            <strong>College:</strong> National Institute of Engineering Mysuru
          </p>
        </div>

        <div className="about-card">
          <h3>📍 Location</h3>
          <p>Bengaluru, Karnataka</p>
        </div>
      </div>

      {/* Skills Section */}
      <h2 className="skills-title">Skills</h2>

      <div className="skills-container">
        <div className="skill-card">
          <img src={html} alt="HTML" />
          <p>HTML</p>
        </div>

        <div className="skill-card">
          <img src={css} alt="CSS" />
          <p>CSS</p>
        </div>

        <div className="skill-card">
          <img src={js} alt="JavaScript" />
          <p>JavaScript</p>
        </div>

        <div className="skill-card">
          <img src={react} alt="React" />
          <p>React.js</p>
        </div>
      </div>
    </section>
  );
};

export default About;
