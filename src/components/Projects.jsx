export default function Projects() {
  const projects = [
    {
      number: 1,
      title: "Calculator",
      description:
        "A simple and interactive calculator that performs basic arithmetic operations. Built with a clean interface and responsive design.",
      skills: ["HTML5", "CSS3", "JavaScript"],
    },
    {
      number: 2,
      title: "Weather Dashboard",
      description:
        "A weather dashboard that uses a weather API to fetch and display real-time weather information, allowing users to search for different cities and explore current weather conditions.",
      skills: ["React.js", "CSS3", "JavaScript", "REST API"],
    },
    {
      number: 3,
      title: "Movie Dashboard",
      description:
        "A movie search dashboard that integrates a movie API to retrieve and display movie information. Users can search for movies and explore details such as titles, posters, and descriptions.",
      skills: ["React.js", "CSS3", "JavaScript", "REST API"],
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <h1>Projects</h1>
        <p>WHAT I'VE BUILT</p>
      </div>
      <div className="project-container">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <p>{project.number}</p>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="project-skills">
              {project.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
