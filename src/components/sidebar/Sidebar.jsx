import React, { useEffect, useRef } from "react";
import "./sidebar.scss";
import { Link, useLocation } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import siteConfig from "../../config/siteConfig";
import resumeFile from "../../data/Adithya_Saish_CV_2026.pdf";

const routes = [
  { path: "/", label: "Home" },
  { path: "/work", label: "Work" },
  { path: "/projects", label: "Projects" },
  { path: "/skills", label: "Skills" },
];

function Sidebar({ open, setOpen }) {
  const sidebarRef = useRef(null);
  const location = useLocation();

  // Close sidebar on route change
  useEffect(() => {
    setOpen(false);
  }, [location, setOpen]);

  // Handle click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, setOpen]);

  return (
    <div className={`sidebar ${open ? "open" : ""}`} ref={sidebarRef}>
      {open && (
        <nav id="mobile-route-menu" className="sidebar_container" aria-label="Route navigation">
          <div className="sidebar_top">
            {routes.map((route, index) => {
              const isActive = location.pathname === route.path;

              return (
                <Link
                  key={route.path}
                  to={route.path}
                  className={`sidebar_item ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="sidebar_number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="sidebar_label">{route.label}</span>
                  <span className="sidebar_detail">
                    {isActive && <ArrowForwardIcon aria-hidden="true" />}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="sidebar_footer">
            <div className="sidebar_socials">
              <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <a
              className="sidebar_cv"
              href={resumeFile}
              download="Adithya_Saish_CV_2026.pdf"
              aria-label="Download CV"
            >
              <FileDownloadOutlinedIcon fontSize="small" aria-hidden="true" />
              <span>CV</span>
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}

export default Sidebar;
