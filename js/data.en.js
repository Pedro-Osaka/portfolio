/* ==========================================================================
   DATA.EN.JS — English content, GERADO por tools/build_en_data.js
   Não edite à mão: altere js/data.js (conteúdo) e tools/data.en.json (traduções)
   e rode `node tools/build_en_data.js`.
   ========================================================================== */

const PROFILE_DATA = {
  "name": "Pedro Henrique da Silva Pereira",
  "shortName": "Pedro Henrique",
  "headline": "IT Support and Infrastructure | Automation and Systems",
  "email": "contatopedromarketinglab@gmail.com",
  "linkedin": "https://www.linkedin.com/in/pedrosilva-sistemas/",
  "github": "https://github.com/Pedro-Osaka",
  "site": "https://pedro-osaka.github.io/portfolio/",
  "resume": "../assets/curriculo-pedro-henrique.pdf"
};

const TECH_STATUS_LEVELS = {
  "corporativo": {
    "label": "Used in a corporate environment",
    "className": "badge-ok"
  },
  "projeto": {
    "label": "Used in my own projects",
    "className": "badge-accent"
  },
  "fundamentos": {
    "label": "Fundamentals (course completed)",
    "className": "badge-neutral"
  },
  "estudo": {
    "label": "Studying",
    "className": "badge-wip"
  }
};

const TECH_GROUPS = [
  {
    "title": "Infrastructure and support",
    "items": [
      {
        "name": "Technical support and hardware",
        "statusKey": "corporativo",
        "whereUsed": "User support and maintenance of computers, printers and peripherals (Transmargoo and the AEDB computer labs)."
      },
      {
        "name": "Windows and Windows Server",
        "statusKey": "corporativo",
        "whereUsed": "Brought a server back after a power outage (Transmargoo); personal lab with Windows Server 2019 on VirtualBox."
      },
      {
        "name": "Active Directory and GPO",
        "statusKey": "corporativo",
        "whereUsed": "Help manage users, access and permissions; GPOs to standardize workstations and map network drives."
      },
      {
        "name": "Networking: TCP/IP, DHCP, DNS, Wi-Fi",
        "statusKey": "corporativo",
        "whereUsed": "Fixed an IP addressing conflict, set up a guest Wi-Fi isolated from the internal network, cabling and crimping."
      },
      {
        "name": "PowerShell",
        "statusKey": "estudo",
        "whereUsed": "Helper scripts (workstation inventory) and commands called by Kaizen Tech. Script repository in preparation."
      }
    ]
  },
  {
    "title": "Development and automation",
    "items": [
      {
        "name": "Python",
        "statusKey": "projeto",
        "whereUsed": "Campus AI (PySide6, Playwright), Kaizen Tech (Tkinter, winreg) and the TM Telemetria backend."
      },
      {
        "name": "FastAPI and SQLite",
        "statusKey": "projeto",
        "whereUsed": "TM Telemetria local API; Campus AI local storage."
      },
      {
        "name": "JavaScript, TypeScript and React",
        "statusKey": "projeto",
        "whereUsed": "Inclusão 360°, the Campus AI browser extension and the TM Telemetria interface."
      },
      {
        "name": "Automated tests",
        "statusKey": "projeto",
        "whereUsed": "unittest (Campus AI) and pytest (TM Telemetria), run locally before every delivery."
      }
    ]
  },
  {
    "title": "Cloud and security",
    "items": [
      {
        "name": "AWS",
        "statusKey": "fundamentos",
        "whereUsed": "AWS Academy Cloud Foundations (20 h); AWS-based architecture planned for the BarberFlow project."
      },
      {
        "name": "Cybersecurity",
        "statusKey": "fundamentos",
        "whereUsed": "Cisco Networking Academy — Introduction to Cybersecurity."
      },
      {
        "name": "Microsoft Azure",
        "statusKey": "estudo",
        "whereUsed": "Studying the fundamentals; no published project yet."
      }
    ]
  }
];

