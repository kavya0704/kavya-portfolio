/**
 * Central profile and content configuration for Kavya Shaw.
 * All personal information, credentials, education, and links are defined here.
 */

export const profile = {
  name: "Kavya Shaw",
  initials: "KS",
  role: "AI/ML Student • Python Developer • Web Developer",
  tagline: "Building intelligent software and modern web experiences.",
  heroBio:
    "I'm Kavya Shaw, a Computer Science student specializing in AI & Machine Learning. I build computer-vision systems, Python backends, APIs and modern web products—from real-time AI prototypes to polished user experiences.",
  about: [
    "I'm Kavya, a Computer Science student specializing in Artificial Intelligence & Machine Learning. I enjoy building complete software systems rather than isolated demos—from computer-vision pipelines and Python APIs to real-time communication layers and polished web interfaces.",
    "My projects include AI video analytics, computer vision, full-stack platforms and practical web products. I'm currently continuing to strengthen my AI/ML and software-engineering skills while exploring internship and freelance opportunities."
  ],
  aboutPhotos: [
    { src: "/about/photo-1.jpg", alt: "Kavya Shaw smiling outdoors in a white shirt" },
    { src: "/about/photo-2.jpg", alt: "Kavya Shaw in traditional attire under a clear sky" },
    { src: "/about/photo-3.jpg", alt: "Kavya Shaw outdoor portrait" },
    { src: "/about/photo-4.jpg", alt: "Kavya Shaw wearing headphones" }
  ],
  availability: {
    status: "Available for freelance projects & internships",
    openFor: ["Freelance Web Development", "AI/ML Internships", "Software Engineering Roles", "Technical Collaborations"]
  },
  location: {
    city: "Kolkata",
    country: "India",
    display: "Kolkata, India",
    remote: "Available remotely worldwide"
  },
  contact: {
    email: "kavyashaw39@gmail.com",
    github: "https://github.com/kavya0704",
    linkedin: "https://www.linkedin.com/in/kavya-shaw-025b5a251/",
    resumeUrl: "/resume/Kavya_Shaw_Resume.pdf",
    phoneConfigurable: false // Phone kept private by default as instructed
  },
  internships: [
    {
      role: "Software Development Intern",
      company: "Solvrex Private Limited",
      location: "Jamshedpur, Jharkhand",
      period: "Dec 2026 – Feb 2027 (Current)",
      badge: "Internship",
      description:
        "Selected for Solvrex's FY2026 Internship Program — a structured, performance-based software development opportunity focused on practical engineering skills and real-world projects."
    }
  ],
  education: [
    {
      institution: "Supreme Knowledge Foundation Group of Institutions",
      degree: "B.Tech Computer Science",
      period: "3rd Year (Expected 2027)",
      badge: "In Progress",
      description: "Focusing on AI/ML foundations, algorithm design, computer vision, Python software architecture, and distributed systems."
    }
  ],
  certifications: [
    {
      title: "Artificial Intelligence Course",
      issuer: "IIT Hub Patna",
      badge: "Verified Certification",
      description: "Rigorous coursework covering machine learning mathematics, algorithmic modeling, deep learning architectures, and practical Python AI engineering."
    }
  ],
  hackathons: [
    {
      name: "Smart India Hackathon (SIH 2025/2026)",
      role: "Participant / Lead Prototype Developer",
      badge: "National Level",
      problemId: "SIH26187",
      theme: "Smart Automation (Ministry of Home Affairs)",
      description: "Engineered RAKSHA AI 2.0: an edge-first intelligent video analytics prototype for perimeter surveillance using existing CCTV infrastructure with YOLOv8, OpenCV, SQLite store-and-forward, and MQTT."
    },
    {
      name: "JIS Tech Hackathon",
      role: "Team Participant",
      badge: "Competitive Hackathon",
      description: "Collaborated under intense time constraints to design, prototype, and demonstrate end-to-end software solutions addressing real-world problem statements."
    }
  ],
  stats: [
    { label: "Based in", value: "Kolkata, India", detail: "Open to remote worldwide" },
    { label: "Education", value: "B.Tech Computer Science", detail: "Expected graduation 2027" },
    { label: "Core Focus", value: "AI + Web Engineering", detail: "Models, APIs & interfaces" },
    { label: "Hackathons", value: "SIH & JIS Tech", detail: "Prototyped under pressure" }
  ]
};
