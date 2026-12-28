function ProjectCard({ project, onClick }) {
  return (
    <div className="project-card" onClick={onClick}>
      <img src={project.image} alt={project.title} />
      <div className="project-card-overlay">
        <span>View Project</span>
      </div>
      <div className="project-card-info">
        <div>
          <h2>{project.title}</h2>
          <p>{project.category}</p>
        </div>
        <p>{project.year}</p>
      </div>
    </div>
  );
}

export default ProjectCard;
