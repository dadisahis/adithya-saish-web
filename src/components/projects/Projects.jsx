import React from "react";
import "./projects.scss";
import projectsData from "../../data/projects.json";
import { motion } from "framer-motion";
import CodeIcon from "@mui/icons-material/Code";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import comicArtImage from "../../assets/comic-art.png";
import projectPlaceholder from "../../assets/project-placeholder.jpeg";
import portfolioPreview from "../../assets/personal-portfolio-preview.png";

const getProjectTimestamp = (date) => {
  const timestamp = Date.parse(date);
  return Number.isNaN(timestamp) ? 0 : timestamp;
};

function Projects() {
  const sortedProjects = [...projectsData].sort(
    (first, second) =>
      getProjectTimestamp(second.date) - getProjectTimestamp(first.date)
  );

  return (
    <div className="projects-page-container">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Projects</h1>
        <p>A collection of projects, with dates for context</p>
      </motion.div>

      <div className="projects-bento-grid">
        {sortedProjects.map((project, index) => {
          const numberLabel = String(index + 1).padStart(2, "0");
          const imageUrl =
            project.name === "Comic Art"
              ? comicArtImage
              : project.name === "Personal Portfolio Website"
                ? portfolioPreview
                : project.img_url;
          const previewImageUrl = imageUrl || projectPlaceholder;
          const statusLabel =
            project.is_developed === true
              ? "COMPLETED"
              : project.is_developed === false
                ? "IN DEVELOPMENT"
                : "IN DEVELOPMENT";

          return (
            <motion.article
              className="project-bento-card"
              key={`${project.id}-${project.name}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div
                className="project-preview has-preview"
                style={{
                  "--project-image": `url("${previewImageUrl}")`,
                }}
              >
                <div className="project-preview-placeholder" aria-hidden="true">
                  <CodeIcon />
                  <span>{project.name}</span>
                  <small>Preview unavailable</small>
                </div>
                <img
                  src={previewImageUrl}
                  alt={imageUrl ? `${project.name} preview` : ""}
                  loading="lazy"
                  onError={(event) => {
                    if (
                      imageUrl &&
                      !event.currentTarget.dataset.fallbackApplied
                    ) {
                      event.currentTarget.dataset.fallbackApplied = "true";
                      event.currentTarget.src = projectPlaceholder;
                      event.currentTarget.alt = "";
                      event.currentTarget.parentElement.style.setProperty(
                        "--project-image",
                        `url("${projectPlaceholder}")`
                      );
                      return;
                    }

                    event.currentTarget.style.display = "none";
                    event.currentTarget.parentElement.classList.remove("has-preview");
                  }}
                />
                {project.is_developed !== true && (
                  <span className="project-status-chip">
                    <BuildOutlinedIcon className="project-status-icon" />
                    {statusLabel}
                  </span>
                )}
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

                <div className="project-stack-date">
                  <div className="project-tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.date && (
                    <time className="project-date">{project.date}</time>
                  )}
                </div>

                {(project.github_url?.trim() || project.live_url?.trim()) && (
                  <div className="project-actions">
                    {project.github_url?.trim() && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className="github-link"
                      >
                        <CodeIcon className="action-icon" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.live_url?.trim() && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="live-demo-btn"
                      >
                        <span>Live Demo</span>
                        <NorthEastIcon className="action-icon" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default Projects;