const EXPERIENCE_DATA = [
  {
    "company": "Transmargoo Turismo e Fretamento",
    "role": "IT Apprentice (Jovem Aprendiz) — IT team",
    "period": "Apr/2026 — present",
    "current": true,
    "summary": "Support and infrastructure in a corporate environment, alongside an in-house team and outsourced providers.",
    "activities": [
      "User support and maintenance of Windows computers, printers, software and connectivity; diagnosing and fixing hardware and network incidents.",
      "Help manage users, access and permissions in Active Directory; configure GPOs to standardize workstations, apply restrictions and map network drives.",
      "Restored a Windows Server machine after a power outage, helping bring internal systems back online.",
      "Fixed an IP addressing conflict between router and gateway; set up guest Wi-Fi isolated from the internal network.",
      "Diagnosed a faulty motherboard and reused the remaining components.",
      "Collaborate with the telemetry area, operational records and the evolution of the company website together with the outsourced development team."
    ]
  },
  {
    "company": "Faculdade Dom Bosco (AEDB) — computer labs",
    "role": "Technical Support Intern",
    "period": "Feb/2025 — Apr/2026",
    "current": false,
    "summary": "Technical support for the institution's computer labs and departments.",
    "activities": [
      "On-site level 1 support for students, faculty and staff.",
      "Preventive and corrective computer maintenance: reimaging, installing Windows, drivers, software, printers and peripherals.",
      "Installing, organizing and crimping network cables.",
      "Preparing workstations for new users and for academic activities.",
      "Asset control and inventory spreadsheets.",
      "Helped set up a new computer lab: installing, organizing and configuring the equipment."
    ]
  }
];

