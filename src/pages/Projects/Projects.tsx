import React, { useState } from 'react';
import { projectsData, ProjectStatus, SupportedLang } from './projectsData';
import styles from './Projects.module.css';

interface ProjectsProps {
  lang?: SupportedLang;
}

const UI_TEXT: Record<
  SupportedLang,
  {
    heading: string;
    subheading: string;
    statusLabels: Record<ProjectStatus, string>;
    githubBtn: string;
    liveBtn: string;
    telegramBtn: string;
  }
> = {
  de: {
    heading: 'Projekte',
    subheading: 'Ausgewählte eigene Anwendungen — von Server-Automatisierung bis Full-Stack-Entwicklung.',
    statusLabels: {
      live: 'Live',
      'in-progress': 'In Entwicklung',
      planned: 'Geplant',
    },
    githubBtn: 'GitHub',
    liveBtn: 'Zur Startseite',
    telegramBtn: 'Telegram Bot',
  },
  en: {
    heading: 'Projects',
    subheading: 'Selected personal builds — from Linux server automation to full-stack applications.',
    statusLabels: {
      live: 'Live',
      'in-progress': 'In Progress',
      planned: 'Planned',
    },
    githubBtn: 'GitHub',
    liveBtn: 'Main Page',
    telegramBtn: 'Telegram Bot',
  },
};

export const Projects: React.FC<ProjectsProps> = ({ lang = 'de' }) => {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const t = UI_TEXT[lang];

  const filteredProjects = selectedTech
    ? projectsData.filter((project) => project.techStack.includes(selectedTech))
    : projectsData;

  return (
    <section className={styles.projectsSection}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t.heading}</h1>
        <p className={styles.subtitle}>{t.subheading}</p>

        {selectedTech && (
          <div className={styles.activeFilter}>
            <span>
              Filter: <strong>{selectedTech}</strong>
            </span>
            <button
              type="button"
              className={styles.clearFilterBtn}
              onClick={() => setSelectedTech(null)}
            >
              ×
            </button>
          </div>
        )}
      </header>

      <div className={styles.grid}>
        {filteredProjects.map((project) => {
          const localized = project.content[lang];
          const onlyGithub =
            Boolean(project.links.github) &&
            !project.links.telegram &&
            !project.links.live;

          return (
            <article key={project.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={`${styles.statusBadge} ${styles[project.status]}`}>
                  {t.statusLabels[project.status]}
                </span>
              </div>

              <h2 className={styles.cardTitle}>{localized.title}</h2>
              <p className={styles.cardSubtitle}>{localized.subtitle}</p>
              <p className={styles.cardDescription}>{localized.description}</p>

              <ul className={styles.highlights}>
                {localized.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className={styles.techList}>
                {project.techStack.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    className={`${styles.techTag} ${
                      selectedTech === tech ? styles.techTagActive : ''
                    }`}
                    onClick={() =>
                      setSelectedTech((prev) => (prev === tech ? null : tech))
                    }
                  >
                    {tech}
                  </button>
                ))}
              </div>

              <div className={styles.actions}>
                {project.links.telegram && (
                  <a
                    href={project.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryLink}
                  >
                    {t.telegramBtn} ↗
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryLink}
                  >
                    {t.liveBtn} ↗
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={onlyGithub ? styles.primaryLink : styles.secondaryLink}
                  >
                    {t.githubBtn} ↗
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};