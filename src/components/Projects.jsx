const projects = [
  {
    name: "ASL Interpreter",
    desc: "A web app that reads and interprets American Sign Language using computer vision",
    stack: "Python · Flask · React · MediaPipe · OpenCV",
  },
  {
    name: "Gesture Car Game",
    desc: "A gesture controlled car dodging game using hand tracking",
    stack: "Python · Arcade · RandomForest · MediaPipe",
  },
  {
    name: "Project Placeholder",
    desc: "Description goes here",
    stack: "Stack · Stack · Stack",
  },
];

function Projects() {
  return (
    <div className="projects-card">
      <p className="card-label">// projects</p>
      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-item" key={project.name}>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-desc">{project.desc}</p>
            <p className="project-stack">{project.stack}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