const PROJECTS_DATA = [
  {
    "id": "kaizen-tech",
    "testCount": 14,
    "code": "KZN",
    "metric": {
      "value": "14",
      "label": "automated tests"
    },
    "shot": {
      "src": "../assets/images/shots/kaizen-tech.webp",
      "w": 760,
      "h": 980,
      "alt": "Kaizen Tech window with the Client field, the system information panel, the maintenance buttons and the log",
      "caption": "Real screenshot · without admin rights and without running actions (Nov 13, 2026)"
    },
    "featured": true,
    "cover": "../assets/images/covers/kaizen-tech.png",
    "title": "Kaizen Tech",
    "kind": "Support · Windows automation",
    "status": "Working",
    "summary": "Quick maintenance tool for technicians: machine diagnostics, cleanup and tuning actions with confirmation, and a PDF service report.",
    "problem": "Maintenance visits repeat the same manual checks and rarely leave a record for the client.",
    "built": [
      "System information panel (OS, CPU, RAM, disk).",
      "Restore point before changes and confirmation on destructive actions.",
      "Cleanup of temp files, browser caches and the recycle bin; read-only disk check.",
      "Checks for pending updates, startup programs and power plan.",
      "Quick backup of Desktop, Documents and Pictures; PDF service report."
    ],
    "tests": "14 automated tests for helper functions and safe cleanup (including junctions that point outside the folder); maintenance actions validated manually on my own machine.",
    "limits": "Requires admin rights and changes Windows settings (registry, power plan). Use only on machines you are responsible for.",
    "tech": [
      "Python",
      "Tkinter",
      "winreg",
      "PowerShell",
      "PyInstaller"
    ],
    "repo": "https://github.com/Pedro-Osaka/kaizen-tech"
  },
  {
    "id": "lab-active-directory",
    "code": "LAB",
    "metric": {
      "value": "10",
      "label": "checklist steps · evidence being collected"
    },
    "featured": true,
    "cover": "../assets/images/covers/lab-active-directory.png",
    "title": "Active Directory Lab",
    "kind": "Infrastructure · Windows Server",
    "status": "Being documented",
    "summary": "Active Directory domain on VirtualBox: a Windows Server 2019 domain controller and a Windows 10 workstation on an isolated internal network, with read-only PowerShell scripts to collect evidence.",
    "problem": "Practice Microsoft infrastructure support tasks in an isolated environment and record each step with verifiable evidence instead of only describing it.",
    "built": [
      "SERVER-DC (Windows Server 2019) and CLIENTE02 (Windows 10 22H2) on the internal network \"labrede\"; CLIENTE01 created, no OS installed yet.",
      "Topology and specs taken from the actual VM configuration (VBoxManage).",
      "Read-only PowerShell scripts to collect evidence on the controller and on the client.",
      "10-step checklist: AD DS, DNS, DHCP, OUs, groups, domain join, GPO, File Server and dcdiag."
    ],
    "tests": "Scripts parse without errors in Windows PowerShell 5.1; the client script was run outside a domain and logged the expected failures. The controller script has not run on a DC yet.",
    "limits": "No checklist step is proven yet: evidence and screenshots will be collected on the VMs.",
    "tech": [
      "Windows Server 2019",
      "Active Directory",
      "DNS",
      "PowerShell",
      "VirtualBox"
    ],
    "repo": "https://github.com/Pedro-Osaka/lab-active-directory",
    "note": "Full plan in LAB-001, in the Labs section (Portuguese)."
  },
  {
    "id": "fleet-report-demo",
    "testCount": 20,
    "code": "FLT",
    "metric": {
      "value": "20",
      "label": "pytest tests"
    },
    "shot": {
      "src": "../assets/images/shots/fleet-report-demo.webp",
      "w": 1100,
      "h": 900,
      "alt": "Fleet Report Demo daily report with KPIs, ranking by vehicle and events per hour",
      "caption": "Real screenshot of the daily report · fictitious data"
    },
    "featured": true,
    "cover": "../assets/images/covers/fleet-report-demo.png",
    "title": "Fleet Report Demo",
    "kind": "Systems · Data and reports",
    "status": "Working",
    "summary": "Independent demo with 100% fictitious data: imports fleet telemetry spreadsheets, checks every row and produces daily reports on screen, in XLSX and in PDF.",
    "problem": "Hand-built reports let bad rows through, count the same file twice and show \"zero\" on a day with no data.",
    "built": [
      "CSV/XLSX import that rejects each invalid row with a reason.",
      "Idempotency by file SHA-256 and per event; auditable batch rollback.",
      "Configurable rules in JSON, with the version shown in reports.",
      "Daily report (summary, by type, by hour, ranking by vehicle) in JSON, XLSX and PDF.",
      "FastAPI API and a web interface with no build step."
    ],
    "tests": "20 pytest tests, including end-to-end API tests and protections against CSRF, DNS rebinding and XLSX formula injection; interface tested in the browser.",
    "limits": "Local demo without authentication; three fixed event types; no time zones.",
    "tech": [
      "Python",
      "FastAPI",
      "SQLite",
      "openpyxl",
      "fpdf2",
      "pytest"
    ],
    "repo": "https://github.com/Pedro-Osaka/fleet-report-demo",
    "note": "Written from scratch, with no company code, rules or data."
  },
  {
    "id": "inclusao-360",
    "testCount": 27,
    "code": "I360",
    "metric": {
      "value": "27/27",
      "label": "UI checks"
    },
    "shot": {
      "src": "../assets/images/shots/inclusao-360.webp",
      "w": 1280,
      "h": 800,
      "alt": "Inclusão 360° home page with the title and a panel to adjust the text",
      "caption": "Real screenshot of the published home page"
    },
    "featured": true,
    "cover": "../assets/images/covers/inclusao-360.png",
    "title": "Inclusão 360°",
    "kind": "Academic · Web accessibility",
    "status": "Completed",
    "summary": "Digital accessibility demo site (in Portuguese): visitors try accessibility features and fix a portal with accessibility problems.",
    "problem": "Explain digital accessibility hands-on to people who have never used assistive technologies.",
    "built": [
      "Text size, contrast, plain reading and fewer-distractions settings.",
      "Read-aloud (Web Speech API) and VLibras (Brazilian Sign Language) integration.",
      "Interactive challenge to fix a fictitious portal and a four-step guided tour."
    ],
    "tests": "27 UI checks in Chromium, including no horizontal scrolling from 320 to 1440 px.",
    "limits": "Not a WCAG audit; testing with screen readers and with people with disabilities is still missing.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Speech API",
      "VLibras"
    ],
    "repo": "https://github.com/Pedro-Osaka/inclusao-360",
    "demo": "https://pedro-osaka.github.io/inclusao-360/",
    "note": "Individual project."
  },
  {
    "id": "campus-ai",
    "testCount": 663,
    "code": "CAI",
    "metric": {
      "value": "566 + 97",
      "label": "tests (Python + extension)"
    },
    "shot": {
      "src": "../assets/images/shots/campus-ai.webp",
      "w": 1280,
      "h": 809,
      "alt": "Campus AI overview screen with indicators, upcoming deadlines and integration status, in demo mode",
      "caption": "Real screenshot in Demo mode · fictitious data generated by the app"
    },
    "featured": true,
    "cover": "../assets/images/covers/campus-ai.png",
    "title": "Campus AI",
    "kind": "Development · Automation",
    "status": "WIP",
    "summary": "Academic assistant for Windows that organizes Moodle materials, assignments and deadlines into local Obsidian notes.",
    "problem": "Following several courses on the learning platform means opening every page to find out what changed and what is due.",
    "built": [
      "PySide6 desktop interface with a demo mode (fictitious data).",
      "Reads one authorized course through a dedicated browser (Playwright), with manual student login and no submissions.",
      "\"Companion\" browser extension in JavaScript, talking to the local app.",
      "Read-only Gmail integration (OAuth, gmail.readonly scope) and local history in SQLite.",
      "Writes Markdown notes to Obsidian while keeping manual edits."
    ],
    "tests": "566 Python tests (unittest) and 97 extension tests (node:test) passing; the suite runs isolated from real data and fails if any real data changes.",
    "limits": "Not yet validated end to end with real accounts; reading limited to one pilot course. Not an official app of the institution.",
    "tech": [
      "Python",
      "PySide6",
      "Playwright",
      "SQLite",
      "Gmail API",
      "JavaScript"
    ],
    "repo": "https://github.com/Pedro-Osaka/campus-ai"
  },
  {
    "id": "portfolio",
    "featured": true,
    "cover": "../assets/images/covers/portfolio.png",
    "code": "PRT",
    "title": "Portfolio",
    "kind": "Web · This site",
    "status": "Published",
    "metric": {
      "value": "4",
      "label": "screen widths checked on every release"
    },
    "summary": "This site: experience, projects, support cases and labs, with a declared status on every item and all content coming from a single data file.",
    "problem": "IT portfolios often mix what was done with what was only studied, with skill bars and unverifiable counters.",
    "built": [
      "HTML, CSS and JavaScript with no frameworks or build step, published on GitHub Pages.",
      "Navigable 3D map at the top, drawn on canvas without libraries, with a static version for reduced motion.",
      "Light and dark themes, keyboard navigation and SEO metadata (Open Graph, Schema.org, sitemap)."
    ],
    "tests": "Playwright (Chromium) checks on every release: 375, 768, 1024 and 1440 px, light and dark themes, clean console, no horizontal scrolling and working links.",
    "limits": "No automated suite in the repository; content needs JavaScript to render.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Canvas 2D",
      "GitHub Pages"
    ],
    "repo": "https://github.com/Pedro-Osaka/portfolio",
    "demo": "https://pedro-osaka.github.io/portfolio/"
  },
  {
    "id": "tm-telemetria",
    "title": "TM Telemetria",
    "kind": "Internal system · Reports",
    "status": "Internal",
    "summary": "Local system for fleet operations analysis: spreadsheet import, data checks and PDF and XLSX reports.",
    "problem": "Operational reports built by hand from exported spreadsheets, with no systematic data checks.",
    "built": [
      "CSV/XLSX spreadsheet import with checks and import rollback.",
      "Analysis of fleet events and fuel use/idling.",
      "PDF and XLSX reports, with history."
    ],
    "tests": "Automated backend suite (pytest) run on every change.",
    "limits": "Company project: code, rules and data are not public. The independent Fleet Report Demo shows the same kind of solution with fictitious data.",
    "tech": [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "SQLite"
    ],
    "repo": null
  },
  {
    "id": "barberflow",
    "title": "BarberFlow",
    "kind": "Academic · Group capstone project",
    "status": "Specification",
    "summary": "Specification of a booking web app for small barbershops, with an architecture planned on AWS services.",
    "problem": "Small barbershops manage bookings through messages and notes, without a system of their own.",
    "built": [
      "Twelve functional requirements, eight non-functional ones and business rules.",
      "Use case and class diagrams (Astah).",
      "Architecture planned on AWS services, with a reviews module on Firebase."
    ],
    "tests": "Not applicable: specification deliverable. The booking system itself has not been implemented.",
    "limits": "Shared authorship of seven members; individual contributions are not separated in this summary.",
    "tech": [
      "UML",
      "Astah",
      "AWS (planned)",
      "Firebase"
    ],
    "repo": null,
    "note": "Group project. Members: Camille Vitoria Lopes Ramos, Gabriel do Valle Cavararo Gouveia, Hiago Andreza André, Igor Rodrigues do Nascimento, Pedro Gomes Barbosa, Pedro Henrique da Silva Pereira and Rafael Ferreira Vedelago. Document and diagrams not published until the group authorizes it."
  }
];

