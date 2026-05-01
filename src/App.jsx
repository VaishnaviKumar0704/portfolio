import React, { useEffect, useState } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaPython,
  FaJava,
  FaReact,
  FaGitAlt,
  FaDocker,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiJavascript,
  SiTensorflow,
  SiPytorch,
  SiKeras,
  SiScikitlearn,
  SiJupyter,
} from "react-icons/si";
import { MdCode, MdComputer } from "react-icons/md";
import "./App.css";
import myPhoto from "./assets/website_me.png";

function App() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const skills = [
    {
      title: "Languages",
      icons: [<SiCplusplus />, <FaJava />, <FaPython />, <SiJavascript />],
      text: "C, C++, Java, Python, SQL, JavaScript",
    },
    {
      title: "Frameworks & Libraries",
      icons: [<FaReact />, <SiTensorflow />, <SiPytorch />, <SiKeras />],
      text: "React.js, TensorFlow, PyTorch, Keras, Scikit-learn, Pandas, NumPy",
    },
    {
      title: "Developer Tools",
      icons: [<FaGitAlt />, <FaGithub />, <FaDocker />, <SiJupyter />],
      text: "Git, GitHub, Docker, Linux, VS Code, Jupyter Notebook, AWS",
    },
    {
      title: "Core CS",
      icons: [<MdComputer />, <MdCode />, <SiScikitlearn />],
      text: "DSA, OOP, DBMS, Operating Systems, Computer Networks",
    },
  ];

  const projects = [
  {
    title: "Game Development Hub",
    desc: "Built an interactive web-based gaming platform with multiple mini-games, real-time controls, smooth UI, and scalable structure.",
    tech: ["React.js", "JavaScript", "CSS"],
    live: "https://pixel-realm-x.vercel.app/",
    github: "https://github.com/VaishnaviKumar0704/Arcade",
  },
  {
    title: "LLM-based Support Chatbot",
    desc: "Developed an AI chatbot for FAQs, user queries, context-aware responses, and support workflow automation.",
    tech: ["Python", "OpenAI API", "LangChain"],
    live: "https://lunaflowbot.streamlit.app/",
    github: "https://github.com/VaishnaviKumar0704/ai-chatbot",
  },
  {
    title: "Intelligent Document QA System",
    desc: "Built a RAG-based document question-answering system using vector embeddings and similarity search.",
    tech: ["Python", "FAISS", "OpenAI"],
    github: "https://vaishnavi-kumar.vercel.app/",
  },
  {
    title: "Resume Evaluation Tool",
    desc: "Developed a GenAI tool to analyze resumes, match job descriptions, and suggest skill improvements.",
    tech: ["Python", "NLP", "OpenAI API"],
    github: "https://vaishnavi-kumar.vercel.app/",
  },
];

  return (
    <div className="app">
      <div
        className="cursor-glow"
        style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
      />

      <nav className="navbar">
        <div className="logo">VK</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="socials">
          <a
            href="https://www.linkedin.com/in/vaishnavi-kumar-19785530b/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/VaishnaviKumar0704"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.instagram.com/shut_up_vaishh/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="hero-text">
          <p className="small-text">Software Development & AI/ML Enthusiast</p>
          <h1>Vaishnavi Kumar</h1>

          <p className="bio">
            I’m a B.Tech CSE student at KIIT University with a strong focus on
            software development and AI/ML. I enjoy building practical,
            scalable applications and working on real-world problems using data
            and machine learning.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View Projects
            </a>
            <a
              href="/VAISHNAVI_UTTAM_KUMAR.pdf"
              download
              className="secondary-btn"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={myPhoto} alt="Vaishnavi Kumar" />
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icons">
                {skill.icons.map((icon, i) => (
                  <span key={i}>{icon}</span>
                ))}
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <h2 className="section-title">Projects</h2>

        <div className="projects-list">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-number">0{index + 1}</div>

              <div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>

                <div className="tech-stack">
                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn"
                    >
                      Live Project →
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn github-btn"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <h2 className="section-title">Get In Touch</h2>

        <p className="contact-text">
          I’m currently open to internship opportunities in software engineering
          and AI/ML. If you’re building something interesting or think I could
          be a good fit for your team, I’d love to connect.
        </p>

        <div className="contact-icons">
          <a
            href="https://www.linkedin.com/in/vaishnavi-kumar-19785530b/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/VaishnaviKumar0704"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.instagram.com/shut_up_vaishh/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </div>

        <p className="footer">© 2026 Vaishnavi Kumar</p>
      </section>
    </div>
  );
}

export default App;