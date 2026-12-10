import React, { useState } from "react";
import "./work.scss";
import experienceData from "../../data/experience.json";
import { motion } from "framer-motion";
import BusinessIcon from "@mui/icons-material/Business";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import TimerOutlinedIcon from "@mui/icons-material/TimerOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import CloudSyncOutlinedIcon from "@mui/icons-material/CloudSyncOutlined";
import CenterFocusStrongOutlinedIcon from "@mui/icons-material/CenterFocusStrongOutlined";
import MilitaryTechOutlinedIcon from "@mui/icons-material/MilitaryTechOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import SyncOutlinedIcon from "@mui/icons-material/SyncOutlined";
import ImageSearchOutlinedIcon from "@mui/icons-material/ImageSearchOutlined";
import RecommendOutlinedIcon from "@mui/icons-material/RecommendOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

const ICON_MAP = {
  analytics: AnalyticsOutlinedIcon,
  bolt: BoltOutlinedIcon,
  hub: HubOutlinedIcon,
  admin_panel_settings: AdminPanelSettingsOutlinedIcon,
  auto_awesome: AutoAwesomeOutlinedIcon,
  workspace_premium: WorkspacePremiumOutlinedIcon,
  trending_up: TrendingUpOutlinedIcon,
  timer: TimerOutlinedIcon,
  devices: DevicesOutlinedIcon,
  cloud_sync: CloudSyncOutlinedIcon,
  center_focus_strong: CenterFocusStrongOutlinedIcon,
  military_tech: MilitaryTechOutlinedIcon,
  search: SearchOutlinedIcon,
  desktop_windows: DesktopWindowsOutlinedIcon,
  sync: SyncOutlinedIcon,
  image_search: ImageSearchOutlinedIcon,
  recommend: RecommendOutlinedIcon,
};

const renderIcon = (iconName, className = "point-icon") => {
  const IconComponent = (iconName && ICON_MAP[iconName]) || KeyboardArrowRightIcon;
  return <IconComponent className={className} />;
};

const CompanyLogo = ({ logo, companyName }) => {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = logo
    ? logo.startsWith("http")
      ? logo
      : `${process.env.PUBLIC_URL || ""}${logo}`
    : null;

  return (
    <div className="company-logo">
      {resolvedSrc && !hasError ? (
        <img
          src={resolvedSrc}
          alt={`${companyName} logo`}
          className="company-logo-img"
          onError={() => setHasError(true)}
        />
      ) : (
        <BusinessIcon className="company-logo-fallback" />
      )}
    </div>
  );
};

function Work() {
  return (
    <div className="work-page-container">
      <motion.div
        className="work-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Work Experience</h1>
        <p>5 years across travel, IT automation &amp; e-commerce</p>
      </motion.div>

      <div className="work-ledger">
        {experienceData.map((job, index) => (
          <motion.article
            key={job.id || index}
            className="work-role-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            {/* Left Identity & Stack Column */}
            <div className="role-identity-col">
              <div className="identity-top">
                <div className="identity-header-row">
                  <CompanyLogo logo={job.logo} companyName={job.company_name} />
                  {job.isCurrent ? (
                    <span className="status-pill current">Current</span>
                  ) : (
                    job.duration && <span className="duration-text">{job.duration}</span>
                  )}
                </div>

                <div className="role-heading">
                  <h2>{job.profile_name}</h2>
                  <p className="company-name">{job.company_name}</p>
                  <p className="role-meta">
                    {job.timeline} · {job.location}
                  </p>
                </div>

                {job.badge && (
                  <div className="role-badge">
                    {renderIcon(job.badge.icon, "badge-icon")}
                    <span>{job.badge.text}</span>
                  </div>
                )}
              </div>

              <div className="identity-stack">
                <span className="stack-label">Tech Stack</span>
                <div className="stack-pills">
                  {job.stack.map((tech) => (
                    <span key={tech} className="stack-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Impact & Highlights Column */}
            <div className="role-impact-col">
              {job.metrics && job.metrics.length > 0 && (
                <div
                  className={`metrics-strip ${
                    job.metrics.length === 4 ? "cols-4" : "cols-3"
                  }`}
                >
                  {job.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="metric-item">
                      <p className="metric-value">{metric.value}</p>
                      <p className="metric-label">{metric.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <ul className="impact-list">
                {job.experience.map((item, idx) => {
                  const isObject = typeof item === "object" && item !== null;
                  const iconName = isObject ? item.icon : null;
                  const text = isObject ? item.text : item;
                  return (
                    <li key={idx} className="impact-item">
                      {renderIcon(iconName, "impact-icon")}
                      <span>{text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Education & Certifications Footer Strip */}
      <motion.section
        className="work-credentials-strip"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
      >
        <div className="credential-card">
          <SchoolOutlinedIcon className="credential-icon" />
          <div>
            <p className="credential-title">
              Manipal University · B.Tech Computer &amp; Communication
            </p>
            <p className="credential-sub">2017 – 2021 · CGPA: 8.02</p>
          </div>
        </div>
        <div className="credential-card">
          <VerifiedOutlinedIcon className="credential-icon" />
          <div>
            <p className="credential-title">
              Microsoft Azure Fundamentals (AZ-900)
            </p>
            <p className="credential-sub">Certified · Score 880 / 1000</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default Work;