const CASOS_TECNICOS_DATA = [
  {
    "title": "Slow logon caused by overlapping GPOs",
    "diagram": "gpo",
    "problem": "Users in one OU took about 3 minutes to reach the desktop after logging on.",
    "context": "The OU had piled up GPOs created by different people over time, with no review of overlaps or of the logon scripts.",
    "solution": "Mapped the applied policies with gpresult /h; found two GPOs with duplicated network drive mappings and an obsolete logon script, consolidated into a single policy.",
    "result": "Logon dropped to under 30 seconds, with no change in the expected behavior for users.",
    "tech": [
      "GPO",
      "Active Directory",
      "gpresult"
    ]
  },
  {
    "title": "IP conflict after new devices were added",
    "diagram": "dhcp",
    "problem": "Workstations started having intermittent network failures after new devices were plugged in.",
    "context": "The DHCP scope did not account for growth and overlapped manually fixed addresses.",
    "solution": "Audited the scope, removed overlaps using static reservations, expanded the available range and standardized reservations by MAC address.",
    "result": "The reported conflicts stopped and the range now has room to grow.",
    "tech": [
      "DHCP",
      "DNS",
      "Networking"
    ]
  },
  {
    "title": "Unauthorized access to a restricted shared folder",
    "diagram": "ntfs",
    "problem": "A user from another department could open files in a restricted shared folder.",
    "context": "Share permissions were broader than NTFS permissions, and a security group had been added to the folder by mistake.",
    "solution": "Reviewed share and NTFS permissions, removed the wrong group and standardized access through specific security groups.",
    "result": "Access restricted to the correct group, with the procedure documented to prevent recurrence.",
    "tech": [
      "NTFS",
      "Active Directory",
      "File Server"
    ]
  }
];

