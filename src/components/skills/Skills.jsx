import React from "react";
import "./skills.scss";
import { motion } from "framer-motion";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";

const SKILL_SECTIONS = [
  {
    id: "backend",
    eyebrow: "01 · PRIMARY FOCUS",
    title: "Backend",
    description:
      "Architecting high-throughput APIs, distributed microservices, event-driven pipelines, and fine-grained RBAC authentication systems.",
    tagsLabel: "CORE CAPABILITIES",
    tags: [
      "FastAPI",
      "REST APIs",
      "Microservices",
      "Event-driven",
      "RBAC / Auth",
      "AWS Lambda",
      "Azure Functions",
    ],
    variant: "featured",
    Icon: DnsOutlinedIcon,
  },
  {
    id: "cloud",
    eyebrow: "02 · INFRASTRUCTURE",
    title: "Cloud & DevOps",
    description:
      "Multi-cloud serverless workloads, containerization, and automated CI/CD delivery pipelines.",
    tags: [
      "AWS (Lambda, S3, MSK, EventBridge)",
      "Azure",
      "GCP (AutoML, Vision)",
      "Docker",
      "Git",
      "CI/CD",
    ],
    variant: "muted",
    Icon: CloudOutlinedIcon,
  },
  {
    id: "data",
    eyebrow: "03 · PIPELINES",
    title: "Data & Messaging",
    description:
      "Relational warehousing, sub-second search indexing, and async event streaming.",
    tags: ["PostgreSQL", "AWS Redshift", "Elasticsearch", "Kafka / AWS MSK"],
    variant: "surface",
    Icon: StorageOutlinedIcon,
  },
  {
    id: "languages",
    eyebrow: "04 · CORE",
    title: "Languages",
    description: "Services, web apps, and analytical queries.",
    tags: ["Python", "JavaScript", "TypeScript", "SQL"],
    variant: "surface",
    Icon: CodeOutlinedIcon,
  },
  {
    id: "frontend",
    eyebrow: "05 · INTERFACE",
    title: "Frontend",
    description:
      "Interactive BI dashboards, custom reporting builders, and responsive web applications.",
    tags: ["Next.js", "React.js", "Redux", "Tailwind", "SASS"],
    variant: "surface",
    Icon: DevicesOutlinedIcon,
  },
  {
    id: "ai",
    eyebrow: "06 · AI & WORKFLOW",
    title: "AI Tooling",
    description:
      "LLM report summarization, natural-language data querying, and AI-assisted engineering.",
    tags: ["Claude Code", "GitHub Copilot", "AWS Bedrock"],
    variant: "muted",
    Icon: PsychologyOutlinedIcon,
  },
];

function Skills() {
  return (
    <div className="skills-page-container">
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>My Skills</h1>
        <p>Technical stack &amp; engineering capabilities</p>
      </motion.div>

      <div className="skills-bento-grid">
        {SKILL_SECTIONS.map((section, index) => {
          const IconComponent = section.Icon;
          return (
            <motion.section
              key={section.id}
              className={`skill-bento-card skill-${section.id} variant-${section.variant}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="card-top">
                <div className="card-meta">
                  <span className="eyebrow">{section.eyebrow}</span>
                  <IconComponent className="section-icon" />
                </div>
                <h2 className="section-title">{section.title}</h2>
                <p className="section-description">{section.description}</p>
              </div>

              <div className="card-bottom">
                <div className="divider" />
                {section.tagsLabel && (
                  <span className="tags-label">{section.tagsLabel}</span>
                )}
                <div className="tags-list">
                  {section.tags.map((tag) => (
                    <span key={tag} className="skill-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}

export default Skills;
