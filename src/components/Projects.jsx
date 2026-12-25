import './Projects.css';

function Projects() {
  return (
    <main className="projects-page">
      <div className="projects-container">
        <h1>Projects</h1>
        <p className="projects-intro">These are always in progress!</p>

        <div className="projects-grid">
          <article className="project-card">
            <h2>Secret Hitler Online</h2>
            <p>
              An online social-deduction multiplayer game hosted on Render.
            </p>
            <a
              href="https://brianjiang88.github.io/secret-hitler/"
              target="_blank"
              rel="noreferrer"
            >
              Play game.
            </a>
          </article>

          <article className="project-card">
            <h2>Personal Website</h2>
            <p>
              Built with React and Vite and hosted on GitHub Pages.
            </p>
            <a
              href="https://github.com/brianjiang88/brianjiang88.github.io"
              target="_blank"
              rel="noreferrer"
            >
              View code.
            </a>
          </article>
        </div>
      </div>
    </main>
  );
}

export default Projects;
