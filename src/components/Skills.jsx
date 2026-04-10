const skills = [
  "Python",
  "React",
  "OpenCV",
  "Flask",
  "Machine Learning",
  "Computer Vision",
  "JavaScript",
  "HTML/CSS",
  "MediaPipe",
];

function Skills() {
  return (
    <div className="skills-card">
      <p className="card-label">// skills</p>
      <div className="skills-grid">
        {skills.map((skill) => (
          <span className="skill-pill" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;
