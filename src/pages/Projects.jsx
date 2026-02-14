import React from "react";

const Projects = () => {
  return (
    <section className="projects-page">
      <h1>Projects</h1>

      {/* ===== PROJECT 1 ===== */}
      <div className="project-card">
        <h3>Food for Needy</h3>
        <span className="project-tech">React.js</span>

        <p>
          Developed a responsive React.js web application to connect food donors
          with NGOs and volunteers, helping reduce food waste and support needy
          communities.
        </p>

        <ul>
          <li>Used React Hooks (useState, useEffect) for state and lifecycle management</li>
          <li>Integrated geolocation APIs for seamless navigation and connections</li>
          <li>Focused on intuitive UI, accessibility, and usability</li>
          <li>Implemented mobile-first responsive design using CSS and Flexbox</li>
        </ul>

        <div className="project-links">
          <a
            href="https://drive.google.com/drive/folders/1RaMk7otCPoQIgrZbi1YHlTHGabT9RHKV"
            target="_blank"
            rel="noreferrer"
          >
            View Project (Drive)
          </a>
        </div>
      </div>

      {/* ===== PROJECT 2 ===== */}
      <div className="project-card">
        <h3>Virtual Plant Store</h3>
        <span className="project-tech">React.js</span>

        <p>
          Built a front-end e-commerce application using React.js for browsing
          and purchasing plant products with a clean and user-friendly interface.
        </p>

        <ul>
          <li>Implemented dynamic product listing and filtering functionality</li>
          <li>Added cart functionality for product selection</li>
          <li>Created reusable components to improve maintainability</li>
          <li>Managed application state for cart and products using React state</li>
        </ul>

        <div className="project-links">
          <a
            href="https://drive.google.com/drive/folders/1gvgC1c7Df93uj-h9YcuZrDUYssSfhLvX"
            target="_blank"
            rel="noreferrer"
          >
            View Project (Drive)
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

