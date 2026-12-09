export type SupportedLang = 'de' | 'en';

export type ProjectStatus = 'live' | 'in-progress' | 'planned';

export interface ProjectText {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  status: ProjectStatus;
  featured: boolean;
  techStack: string[];
  links: {
    github?: string;
    live?: string;
    telegram?: string;
  };
  content: Record<SupportedLang, ProjectText>;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'tardis-rp-bot',
    slug: 'tardis-telegram-bot',
    status: 'live',
    featured: true,
    techStack: ['Java', 'Telegram Bot API', 'Linux', 'Raspberry Pi 5', 'systemd'],
    links: {
      telegram: 'https://t.me/tardisRPbot',
      github: 'https://github.com/AlexHanchak/tardis_rp',
    },
    content: {
      de: {
        title: 'TARDIS RP Bot (@tardisRPbot)',
        subtitle: '24/7 Java-Telegram-Bot auf einem eigenen Raspberry Pi Heimserver',
        description:
          'Ein in Java entwickelter Telegram-Bot, der rund um die Uhr auf meinem Raspberry Pi 5 (Linux) läuft. Entwickelt für Automatisierung, Server-Monitoring und schnelle Interaktionen direkt über Telegram.',
        highlights: [
          'Dauerbetrieb (24/7) auf Linux-Basis mit automatischem Neustart über systemd',
          'Saubere Befehlsstruktur und Ereignisverarbeitung über die Telegram Bot API',
          'Praxiserfahrung in Deployment, Netzwerk-Konfiguration und Ressourcenoptimierung',
        ],
      },
      en: {
        title: 'TARDIS RP Bot (@tardisRPbot)',
        subtitle: '24/7 Java Telegram Bot hosted on a personal Raspberry Pi home server',
        description:
          'A Java-based Telegram bot running continuously on my Raspberry Pi 5 (Linux). Built for task automation, server monitoring, and fast command execution directly via Telegram.',
        highlights: [
          '24/7 uptime on Linux managed via systemd service configuration',
          'Modular command routing and update handling using the Telegram Bot API',
          'Hands-on experience with server deployment, networking, and resource management',
        ],
      },
    },
  },
  {
    id: 'gym-biomechanics-platform',
    slug: 'gym-biomechanics-tracker',
    status: 'in-progress',
    featured: true,
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'REST API', 'React', 'TypeScript'],
    links: {
      github: 'https://github.com/AlexHanchak/Gym-Biomechanics-Tracker',
    },
    content: {
      de: {
        title: 'Gym & Biomechanics Tracker',
        subtitle: 'Backend-Architektur & geplantes Frontend für Krafttraining-Analyse',
        description:
          'Eine Full-Stack-Anwendung zur strukturierten Erfassung von Trainingsdaten, Progression und Übungsausführung. Das Backend basiert auf Spring Boot und PostgreSQL in Docker; ein modernes React/TypeScript-Frontend befindet sich in Planung.',
        highlights: [
          'RESTful API mit Java, Spring Boot und relationaler Datenhaltung in PostgreSQL',
          'Containerisierte Entwicklungsumgebung mit Docker und Docker Compose',
          'Skalierbare Architektur für zukünftige Frontend-Integration (React + TypeScript)',
        ],
      },
      en: {
        title: 'Gym & Biomechanics Tracker',
        subtitle: 'Backend architecture & upcoming frontend for strength training analytics',
        description:
          'A full-stack platform for tracking workout progression, volume, and exercise execution. Powered by a Spring Boot and PostgreSQL backend in Docker, with a dedicated React/TypeScript frontend in the pipeline.',
        highlights: [
          'RESTful API built with Java, Spring Boot, and PostgreSQL',
          'Containerized setup using Docker and Docker Compose',
          'Clean API contract prepared for upcoming React + TypeScript frontend integration',
        ],
      },
    },
  },
  {
    id: 'hanchak-tech-portfolio',
    slug: 'hanchak-tech-portfolio',
    status: 'live',
    featured: false,
    techStack: ['React', 'TypeScript', 'CSS Modules', 'Netlify'],
    links: {
      live: 'https://hanchak-tech.netlify.app/',
      github: 'https://github.com/AlexHanchak/Hanchak-Tech',
    },
    content: {
      de: {
        title: 'Hanchak.tech — Portfolio & Tech-Blog',
        subtitle: 'Zweisprachige Webanwendung für Lebenslauf, Projekte und Lernartikel',
        description:
          'Meine persönliche Plattform auf Basis von React und TypeScript. Konzipiert mit modularer Datenstruktur, sodass Blogbeiträge und Projekte später nahtlos über ein eigenes Backend geladen werden können.',
        highlights: [
          'Typsichere Architektur mit React, TypeScript und CSS Modules',
          'Zweisprachige Oberfläche (Deutsch / Englisch) ohne externe Heavy-Libraries',
          'Vorbereitet für die spätere Anbindung an ein Spring-Boot-Backend',
        ],
      },
      en: {
        title: 'Hanchak.tech — Portfolio & Tech Blog',
        subtitle: 'Bilingual web application for CV, pet projects, and technical articles',
        description:
          'My personal web platform built with React and TypeScript. Designed with a clean data layer so blog posts and projects can seamlessly transition to a custom backend API.',
        highlights: [
          'Type-safe architecture with React, TypeScript, and CSS Modules',
          'Bilingual interface (German / English) built cleanly without bloated dependencies',
          'Structured for future integration with a custom Spring Boot REST API',
        ],
      },
    },
  },
];