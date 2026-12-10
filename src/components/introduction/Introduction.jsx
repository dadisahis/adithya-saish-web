import React, { useState } from "react";
import "./introduction.scss";
import { motion } from "framer-motion";
import siteConfig from "../../config/siteConfig";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { useNavigate } from "react-router-dom";
import experienceData from "../../data/experience.json";
import heroPortrait from "../../assets/hero-portrait.jpg";
import resumeFile from "../../data/Adithya_Saish_CV_2026.pdf";

function Introduction() {
  const navigate = useNavigate();
  const currentRole = experienceData[0];
  const [copied, setCopied] = useState(false);
  const email = "adithya.work99@gmail.com";

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Skills for Arsenal section - text-based like the design
  const arsenalSkills = {
    left: ["React / Next.js", "TypeScript", "FastAPI"],
    right: ["PostgreSQL", "AWS / Cloud", "Python"]
  };

  return (
    <div className="editorial-intro">
      <div className="editorial-grid">

        {/* Hero Card - Left side, spans 2 rows */}
        <motion.div
          className="card hero-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-content">
            <div className="hero-text">
              <span className="label">INTRODUCTION</span>
              <div className="hero-heading-group">
                <div className="availability-badge">
                  <span className="status-dot" aria-hidden="true" />
                  <span>Available for new roles</span>
                </div>
                <h1 className="hero-title">
                  <span className="line1">Hello, I'm</span>
                  <span className="line2">Adithya Saish</span>
                </h1>
                <p className="hero-description">
                  Generalist | Software Developer | Full Stack | Backend | Distrubuted Systems | Emotionally Drained Chelsea Fan
                </p>
                <a
                  className="resume-download"
                  href={resumeFile}
                  download="Adithya_Saish_CV_2026.pdf"
                >
                  <FileDownloadOutlinedIcon fontSize="small" />
                  <span>Resume / CV</span>
                </a>
              </div>
              
              <span className="location">BASED IN INDIA / GURGAON</span>
            </div>
            <div className="hero-photo">
              <img src={heroPortrait} alt="Adithya Saish" className="profile-img" />
            </div>
          </div>
        </motion.div>

        {/* Selected Works Card - Top right */}
        <motion.div
          className="card works-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onClick={() => navigate('/work')}
        >
          <span className="label">CURRENT ROLE</span>
          <span>
          <h2 className="role-title">{currentRole.profile_name}</h2>
          <p className="role-company">at {currentRole.company_name}</p>
          </span>
          <p className="role-date">{currentRole.timeline}</p>
        </motion.div>

        {/* Current Role Card - Middle right */}
        <motion.div
          className="card status-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onClick={() => navigate('/projects')}
        >
          <h2 className="works-title">Projects</h2>
          <p className="works-subtitle">View all projects</p>
          <div className="tags">
            <span className="tag">DESIGN</span>
            <span className="tag">DEV</span>
          </div>
        </motion.div>

        {/* Arsenal Card - Bottom left */}
        <motion.div
          className="card arsenal-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onClick={() => navigate('/skills')}
        >
          <span className="label">Tech Stack</span>
          <div className="skills-columns">
            <div className="skills-col">
              {arsenalSkills.left.map((skill, i) => (
                <span key={i} className="skill-item">{skill}</span>
              ))}
            </div>
            <div className="skills-col">
              {arsenalSkills.right.map((skill, i) => (
                <span key={i} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
          <span className="footer-label">And more...</span>
        </motion.div>

        {/* Connect / Digital Footprint Card - Bottom middle */}
        <motion.div
          className="card social-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="label">CONNECT</span>

          <div className="links-list">
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="link-item">
              <span className="link-text">LinkedIn</span>
              <span className="arrow">↗</span>
            </a>
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="link-item">
              <span className="link-text">GitHub</span>
              <span className="arrow">↗</span>
            </a>
            <a href={siteConfig.links.leetcode} target="_blank" rel="noreferrer" className="link-item">
              <span className="link-text">LeetCode</span>
              <span className="arrow">↗</span>
            </a>
          </div>

          <div className="inquiries-section">
            <div className="divider"></div>
            <span className="label sub-label">INQUIRIES</span>
            <div className="email-wrapper">
              <a href={`mailto:${email}`} className="email-link">
                {email}
              </a>
              <button className="copy-btn" onClick={handleCopyEmail} title="Copy email">
                <ContentCopyIcon fontSize="small" />
                {copied && <span className="copied-tooltip">Copied!</span>}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Education Card - Bottom right */}
        <motion.div
          className="card accent-card education-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="education-details">
            <span className="label">EDUCATION</span>
            <h2 className="education-title">B.Tech. Computer &amp; Communication</h2>
            <p className="education-school">Manipal University</p>
          </div>
          <p className="education-date">
            <span>2017 - 2021</span>
            <span>CGPA: 8.02</span>
          </p>
        </motion.div>

      </div>
    </div>
  );
}

export default Introduction;
