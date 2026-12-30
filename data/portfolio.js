/**
 * Central editable data file for Kavya Shaw's portfolio.
 * Update your personal details, links, photos, education, experience,
 * projects, skills, certifications, and journey milestones in this file.
 *
 * Note: Only verified facts found in this workspace and resume are included.
 * Phone number is kept private per data/profile.js configuration.
 * Instagram link is omitted because none was found in the workspace.
 */

export const portfolioData = {
  profile: {
    name: "Kavya Shaw",
    firstName: "Kavya",
    lastName: "Shaw",
    initials: "KS",
    cornerLeftTop: "AI/ML STUDENT & WEB DEV",
    cornerLeftBottom: "B.TECH CSE (AI/ML)",
    cornerRight: "OPEN TO INTERNSHIPS",
    headline: "AI/ML & PYTHON DEVELOPER",
    currentRole: "Software Development Intern @ Solvrex Private Limited",
    degreeShort: "B.Tech CSE (AI/ML), 3rd Year",
    expectedGraduation: "Expected 2027",
    college: "Supreme Knowledge Foundation Group of Institutions",
    location: "Kolkata, India",
    languages: "English, Hindi",
    focusSummary: "Computer Vision & Full-Stack Web",
    siteUrl: "https://kavya-portfolio-plum.vercel.app",
    heroIntro:
      "I build computer-vision pipelines, Python APIs, and modern web products that turn AI models into working software.",
    // Scroll-illuminated statement in Background & Approach
    approachParagraph:
      "I'm passionate about Artificial Intelligence, Machine Learning, and practical software engineering. I enjoy working with Python, computer vision, real-time APIs, and modern web interfaces to turn complex problems into reliable, working products. Currently building at Solvrex Private Limited while continuously learning and shipping.",
    approachNote:
      "I focus on complete end-to-end systems—from edge inference and local SQLite persistence to responsive React and Next.js interfaces—so every prototype actually runs in the real world.",
    // Seamless transparent cutout created from photo-3.jpg (zero blue sky box).
    heroPhoto: {
      src: "/about/hero-cutout.png",
      alt: "Kavya Shaw portrait"
    },
    aboutPhoto: {
      src: "/about/photo-2.jpg",
      alt: "Kavya Shaw sunlit portrait in traditional attire",
      objectPosition: "center 20%"
    },
    // Strictly factual counts from verified workspace records
    heroStats: [
      { value: "3", label: "Projects built" },
      { value: "1", label: "Internship selected" },
      { value: "2", label: "Hackathons" }
    ],
    factRows: [
      { label: "Studying", value: "B.Tech CSE (AI/ML) · 3rd Year" },
      { label: "College", value: "SKFGI, Expected 2027" },
      { label: "Based in", value: "Kolkata, India" },
      { label: "Focus", value: "Computer Vision & Web Engineering" }
    ]
  },

  contact: {
    email: "kavyashaw39@gmail.com",
    github: "https://github.com/kavya0704",
    githubHandle: "@kavya0704",
    linkedin: "https://www.linkedin.com/in/kavya-shaw-025b5a251/",
    linkedinLabel: "kavya-shaw-025b5a251",
    // Set your Instagram URL if you'd like it shown across the site.
    instagram: "",
    resumeUrl: "/resume/Kavya_Shaw_Resume.pdf",
    resumeFilename: "Kavya_Shaw_Resume.pdf"
  },

  education: [
    {
      institution: "Supreme Knowledge Foundation Group of Institutions",
      degree: "B.Tech, Computer Science & Engineering (AI/ML)",
      period: "3rd Year · Expected 2027",
      details:
        "AI/ML foundations, algorithm design, computer vision, Python architecture, and distributed systems."
    },
    {
      institution: "Techno India Group Public School",
      degree: "Higher Secondary (Class XII), Science",
      period: "Completed",
      details: "Science stream."
    },
    {
      institution: "Dunlop English Medium School",
      degree: "Secondary (Class X)",
      period: "Completed",
      details: "Secondary education."
    }
  ],

  internships: [
    {
      id: "solvrex-2026",
      number: "01",
      role: "Software Development Intern",
      company: "Solvrex Private Limited",
      location: "Jamshedpur, Jharkhand",
      period: "Dec 2026 – Feb 2027",
      status: "Current",
      description:
        "Selected for Solvrex's FY2026 Internship Program — a structured, performance-based software development opportunity focused on practical engineering skills and real-world projects.",
      tags: ["FY2026 Program", "Software Engineering", "Real-World Projects"]
    }
  ],

  projects: [
    {
      id: "raksha-ai",
      number: "01",
      shortMetric: "SIH",
      metricLabel: "SIH26187 · Flagship",
      title: "RAKSHA AI 2.0",
      subtitle: "AI-Based Video Analytics Platform for Border Surveillance",
      category: "AI · Computer Vision · Edge",
      description:
        "Edge-first intelligent video analytics prototype for Smart India Hackathon (SIH26187, Ministry of Home Affairs). Enhances existing CCTV with CLAHE atmospheric de-noising, YOLOv8 detection, wildlife false-alarm suppression, local SQLite store-and-forward, and a real-time FastAPI + React dashboard over MQTT & WebSockets.",
      tech: [
        "Python",
        "YOLOv8",
        "OpenCV",
        "FastAPI",
        "React",
        "MQTT",
        "WebSockets",
        "SQLite"
      ],
      image: "/projects/raksha-ai/dashboard.png",
      imageAlt:
        "RAKSHA AI 2.0 operations dashboard showing GIS map, camera matrix, and incident stream",
      coverAccent: "EDGE VISION · SIH26187",
      githubUrl: "https://github.com/kavya0704/raksha2.0",
      liveUrl: "https://raksha20-ten.vercel.app/",
      caseStudyUrl: "/projects/raksha-ai"
    },
    {
      id: "career-ai",
      number: "02",
      shortMetric: "02",
      metricLabel: "Full-Stack Suite",
      title: "CareerAI Copilot",
      subtitle: "Unified Job Hunting Suite & Workflow Automation",
      category: "Full-Stack · Automation",
      description:
        "Distributed, event-driven platform pairing a Next.js frontend with a Python FastAPI microservice. Automates job listing collection via parallelized scrapers, evaluates role compatibility using similarity indexing, supports resume tailoring, and drafts outreach emails via SMTP.",
      tech: [
        "Next.js",
        "Python",
        "FastAPI",
        "Tailwind CSS",
        "Web Scraping",
        "REST APIs"
      ],
      image: "",
      imageAlt: "",
      coverAccent: "NEXT.JS · FASTAPI · AUTOMATION",
      githubUrl: "https://github.com/kavya0704/job-agent",
      liveUrl: "https://career-ai-web.vercel.app/",
      caseStudyUrl: ""
    },
    {
      id: "drowsiguard",
      number: "03",
      shortMetric: "468",
      metricLabel: "Face Mesh landmarks",
      title: "DrowsiGuard Pro",
      subtitle: "AI Driver Drowsiness Detection System",
      category: "Computer Vision · On-Device",
      description:
        "Real-time driver fatigue detection using a smartphone camera as an IP webcam and a laptop for local processing. Tracks 468 facial landmarks via MediaPipe Face Mesh and OpenCV to monitor Eye Aspect Ratio (EAR), Mouth Aspect Ratio (MAR), and head position with zero cloud storage.",
      tech: [
        "Python",
        "OpenCV",
        "MediaPipe",
        "Flask",
        "Real-Time Video",
        "WebSockets"
      ],
      image: "",
      imageAlt: "",
      coverAccent: "OPENCV · MEDIAPIPE · PRIVACY-FIRST",
      githubUrl: "https://github.com/kavya0704/DrowsiGuard-PRO",
      liveUrl: "https://deploy-five-theta-92.vercel.app/",
      caseStudyUrl: ""
    }
  ],

  skills: {
    marquee: [
      "Python",
      "OpenCV",
      "YOLOv8",
      "MediaPipe",
      "FastAPI",
      "Flask",
      "Next.js",
      "React",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
      "SQL",
      "SQLite",
      "WebSockets",
      "MQTT",
      "NumPy",
      "Pandas",
      "scikit-learn",
      "Git",
      "Vercel"
    ],
    categories: [
      {
        title: "Languages & Querying",
        description: "Core programming and database querying for backends, models, and web apps.",
        items: ["Python", "SQL", "JavaScript", "TypeScript"]
      },
      {
        title: "AI & Computer Vision",
        description: "Detection models, atmospheric enhancement, facial landmarks, and numerical libraries.",
        items: ["OpenCV", "MediaPipe", "YOLOv8", "NumPy", "Pandas", "scikit-learn"]
      },
      {
        title: "Backend & Systems",
        description: "High-throughput APIs, real-time sockets, pub/sub messaging, and edge storage.",
        items: ["FastAPI", "Flask", "WebSockets", "MQTT", "SQLite", "REST APIs"]
      },
      {
        title: "Web & Frontend",
        description: "Responsive component interfaces and editorial motion built for mobile and desktop.",
        items: ["Next.js", "React", "Tailwind CSS", "Responsive UX"]
      },
      {
        title: "Tools & Deployment",
        description: "Version control, CI workflows, modern bundling, and edge hosting.",
        items: ["Git", "GitHub", "Vercel", "Vite"]
      }
    ]
  },

  certifications: [
    {
      id: "iit-hub-patna-ai",
      number: "01",
      title: "Artificial Intelligence Course",
      issuer: "IIT Hub Patna",
      badge: "Verified Certification",
      description:
        "Coursework covering machine learning mathematics, algorithmic modeling, deep learning architectures, and practical Python AI engineering."
    }
  ],

  journey: [
    {
      id: "school",
      marker: "X–XII",
      label: "Schooling",
      title: "Foundations in Science",
      organization: "Dunlop English Medium School · Techno India Group Public School",
      description:
        "Completed Secondary (Class X) and Higher Secondary (Class XII, Science) in Kolkata."
    },
    {
      id: "btech",
      marker: "2027",
      label: "B.Tech CSE (AI/ML)",
      title: "Supreme Knowledge Foundation Group of Institutions",
      organization: "3rd Year · Expected 2027",
      description:
        "Studying AI/ML foundations, algorithms, computer vision, Python architecture, and distributed systems."
    },
    {
      id: "cert-ai",
      marker: "CERT",
      label: "AI Training",
      title: "Artificial Intelligence Course",
      organization: "IIT Hub Patna",
      description:
        "Completed verified coursework in machine learning fundamentals, modeling, and Python AI engineering."
    },
    {
      id: "sih",
      marker: "2025–26",
      label: "Hackathons & Builds",
      title: "SIH26187 · JIS Tech · Projects",
      organization: "RAKSHA AI 2.0 · CareerAI Copilot · DrowsiGuard Pro",
      description:
        "Built and deployed three working prototypes spanning edge surveillance analytics, full-stack automation, and on-device vision."
    },
    {
      id: "solvrex",
      marker: "2026–27",
      label: "Current Internship",
      title: "Software Development Intern",
      organization: "Solvrex Private Limited · Jamshedpur",
      description:
        "Selected for Solvrex's FY2026 Internship Program focused on practical engineering skills and real-world project delivery."
    }
  ]
};