const LABS_DATA = [
  {
    "code": "LAB-001",
    "title": "Active Directory domain on VirtualBox",
    "description": "Domain controller and Windows 10 workstation on an isolated internal network. Evidence being collected with read-only PowerShell scripts.",
    "env": "SERVER-DC (Windows Server 2019) · CLIENTE02 (Windows 10) · internal network \"labrede\" · collection scripts on GitHub",
    "status": "Being documented",
    "date": "May/2026",
    "page": "../labs/lab-001.html",
    "repo": "https://github.com/Pedro-Osaka/lab-active-directory"
  },
  {
    "code": "LAB-002",
    "title": "File Server and NTFS permissions",
    "description": "Plan for per-department shares with permissions by security group.",
    "status": "Planned",
    "date": "—",
    "page": "../labs/lab-002.html"
  },
  {
    "code": "LAB-003",
    "title": "GPO and automatic drive mapping",
    "description": "Plan for drive-mapping GPOs and per-OU security policies.",
    "status": "Planned",
    "date": "—",
    "page": "../labs/lab-003.html"
  },
  {
    "code": "LAB-004",
    "title": "Creating users with PowerShell",
    "description": "Plan for a script that creates AD accounts from a CSV, with an execution log.",
    "status": "Planned",
    "date": "—",
    "page": "../labs/lab-004.html"
  }
];

const CERTIFICATIONS_DATA = [
  {
    "name": "AWS Academy Graduate — Cloud Foundations",
    "issuer": "AWS Academy",
    "detail": "Training Badge · 20 h · Nov/2026",
    "verifyUrl": "https://www.credly.com/go/B36iQJ1m"
  },
  {
    "name": "Introduction to Cybersecurity",
    "issuer": "Cisco Networking Academy",
    "detail": "Apr/2026",
    "verifyUrl": null
  },
  {
    "name": "Networking Fundamentals (Fundamentos de Redes)",
    "issuer": "Cisco Networking Academy",
    "detail": "",
    "verifyUrl": null
  }
];

