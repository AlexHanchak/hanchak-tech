export interface BlogPostLocalized {
  title: string;
  excerpt: string;
  body: string[];
  readTime: string;
}

export interface BlogPost {
  slug: string;
  date: string;
  tags: string[];
  githubUrl?: string;
  de: BlogPostLocalized;
  en: BlogPostLocalized;
}

export const BLOG_FILTER_TAGS: string[] = [
  "Java",
  "Python",
  "C",
  "React & TypeScript",
  "Backend & SQL",
  "Linux & Shell",
  "Cloud & DevOps",
  "42 Heilbronn",
  "Security & Networks",
  "Ausbildung",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "current-project-self-taught-to-structured-training",
    date: "12/2026",
    tags: ["React & TypeScript", "Java", "Ausbildung", "Backend & SQL"],
    githubUrl: "https://github.com/AlexHanchak/hanchak-tech",
    de: {
      title: "Aktuelles Projekt und warum ich strukturierte Praxis im Team suche",
      excerpt:
        "Über meine zweisprachige Portfolio- und Bewerbungswebseite, Selbststudium mit YouTube und Dokumentation — und den Wunsch nach fundierter Ausbildung und Praxis von erfahrenen Entwicklern.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Mit dieser zweisprachigen Portfolio- und Bewerbungswebseite (React, TypeScript, React Router, CSS Modules, Web3Forms und Deployment auf Netlify) bündle ich meine bisherigen Projekte, Notizen und meinen Weg in die Softwareentwicklung an einem Ort.",
        "Vieles habe ich mir bisher im Selbststudium erarbeitet — über YouTube-Videos, offizielle Dokumentation und mein eigenes Verständnis davon, wie Systeme sauber aufgebaut sein sollten.",
        "Genau deshalb möchte ich den nächsten Schritt gehen: mir fehlt der tiefere Blick hinter die Kulissen — von sauberer Softwarearchitektur über abgestimmte Teamstandards bis hin zu Praxiserfahrungen von Entwicklerinnen und Entwicklern, die täglich im Beruf stehen. Eine Ausbildung hilft mir dabei, mein Wissen zu festigen und im Team weiterzuwachsen.",
      ],
    },
    en: {
      title: "Current Project and Why I Want Structured Mentorship and Training",
      excerpt:
        "Notes on building this bilingual portfolio and application site, self-learning via YouTube and docs, and wanting structured training and practical habits from experienced developers.",
      readTime: "4 min read",
      body: [
        "With this bilingual portfolio and application website (React, TypeScript, React Router, CSS Modules, Web3Forms, and Netlify deployment), I am bringing together my projects, notes, and background in one clear place.",
        "So far, much of my path has been self-directed — learning through YouTube, documentation, and my own sense of how software should be structured.",
        "That is why I am looking for the next step: deeper engineering fundamentals, team workflows, and practical guidance from experienced developers working in real production environments. An Ausbildung gives me the right structure to consolidate my skills and grow within a team.",
      ],
    },
  },
  {
    slug: "42-heilbronn-piscine-c-teamwork",
    date: "07/2026",
    tags: ["42 Heilbronn", "C", "Teamwork", "Piscine"],
    de: {
      title: "42 Heilbronn Piscine: C, Shell und gemeinsames Tüfteln",
      excerpt:
        "Wie vier intensive Wochen in Heilbronn abliefen, warum mir Teamarbeit und Code-Reviews besonders Spaß gemacht haben und was ich aus den C-Aufgaben mitgenommen habe.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Der Piscine bei 42 Heilbronn war intensiv, schnell und sehr praxisnah. Statt fertiger Vorlesungen stand sofort das eigene Ausprobieren im Vordergrund: Shell-Befehle, Zeiger, Speicherverwaltung und kleine Programme in C.",
        "Besonders gut gefallen hat mir der Austausch mit anderen Teilnehmenden — gemeinsame Fehlersuche, Peer-to-Peer-Reviews und das Gefühl, wenn nach einem kniffligen Bug plötzlich alles sauber kompiliert.",
        "Genau diese Mischung aus Eigenständigkeit, klaren Regeln und Zusammenarbeit im Team passt für mich sehr gut zum Alltag in einer Ausbildung als Fachinformatiker für Anwendungsentwicklung.",
      ],
    },
    en: {
      title: "42 Heilbronn Piscine: C, Shell, and Solving Problems Together",
      excerpt:
        "Notes from four intensive weeks in Heilbronn: working with C and the shell, peer-to-peer reviews, and why collaborative debugging stood out.",
      readTime: "4 min read",
      body: [
        "The Piscine at 42 Heilbronn was fast-paced and hands-on from day one. Instead of passive lectures, everything revolved around writing code, working in the shell, and understanding C fundamentals like pointers and memory.",
        "What I enjoyed most was collaborating with peers — talking through tricky bugs, doing code reviews, and seeing a stubborn program finally build cleanly.",
        "That balance of self-direction and teamwork is a big part of what I look for in an Ausbildung as a Fachinformatiker für Anwendungsentwicklung.",
      ],
    },
  },
  {
    slug: "java-spring-backend-journey",
    date: "02/2026",
    tags: ["Java", "Spring Boot", "Backend & SQL", "SQL"],
    de: {
      title: "Warum mir Java und Backend-Entwicklung besonders liegen",
      excerpt:
        "Rückblick auf das Lernen mit Java und Spring: wie strukturierte Architektur, REST-APIs und Datenbanken für mich zusammengewachsen sind.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Bei Java hat mir von Anfang an die klare Struktur gefallen: Typen, saubere Schichten, nachvollziehbare Fehlerbilder und ein Ökosystem, mit dem sich reale Anwendungen stabil aufbauen lassen.",
        "Richtig spannend wurde es für mich, als ich Spring Boot, REST-Schnittstellen und Datenbanken miteinander verbunden habe — wenn ein Request sauber durch die Schichten läuft und persistente Daten zuverlässig verarbeitet werden.",
        "In meinen eigenen Projekten nutze ich genau diesen Ansatz, um Ideen Schritt für Schritt von einem kleinen Prototypen zu einer sauberen Anwendung auszubauen.",
      ],
    },
    en: {
      title: "Why Java and Backend Development Clicked for Me",
      excerpt:
        "Reflections on learning Java and Spring: how clear architecture, REST APIs, and relational databases came together in practice.",
      readTime: "4 min read",
      body: [
        "What drew me to Java early on was its structure: strong typing, clear boundaries between components, and tools suited for building dependable software.",
        "Things really clicked once I connected Spring Boot, REST endpoints, and databases — seeing how data flows cleanly through a backend service and stays consistent.",
        "I apply this same step-by-step mindset in my personal projects, moving from a working prototype to clean, maintainable code.",
      ],
    },
  },
  {
    slug: "exploring-swift-task-manager-and-finding-my-stack",
    date: "09/2025",
    tags: ["Swift", "Xcode", "Task Manager", "Stack"],
    githubUrl: "https://github.com/AlexHanchak/TaskManager",
    de: {
      title: "Ausflug nach Swift mit Task Manager: Was mir an anderen Sprachen hilft",
      excerpt:
        "Warum ich mit TasksM in Xcode einen Task- und Tagesbericht-Tracker in Swift ausprobiert habe — vor allem, um zu sehen, welche Technologien mir wirklich liegen.",
      readTime: "3 Min. Lesezeit",
      body: [
        "Neben meinem Hauptfokus wollte ich bewusst auch andere Sprachen ausprobieren, um ein breiteres Bild zu bekommen und herauszufinden, welche Werkzeuge und Konzepte mir im Alltag am meisten liegen.",
        "Dabei entstand unter anderem das Projekt TasksM in Xcode — ein Task Manager und Tagesbericht-Tracker inklusive TasksMTests und TasksMUITests. Darin lassen sich Aufgaben priorisieren, in Bereiche gliedern und tägliche Arbeitsberichte mit Zeiten und Fortschritt festhalten, etwa Einträge wie „9:00 – checked logs, reviewed new tasks“.",
        "Für mich war das vor allem ein praktischer Vergleichstest: neue Syntax und Umgebung kennenzulernen, reale Arbeitsabläufe zu simulieren und noch klarer zu spüren, wo meine Stärken liegen.",
      ],
    },
    en: {
      title: "Exploring Swift with Task Manager and Finding My Core Stack",
      excerpt:
        "Why I tried building a task and daily report tracker in Swift with TasksM in Xcode — mainly to compare languages and see what fits me best.",
      readTime: "3 min read",
      body: [
        "Alongside my main focus, I also wanted to experiment with other languages to get a broader perspective and see which tools and workflows feel most natural to me.",
        "That led to projects like TasksM in Xcode — a task and daily report tracker with TasksMTests and TasksMUITests for organizing and prioritizing tasks, grouping them into sections, and logging daily progress with timestamps such as “9:00 – checked logs, reviewed new tasks”.",
        "More than anything, it was a hands-on way to compare approaches, practice structured reporting, and get a clearer sense of where I want to invest my main energy.",
      ],
    },
  },
  {
    slug: "java-journey-home-accounting-and-tardis-rp-bot",
    date: "02/2025",
    tags: ["Java", "Telegram Bot", "Linux & Shell", "Cloud & DevOps"],
    githubUrl: "https://github.com/AlexHanchak/tardis_rp",
    de: {
      title: "Mein Weg zu Java: Haushaltsbuchhaltung und TARDIS RP Bot",
      excerpt:
        "Warum ich 2023/2024 auf Java gesetzt habe, wie ich nach ersten Tools für den Haushalt den TARDIS RP Bot (@tardisRPbot) gebaut und 24/7 auf dem Raspberry Pi 5 betrieben habe.",
      readTime: "4 Min. Lesezeit",
      body: [
        "2023 und 2024 habe ich viel gelesen und mich bewusst für Java entschieden, weil ich die Sprache als sehr sicher und stabil wahrgenommen habe. Im Vergleich zu Python erschien sie mir anspruchsvoller, dafür aber breiter und umfangreicher als C.",
        "Zu Beginn schrieb ich kleinere Programme, darunter eine einfache Buchhaltungslösung für den eigenen Haushalt. Ende 2024 bis Anfang 2025 entstand daraus schließlich mein Telegram-Bot TARDIS RP Bot (@tardisRPbot), den ich bis heute weiter pflege.",
        "Der Bot läuft rund um die Uhr (24/7) als Java-Anwendung auf meinem eigenen Raspberry Pi 5 unter Linux — inklusive automatischem Neustart über systemd, sauberer Befehls- und Ereignisverarbeitung über die Telegram Bot API sowie Praxis in Deployment, Netzwerkkonfiguration und Ressourcenoptimierung.",
      ],
    },
    en: {
      title: "My Java Journey: Home Accounting and TARDIS RP Bot",
      excerpt:
        "Why I chose Java in 2023–2024, moving from early home accounting apps to building TARDIS RP Bot (@tardisRPbot) and running it 24/7 on a Raspberry Pi 5.",
      readTime: "4 min read",
      body: [
        "In 2023 and 2024 I read a lot and picked Java because I saw it as a very safe and stable language. It felt more complex than Python, yet broader and more expansive in scope than C.",
        "Early on I built basic programs such as a simple accounting setup for my own household. By late 2024 and early 2025 I created my Telegram bot TARDIS RP Bot (@tardisRPbot), which I still work to maintain today.",
        "It runs 24/7 as a Java service on my own Raspberry Pi 5 under Linux, backed by automatic restarts via systemd, structured command and event handling through the Telegram Bot API, and hands-on work with deployment, network configuration, and resource optimization.",
      ],
    },
  },
  {
    slug: "germany-2022-c-projects-and-ausbildung-path",
    date: "12/2022",
    tags: ["C", "Python", "Ausbildung", "Linux & Shell"],
    githubUrl: "https://github.com/AlexHanchak/lib",
    de: {
      title: "Ankunft in Deutschland 2022: C-Projekte und der Weg zur Ausbildung",
      excerpt:
        "Nach dem Umzug nach Deutschland 2022: erster Blick auf 42 Heilbronn aus Ettlingen, Python-Auffrischung, C-Projekte wie libft, pipex und ft_philosophers sowie der Fokus auf eine Ausbildung.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Nach meiner Ankunft in Deutschland im Jahr 2022 suchte ich zunächst meinen Platz zwischen Hobby-Interesse an IT und einem klaren beruflichen Weg. Schon damals reifte die Idee, mir über eine Ausbildung oder einen Einstieg in der Branche eine saubere Struktur für meine Kenntnisse aufzubauen.",
        "Im September 2022 entdeckte ich 42 Heilbronn, wohnte zu diesem Zeitpunkt aber in Ettlingen und hielt den täglichen Weg für zu zeitaufwendig. Deshalb suchte ich im Netz nach älteren Aufgaben im Stil von 42 und stieg tief in C ein — im Dezember 2022 frischte ich vor dem Sprachkurs zusätzlich mein Python über einen YouTube-Kurs auf.",
        "In C begann ich mit einer eigenen Funktionsbibliothek und einem Makefile (unter anderem ft_atoi, ft_calloc, ft_split, ft_strjoin, ft_substr, ft_memcpy, ft_memmove, ft_free und ft_lst*-Funktionen) und baute darauf Projekte wie getnextline, printf_ft, pipex, push_swap, fdf sowie ft_philosophers auf.",
        "Dabei ging es nicht nur um Syntax, sondern um Zeiger, Speicherverwaltung, Dateideskriptoren, Prozesse und saubere Build-Abläufe per Makefile — ein Fundament, das mir heute hilft, strukturierte Softwareentwicklung und eine Ausbildung gezielt anzugehen.",
      ],
    },
    en: {
      title: "Arriving in Germany in 2022: C Projects and Aiming for an Ausbildung",
      excerpt:
        "After moving to Germany in 2022: spotting 42 Heilbronn while living in Ettlingen, refreshing Python, building C projects like libft, pipex, and ft_philosophers, and focusing on an Ausbildung.",
      readTime: "4 min read",
      body: [
        "After arriving in Germany in 2022, I started finding my footing between a long-standing hobby interest in IT and a clear career direction. That was when I decided to look into an Ausbildung or entry role to structure my skills properly.",
        "In September 2022 I noticed 42 Heilbronn, though living in Ettlingen at the time made the commute feel too long. Instead, I found older 42-style exercises online and dove into C — while also refreshing my Python via a YouTube course in December 2022 ahead of language classes.",
        "In C I started with core library functions and a Makefile (including ft_atoi, ft_calloc, ft_split, ft_strjoin, ft_substr, ft_memcpy, ft_memmove, ft_free, and ft_lst* helpers) and moved on to projects like getnextline, printf_ft, pipex, push_swap, fdf, and ft_philosophers.",
        "Working through pointers, memory management, file descriptors, processes, and Makefile builds gave me practical low-level grounding that supports my path toward structured software development and an Ausbildung.",
      ],
    },
  },
  {
    slug: "swan-software-opencv-video-cloud-pipeline",
    date: "10/2021",
    tags: ["Python", "OpenCV", "Cloud & DevOps", "React & TypeScript"],
    de: {
      title: "Sechs Monate bei Swan Software Solutions: Video-Chunks und Cloud",
      excerpt:
        "Einblick in mein Praktikum: Teamarbeit trotz Corona-Zeiten, OpenCV-Skripte für 16- bis 20-Stunden-Videos bei 30 FPS, ML-Endpunkte und Google Cloud.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Während meines sechsmonatigen Praktikums bei Swan Software Solutions schätzte ich vor allem die Teamatmosphäre, obwohl wegen Corona nur wenige Kolleginnen und Kollegen gleichzeitig im Büro waren. Im Alltag nutzte ich häufig Google Cloud Functions im Zusammenspiel mit Python und arbeitete an einer React-Lösung im Intranet.",
        "Dort sah ich zum ersten Mal im Detail, wie Daten an Machine-Learning-Modelle gesendet werden, um Bilder auszuwerten und Fehlerberichte zu erzeugen. Meine Aufgabe bestand darin, Skripte mit opencv-python zu schreiben, die sehr lange Videos von 16 bis 20 Stunden bei 30 FPS in Blöcke zerlegten, an den ML-Endpunkt schickten und die Ergebnisse in der Cloud ablegten.",
        "Die Verbindung aus Video-Vorverarbeitung, Cloud-Funktionen und sauberem Zusammenspiel im Team hat mir gezeigt, wie praxisnah datenintensive Pipelines in realen Systemen funktionieren.",
      ],
    },
    en: {
      title: "Six Months at Swan Software Solutions: Video Chunks and the Cloud",
      excerpt:
        "Notes from my internship: teamwork during COVID restrictions, opencv-python scripts for 16–20 hour 30 FPS videos, ML endpoints, and Google Cloud.",
      readTime: "4 min read",
      body: [
        "During my six-month internship at Swan Software Solutions, I really liked the team dynamic even though COVID precautions meant fewer people were in the office. Day to day, I often combined Google Cloud Functions with Python and worked on a React part of the intranet.",
        "It was also my first time seeing how payloads are sent to machine learning models for image analysis and error reporting. My task was building scripts with opencv-python to split huge 16- to 20-hour videos at 30 FPS into chunks, send them to the ML endpoint, and push the results to the cloud.",
        "Connecting video chunking, cloud functions, and team workflows gave me a clear look at how data-heavy pipelines run in practice.",
      ],
    },
  },
  {
    slug: "python-start-databases-and-react",
    date: "01/2021",
    tags: ["Python", "Backend & SQL", "NoSQL", "React & TypeScript"],
    de: {
      title: "Einstieg in Python, Datenbanken und React bis zum Praktikum",
      excerpt:
        "Wie ich ab September 2020 mit „A Byte of Python“ startete, SQL und NoSQL testete, funktionale Ketten ausprobierte und über HTML, CSS und React den Weg ins Praktikum fand.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Im September 2020 packte mich Python — den ersten Anstoß gab das Buch „A Byte of Python“. Besonders reizvoll fand ich, wie flexibel sich Ausdrücke verketten ließen, etwa Aufrufe wie func().func().func(func(funck())), sowie Lambda-Ausdrücke und die Möglichkeit, den Interpreter direkt im Smartphone-Terminal zu starten.",
        "Parallel probierte ich aus, wie Python mit Datenbanken zusammenspielt — sowohl relational mit MySQL und PostgreSQL als auch nicht-relational mit MongoDB — und sammelte erste Erfahrungen mit Flask und FastAPI.",
        "Mit HTML und CSS legte ich die Web-Grundlagen und stieg ab Januar 2021 in React ein. Diese Kombination aus Python, Datenbanken und Frontend bildete die Basis, um kurz darauf mein sechsmonatiges Praktikum bei Swan Software Solutions anzutreten.",
      ],
    },
    en: {
      title: "Getting Into Python, Databases, and React Before My Internship",
      excerpt:
        "Starting with A Byte of Python in September 2020, experimenting with SQL and NoSQL, chaining calls and lambdas, and picking up HTML, CSS, and React.",
      readTime: "4 min read",
      body: [
        "In September 2020 I got hooked on Python, starting with the book A Byte of Python. I really enjoyed chaining calls and expressions like func().func().func(func(funck())), working with lambdas, and running the interactive interpreter right from a phone terminal.",
        "Alongside that, I tested how Python works with databases — relational systems like MySQL and PostgreSQL as well as NoSQL with MongoDB — and tried out Flask and FastAPI.",
        "Adding HTML and CSS led me into React around January 2021. That mix of Python, data stores, and frontend basics set me up to start my six-month internship at Swan Software Solutions.",
      ],
    },
  },
  {
    slug: "uzhhorod-50-pc-network-linux-security-roots",
    date: "2016",
    tags: ["Linux & Shell", "Security & Networks", "Networking", "Security"],
    de: {
      title: "50-PC-Netzwerk in Uschhorod: Von Dächern und Switches zu Linux",
      excerpt:
        "Ein langsamer Provider-Tarif, Genehmigungen für Außen-LAN über Dächer eines Stadtteils, IP-/MAC-Kontrolle gegen Spoofing und der Weg zu Linux.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Unser damaliger Internetanbieter lieferte nur sehr langsame Geschwindigkeiten. Ein Freund brachte die Idee ins Spiel, über ihn einen gemeinsamen Business-Tarif für 50 Rechner zu buchen und einen Server dazwischenzuschalten, der Bandbreite verteilt und intern eine Art Tarifmodell abbildet.",
        "Die eigentliche Hürde war es, rund 50 Computer nicht nur aus Nachbarhäusern, sondern aus einem ganzen Stadtteil in ein gemeinsames Netz zu bringen. Wir holten Genehmigungen bei kommunalen Stellen für Außen-LAN-Kabel, zogen die Leitungen mit vielen Switches über die Dächer mehrstöckiger Gebäude und prüften Switches sowie Verbindungen per IP mit Basis-Tools wie Ping.",
        "Spannend war danach vor allem die gemeinsame Hardware- und Serverkonfiguration: wie Bandbreite zugeteilt, gedrosselt oder gesperrt wird und wie sich Zugriff über IP-Adresse, Hostname und MAC-Adresse kontrollieren lässt, damit niemand für 10 Mbit/s bezahlt und sich als anderer Rechner ausgibt, um 100 Mbit/s abzugreifen.",
        "Nach diesem Projekt wuchs mein starkes Interesse an Linux-Distributionen — lange nutzte ich Linux auf PC und Laptop statt Windows, und selbst heute mit macOS laufen bei mir virtuelle Maschinen mit Debian, Ubuntu und zum eigenen Weiterlernen Kali Linux.",
      ],
    },
    en: {
      title: "50-PC Network in Uzhhorod: Rooftops, Switches, and Linux Roots",
      excerpt:
        "Slow ISP speeds, permissions for outdoor LAN cabling across a neighborhood, IP/MAC anti-spoofing controls, and moving into Linux.",
      readTime: "4 min read",
      body: [
        "Our ISP back then only offered very slow speeds. A friend suggested getting a shared business plan for 50 computers through him and running a server to allocate bandwidth — essentially building an internal tiering setup across our network.",
        "The real challenge was connecting roughly 50 machines not just in neighboring buildings, but across an entire neighborhood. We got municipal permissions to run outdoor LAN cable, pulled lines across multi-story rooftops with plenty of switches, and checked switches and links by IP using basic tools like ping.",
        "Once everything was wired, configuring the gear together and seeing how servers manage traffic was eye-opening: how bandwidth is distributed, throttled, or blocked, and how access can be enforced by IP address, hostname, and MAC address so nobody pays for 10 Mbps and spoofs another host to grab 100 Mbps.",
        "That project sparked a deep interest in Linux distributions — for a long time I ran Linux on my desktop and laptop instead of Windows, and even now while working on macOS I keep Linux VMs like Debian, Ubuntu, and Kali Linux for personal skill-building.",
      ],
    },
  },
];