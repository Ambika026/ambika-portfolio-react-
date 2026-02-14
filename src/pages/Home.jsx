import profile from "../assets/profile.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h1>
          Hi, I'm <span>Jirobe Ambika</span>
        </h1>

        <h3>Frontend Developer | React.js | JavaScript</h3>

        <p>
          MCA graduate and Frontend Developer Fresher with strong skills in
          HTML, CSS, JavaScript, and React.js. Passionate about building
          responsive, user-friendly web applications with clean UI.
        </p>

        {/* Buttons */}
        <div className="btn-group">
          <a
            href="https://drive.google.com/uc?export=download&id=1AbCDeFGhIjKlmNOPqrSTu"
            className="btn btn-resume"
            target="_blank"
            rel="noreferrer"
>
  Download CV
</a>


          <Link to="/projects" className="btn btn-projects">
    View Projects
  </Link>
        </div>

        {/* Contact Info */}
        <div className="home-info">
          <p>📍 Bengaluru, Karnataka</p>
          <p>
            🔗{" "}
            <a
              href="https://www.linkedin.com/in/jirobe-ambika"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </p>
          <p>
            📧{" "}
            <a href="mailto:ambikajirobe06@gmail.com">
              ambikajirobe06@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className="home-image">
        <img src={profile} alt="Jirobe Ambika" />
      </div>
    </section>
  );
}

export default Home;