const STACK_LEVELS = {
  "prof": {
    "label": "Professional use",
    "short": "professional"
  },
  "proj": {
    "label": "Own projects",
    "short": "projects"
  },
  "fund": {
    "label": "Fundamentals · course",
    "short": "fundamentals"
  },
  "estudo": {
    "label": "Studying",
    "short": "studying"
  }
};

const STACK_DATA = [
  {
    "id": "infra",
    "title": "Windows support and infrastructure",
    "path": "infra/windows",
    "items": [
      {
        "name": "Windows",
        "icon": "windows11",
        "level": "prof"
      },
      {
        "name": "Windows Server",
        "icon": "windows8",
        "level": "prof"
      },
      {
        "name": "Active Directory",
        "mono": "AD",
        "level": "prof"
      },
      {
        "name": "Group Policy",
        "mono": "GPO",
        "level": "prof"
      },
      {
        "name": "Hardware",
        "glyph": "cpu",
        "level": "prof"
      },
      {
        "name": "Level 1 support",
        "glyph": "headset",
        "level": "prof"
      }
    ]
  },
  {
    "id": "redes",
    "title": "Networking",
    "path": "infra/redes",
    "items": [
      {
        "name": "TCP/IP",
        "mono": "IP",
        "level": "prof"
      },
      {
        "name": "DNS",
        "mono": "DNS",
        "level": "prof"
      },
      {
        "name": "DHCP",
        "mono": "DHCP",
        "level": "prof"
      },
      {
        "name": "Wi-Fi",
        "glyph": "wifi",
        "level": "prof"
      },
      {
        "name": "Cabling",
        "mono": "RJ45",
        "level": "prof"
      },
      {
        "name": "Cisco",
        "icon": "cisco",
        "level": "fund",
        "note": "Networking Fundamentals (course)"
      }
    ]
  },
  {
    "id": "dev",
    "title": "Automation and systems",
    "path": "dev/automacao",
    "items": [
      {
        "name": "Python",
        "icon": "python",
        "level": "proj"
      },
      {
        "name": "PowerShell",
        "icon": "powershell",
        "level": "estudo"
      },
      {
        "name": "FastAPI",
        "icon": "fastapi",
        "level": "proj"
      },
      {
        "name": "SQLite",
        "icon": "sqlite",
        "level": "proj"
      },
      {
        "name": "JavaScript",
        "icon": "javascript",
        "level": "proj"
      },
      {
        "name": "TypeScript",
        "icon": "typescript",
        "level": "proj"
      },
      {
        "name": "HTML",
        "icon": "html5",
        "level": "proj"
      },
      {
        "name": "CSS",
        "icon": "css3",
        "level": "proj"
      },
      {
        "name": "PySide6",
        "icon": "qt",
        "level": "proj"
      },
      {
        "name": "Playwright",
        "icon": "playwright",
        "level": "proj"
      },
      {
        "name": "pytest",
        "icon": "pytest",
        "level": "proj"
      }
    ]
  },
  {
    "id": "cloud",
    "title": "Cloud and security",
    "path": "cloud/sec",
    "items": [
      {
        "name": "AWS",
        "icon": "aws",
        "level": "fund"
      },
      {
        "name": "Security",
        "glyph": "shield",
        "level": "fund"
      },
      {
        "name": "Azure",
        "icon": "azure",
        "level": "estudo"
      }
    ]
  },
  {
    "id": "tools",
    "title": "Tools",
    "path": "tools",
    "items": [
      {
        "name": "Git",
        "icon": "git",
        "level": "proj"
      },
      {
        "name": "GitHub",
        "icon": "github",
        "level": "proj"
      },
      {
        "name": "VirtualBox",
        "icon": "virtualbox",
        "level": "proj"
      }
    ]
  }
];

const CAREER_START = {
  "year": 2025,
  "month": 2,
  "label": "Feb/2025"
};

const EDUCATION_DATA = [
  {
    "title": "Bachelor's in Information Systems",
    "org": "Faculdade Dom Bosco (AEDB) · Resende, RJ, Brazil",
    "period": "4th semester · in progress"
  }
];
