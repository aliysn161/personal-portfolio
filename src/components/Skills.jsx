import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Server,
  Database,
  Laptop,
} from "lucide-react";

const categories = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      {
        name: "HTML5",
        level: "Intermediate",
        percentage: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        level: "Intermediate",
        percentage: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        level: "Intermediate",
        percentage: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "React.js",
        level: "Intermediate",
        percentage: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
    ],
  },

  {
    title: "Backend Development",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        level: "Familiar",
        percentage: 30,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "PHP",
        level: "Familiar",
        percentage: 30,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
    ],
  },

  {
    title: "Database",
    icon: Database,
    skills: [
      {
        name: "MySQL",
        level: "Intermediate",
        percentage: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
    ],
  },

  {
    title: "Programming Languages",
    icon: Laptop,
    skills: [
      {
        name: "Java",
        level: "Intermediate",
        percentage: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "C",
        level: "Familiar",
        percentage: 30,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="skills-heading">
        <h1>My Skills</h1>
        <p>Technologies I've learned and worked with</p>
      </div>

      <div className="categories-container">
        {categories.map((category) => {
          const CategoryIcon = category.icon;

          return (
            <div className="skill-category" key={category.title}>
              <div className="category-heading">
                <CategoryIcon size={25} />
                <h2>{category.title}</h2>
              </div>

              <div className="skills-grid">
                {category.skills.map((skill) => (
                  <div className="skill-card" key={skill.name}>
                    <div className="skill-info">
                      <div className="skill-name">
                        <img
                          src={skill.logo}
                          alt={`${skill.name} logo`}
                        />
                        <h3>{skill.name}</h3>
                      </div>

                      <span>{skill.level}</span>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: visible
                            ? `${skill.percentage}%`
                            : "0%",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
