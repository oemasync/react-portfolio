import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Project } from "../types";
import { useData } from "../contexts/DataContext";
import AnimatedSection from "../components/AnimatedSection";
import AnimatedButton from "../components/AnimatedButton";
import SeoHead from "../components/SEO";
import { motion } from "framer-motion";
import {
  staggerContainerVariants,
  staggerItemVariants,
  withReducedMotion,
} from "../utils/animations";
import {
  trackProjectView,
  trackProjectClick,
  isDevelopmentMode,
} from "../utils/analytics";

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const { profile } = useData();
  const [showAll, setShowAll] = useState(false);

  const projects: Project[] = profile.sections.projects.items.map((item) => ({
    id: item.id,
    title: item.name,
    description: item.description,
    technologies: item.technologies,
    githubUrl: item.githubUrl,
    liveUrl: item.liveUrl,
    image: item.image,
  }));

  const visibleProjects = showAll ? projects : projects.slice(0, 3);
  const hasMoreProjects = projects.length > 3;

  // Track project views when they become visible
  useEffect(() => {
    if (!isDevelopmentMode()) {
      visibleProjects.forEach((project) => {
        trackProjectView(project.id, project.title);
      });
    }
  }, [visibleProjects]);

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  const handleProjectLinkClick = (
    projectId: string,
    projectTitle: string,
    actionType: "github" | "live",
  ) => {
    if (!isDevelopmentMode()) {
      trackProjectClick(projectId, projectTitle, actionType);
    }
  };

  return (
    <>
      <SeoHead
        title={`Projects - ${profile.basics.name} Portfolio`}
        description={`Explore ${profile.basics.name}'s portfolio projects including React applications, full-stack development, and TypeScript projects.`}
        keywords={[
          "projects",
          "portfolio",
          "react projects",
          "typescript",
          "full stack",
          "web development",
        ]}
        type="website"
      />
      <AnimatedSection id="projects" className="projects section">
        <div className="container">
          <h2 className="section-title">{t("projects.title")}</h2>
          <motion.div
            className="projects-grid"
            variants={withReducedMotion(staggerContainerVariants)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                className="project-card card"
                variants={withReducedMotion(staggerItemVariants)}
              >
                <div className="project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image-content"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        const imgElement = e.currentTarget as HTMLImageElement;
                        imgElement.style.display = "none";

                        const placeholder =
                          imgElement.nextElementSibling as HTMLElement;
                        if (placeholder) {
                          placeholder.style.display = "flex";
                        }
                      }}
                    />
                  ) : null}
                  <div
                    className="image-placeholder"
                    style={{ display: project.image ? "none" : "flex" }}
                  >
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        onClick={() =>
                          handleProjectLinkClick(
                            project.id,
                            project.title,
                            "github",
                          )
                        }
                      >
                        {t("projects.viewCode")}
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                        onClick={() =>
                          handleProjectLinkClick(
                            project.id,
                            project.title,
                            "live",
                          )
                        }
                      >
                        {t("projects.viewProject")}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          {hasMoreProjects && (
            <div className="projects-toggle">
              <AnimatedButton
                className="projects-toggle-btn"
                onClick={toggleShowAll}
              >
                {showAll
                  ? t("projects.showLess")
                  : t("projects.showAll", { count: projects.length })}
              </AnimatedButton>
            </div>
          )}
        </div>
      </AnimatedSection>
    </>
  );
};

export default Projects;
