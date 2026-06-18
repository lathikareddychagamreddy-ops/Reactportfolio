function Projects() {
  return (
    <section id="projects" className="card">
      <h2>Projects</h2>

      <div className="project-grid">

        <div className="project">
          <h3>Electronics Store</h3>
          <p>
            React-based e-commerce website with product listings, cart management, and routing.
          </p>
        </div>

        <div className="project">
          <h3>Expense Tracker</h3>
          <p>
            React application to manage expenses with state management and local storage.
          </p>
        </div>

        <div className="project">
          <h3>Portfolio Website</h3>
          <p>
            Personal portfolio built with React showcasing skills, projects, and contact information.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;