export const portfolioData = {
  personalInfo: {
    name: "Rajat Aggarwal",
    role: "Full Stack Developer | Backend & Systems",
    email: "rajataggarwal20820@gmail.com",
    phone: "+91 8766330940",
    location: "Delhi, India",
    linkedin: "https://linkedin.com/in/aggarwal-rajat-",
    github: "https://github.com/Rajat01-agg",
    about: "I focus on architecture-first development, building systems that scale, fail gracefully, and deliver real value. Actively involved in hackathons, system-level projects, and continuous learning.",
  },
  education: [
    {
      institution: "Delhi Technological University (DTU)",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      duration: "2023 - 2027",
      location: "Delhi, India",
      details: "CGPA: 7.9/10"
    }
  ],
  skills: [
    {
      category: "Frontend Development",
      description: "React.js, Tailwind CSS, Redux, Vite",
      tags: ["REACT", "TAILWIND", "REDUX", "VITE"]
    },
    {
      category: "Backend Engineering",
      description: "Node.js, Express.js, FastAPI, Prisma",
      tags: ["NODE.JS", "EXPRESS", "FASTAPI", "PRISMA"]
    },
    {
      category: "AI & Data Science",
      description: "Python, Scikit-learn, Pandas, NumPy",
      tags: ["PYTHON", "SCIKIT-LEARN", "PANDAS", "NUMPY"]
    },
    {
      category: "Databases",
      description: "PostgreSQL, MongoDB, MySQL, Redis",
      tags: ["POSTGRESQL", "MONGODB", "REDIS"]
    },
    {
      category: "DevOps & Cloud",
      description: "Docker, AWS, Vercel, Firebase",
      tags: ["DOCKER", "AWS", "FIREBASE"]
    },
    {
      category: "Core Languages",
      description: "Java, JavaScript, TypeScript, C++",
      tags: ["JAVA", "JAVASCRIPT", "TYPESCRIPT", "C++"]
    },
    {
      category: "Problem Solving",
      description: "Data Structures & Algorithms, Object-Oriented Programming",
      tags: ["DSA", "OOP"]
    }
  ],
  experience: [
    {
      role: "Corporate Executive",
      company: "E-Cell, Delhi Technological University",
      duration: "2023 - 2025",
      points: [
        "Coordinated with 10+ corporate sponsors and startups to plan and execute technical events and hackathons, managing logistics and partner communication end-to-end.",
        "Acted as point of contact between sponsors and the organizing team, aligning sponsorship deliverables with event timelines."
      ]
    },
    {
      role: "Member",
      company: "Reflect DTU",
      duration: "2023 - Present",
      points: [
        "Contributed to student community initiatives and represented the society in cross-team collaborations."
      ]
    }
  ],
  projects: [
    {
      title: "DefendX - Automated SOC Security Engine",
      tagline: "AGENTIC AI SOC",
      image: "/projects/defendx.png",
      description: "AI-assisted SOC defense for real-time log monitoring.",
      whatIsIt: "DefendX is an AI-assisted Security Operations Center engine that automatically triages threats and logs.",
      theProblem: "Security teams are overwhelmed by thousands of logs and manual review processes, causing delayed incident response.",
      ourSolution: "An automated engine that ingests logs, triages threats via AI, persists finding in PostgreSQL, and streams real-time job progress to a dashboard via WebSockets.",
      targetAudience: "SOC Analysts, Security Teams, Enterprise IT",
      points: [
        "Built an AI-assisted Security Operations Center engine that ingests security logs and automatically triages threats, removing manual log review from the first response step.",
        "Designed and implemented REST APIs and a Prisma/PostgreSQL data layer to persist findings, remediation actions, and job history for auditability.",
        "Engineered a WebSocket layer to stream live job progress to the dashboard, giving security teams real-time visibility into automated remediation runs."
      ],
      techStack: ["Node.js", "Express", "PostgreSQL", "Prisma", "WebSockets"],
      github: "https://github.com/Rajat01-agg/defend-x",
      live: "https://defend-x.vercel.app"
    },
    {
      title: "Real-Time Training Monitoring System",
      tagline: "DISASTER MGMT (SIH'25)",
      image: "/projects/saksham.png",
      description: "Smart India Hackathon 2025 (National Finalist) - Disaster-management workflows & reporting.",
      whatIsIt: "A centralized platform for NDMA to monitor disaster-management training and reporting workflows.",
      theProblem: "Disaster management training data is scattered, making it hard for organizations like NDMA to track trainer and volunteer readiness.",
      ourSolution: "A centralized backend with role-based access control across 4 user types, capturing field-data and generating policy-ready reports.",
      targetAudience: "NDMA, SDMA, Trainers, Volunteers",
      points: [
        "Designed a centralized backend platform used to monitor disaster-management training across NDMA, SDMA, trainers, and volunteers as a single source of truth.",
        "Implemented role-based access control across 4 user types to enforce data visibility boundaries by role.",
        "Built scalable REST APIs and optimized MongoDB schema design to support field-data capture and policy-ready reporting workflows."
      ],
      techStack: ["Node.js", "Express", "MongoDB", "Python"],
      github: "https://github.com/Rajat01-agg/Saksham-NDMA"
    },
    {
      title: "Aadhaar Intelligence System",
      tagline: "UIDAI GOVERNANCE ANALYTICS",
      image: "/projects/aadhaar.png",
      description: "UIDAI Governance Analytics - ML-driven anomaly detection and reporting.",
      whatIsIt: "An ML-driven pipeline to detect anomalies and irregularities in large-scale Aadhaar operational data.",
      theProblem: "Manual review of massive national operational data cannot effectively catch subtle anomalies or irregularities at scale.",
      ourSolution: "An ML pipeline using Scikit-learn and Pandas connected to a secure Node.js/PostgreSQL backend for real-time governance review dashboards.",
      targetAudience: "UIDAI Governance Teams, Data Analysts",
      points: [
        "Built an ML-driven anomaly detection pipeline using Scikit-learn and Pandas to flag irregularities in large-scale Aadhaar operational data for governance review.",
        "Engineered secure REST APIs on Node.js and PostgreSQL (NeonDB) and deployed the full system on Vercel and Render, resolving CORS and OAuth integration issues."
      ],
      techStack: ["Python", "Machine Learning", "Node.js", "NeonDB"],
      github: "https://github.com/Rajat01-agg/UIDAI-INTELLIGENCE-DASHBOARD",
      live: "https://uidai-intelligence-dashboard-kgoq.vercel.app"
    },
    {
      title: "Delhi Pollution Control Command Center",
      tagline: "PRECISION GOVERNANCE",
      image: "/projects/delhi.png",
      description: "Real-time governance dashboard for air quality crises.",
      whatIsIt: "A real-time AQI monitoring dashboard built for the Delhi Pollution Control Committee.",
      theProblem: "Lack of real-time, actionable visualization of ward-level air quality and GRAP compliance for swift government action.",
      ourSolution: "A live dashboard with heat maps using Leaflet, enabling real-time compliance tracking and exportable situation reports.",
      targetAudience: "Delhi Pollution Control Committee, Government Officials",
      points: [
        "Developed a real-time AQI monitoring dashboard with live ward-level heat maps using Leaflet.",
        "Implemented GRAP compliance tracking and exportable situation reports for the Delhi Pollution Control Committee."
      ],
      techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Leaflet"],
      github: "https://github.com/Rajat01-agg/delhi-pollution-command-center",
      live: "https://delhi-pollution-goverment-portal.vercel.app/"
    },
    {
      title: "Wanderlust",
      tagline: "TRAVEL DISCOVERY",
      image: "/projects/wanderlust.png",
      description: "A full-stack travel listing platform inspired by Airbnb, enabling users to explore, create, and review travel destinations.",
      whatIsIt: "A comprehensive travel listing and booking platform for unique destinations.",
      theProblem: "Travelers struggle to find consolidated reviews, locations, and pricing for niche travel spots.",
      ourSolution: "An MVC-architected platform using Node.js and MongoDB with secure session management, Mapbox integration for locations, and Cloudinary for media.",
      targetAudience: "Travelers, Property Hosts, Tourists",
      points: [
        "Developed a robust backend using Node.js, Express, and MongoDB, implementing MVC architecture for maintainability.",
        "Integrated Mapbox API for interactive location mapping and Cloudinary for optimized image storage.",
        "Implemented secure user authentication and session management using Passport.js.",
        "Built dynamic, responsive frontend interfaces using EJS templating and Bootstrap."
      ],
      techStack: ["Node.js", "Express", "MongoDB", "EJS", "Bootstrap", "Mapbox", "Cloudinary", "Passport.js"],
      github: "https://github.com/Rajat01-agg/Wanderlust",
      live: "https://tripnest-nb7z.onrender.com"
    }
  ],
  achievements: [
    "Hackathon Veteran - Participated in 15+ hackathons and emerged as a Finalist in 5 National-Level Hackathons.",
    "Smart India Hackathon (SIH) 2025 - National-Level Finalist, NDMA disaster-management problem statement.",
    "Top-5 Finalist - Hack4Delhi (Government of India hackathon).",
    "JEE Advanced - All India Rank 7973; JEE Main: 99+ percentile."
  ]
};
