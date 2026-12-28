import useScrollReveal from "../hooks/useScrollReveal";

function Skills() {
  const skills = [
    "Adobe Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "Photoshop",
    "Color Grading",
    "Motion Graphics",
    "Sound Design",
    "Short-form Editing",
  ];

  const labelRef = useScrollReveal();
  const listRef = useScrollReveal();

  return (
    <section id="skills" className="skills">

      <div ref={labelRef} className="section-label reveal">
        SKILLS
      </div>

      <div ref={listRef} className="skills-list stagger">
        {skills.map((skill) => (
          <div className="skill" key={skill}>
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
