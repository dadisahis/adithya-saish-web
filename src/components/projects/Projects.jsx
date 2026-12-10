import React from "react";
import "./projects.scss";
import projectsData from "../../data/projects.json";
import { motion } from "framer-motion";
import CodeIcon from "@mui/icons-material/Code";
import NorthEastIcon from "@mui/icons-material/NorthEast";

function Projects() {
  return (
    <div className="projects-page-container">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Projects</h1>
        <p>A collection of my recent work</p>
      </motion.div>

      <div className="projects-bento-grid">
        {projectsData.map((project, index) => {
          const numberLabel = String(index + 1).padStart(2, "0");
          return (
            <motion.article
              className="project-bento-card"
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="project-preview">
                <img
                  src={project.img_url}
                  alt={`${project.name} preview`}
                  loading="lazy"
                />
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="eyebrow">
                    {numberLabel} · {project.category}
                  </span>
                  <span className="project-type">{project.type}</span>
                </div>

                <h2 className="project-title">{project.name}</h2>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="github-link"
                  >
                    <CodeIcon className="action-icon" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="live-demo-btn"
                  >
                    <span>Live Demo</span>
                    <NorthEastIcon className="action-icon" />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default Projects;
