/**
 * ============================================================================
 * BHANUSHREE G — CENTRAL PORTFOLIO DATA CONFIGURATION
 * Edit any education milestone, skill, project, achievement, or workshop here
 * without modifying the HTML layout or CSS styles.
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Bhanushree G",
    role: "Data Science Student | Software Developer Engineer",
    location: "Bengaluru, Karnataka, India",
    degree: "B.E. in Computer Science & Engineering (Data Science)",
    institution: "Nagarjuna College of Engineering and Technology",
    duration: "2024 – 2028",
    cgpa: "8.40+",
    email: "bhanushreeg.dev@gmail.com",
    socials: {
      linkedin: "https://www.linkedin.com/in/bhanugowda05",
      github: "https://github.com/BhanuGowda05/",
      leetcode: "https://leetcode.com/u/BhanugGowda05/",
      hackerrank: "https://www.hackerrank.com/profile/BhanuGowda05"
    }
  },

  /* --------------------------------------------------------------------------
     HERO IMPACT STATISTICS (Animated on scroll/load)
     -------------------------------------------------------------------------- */
  heroStats: [
    {
      value: "8.40",
      suffix: "+",
      decimals: 2,
      label: "Academic CGPA",
      sub: "B.E. CSE (Data Science)"
    },
    {
      value: "3",
      suffix: "+",
      decimals: 0,
      label: "Projects",
      sub: "Software & Data Science"
    },
    {
      value: "50",
      suffix: "+",
      decimals: 0,
      label: "LeetCode Problems",
      sub: "DSA & Problem Solving"
    },
    {
      value: "5-Star",
      suffix: "",
      isText: true,
      label: "HackerRank Rating",
      sub: "Problem Solving & Code"
    },
    {
      value: "SIH 2026",
      suffix: "",
      isText: true,
      label: "Internal Hackathon",
      sub: "Shortlisted for Final Selection"
    }
  ],

  /* --------------------------------------------------------------------------
     EDUCATION JOURNEY MILESTONES (5 Structured Stages)
     Actual institutions preserved from portfolio; editable year/score fields.
     -------------------------------------------------------------------------- */
  educationMilestones: [
    {
      id: "sslc",
      step: "01",
      stageTag: "SSLC / 10th Standard",
      institution: "BMV Education Trust",
      qualification: "SSLC (10th Standard)",
      years: "2021 – 2022",
      score: "94%",
      iconType: "book",
      summary: "Completed SSLC (10th Standard) with 94%, building disciplined study habits, early analytical confidence, structured lesson reading, typing fluency, and cultural participation in dance.",
      highlights: [
        "Secured 94% in SSLC (10th Standard) during 2021 – 2022",
        "Special interest in typing fluency and structured reading",
        "Active participation in cultural & co-curricular activities"
      ]
    },
    {
      id: "puc",
      step: "02",
      stageTag: "Higher Secondary / 12th",
      institution: "Kapilamma PU College",
      qualification: "PU Education (12th Standard)",
      years: "2022 – 2024",
      score: "88.13%",
      iconType: "award",
      summary: "Completed Pre-University (12th Standard) with 88.13%, strengthening quantitative reasoning, mathematics, and competitive entrance preparation.",
      highlights: [
        "Secured 88.13% in PU (12th Standard) during 2022 – 2024",
        "Achieved commendable performance in JEE Mains preparation",
        "Strengthened mathematical and analytical foundations for engineering"
      ]
    },
    {
      id: "ug",
      step: "03",
      stageTag: "Undergraduate Degree",
      institution: "Nagarjuna College of Engineering and Technology",
      qualification: "B.E. in Computer Science & Engineering (Data Science)",
      years: "2024 – 2028",
      score: "CGPA: 8.40+",
      iconType: "graduation",
      summary: "Pursuing undergraduate engineering specializing in Data Science, building strong fundamentals in core computer science, software development, and statistical thinking.",
      highlights: [
        "College: Nagarjuna College of Engineering and Technology",
        "Degree & Department: B.E. CSE (Data Science) · 2024 – 2028",
        "Cumulative GPA: 8.40+ with active coding & certification milestones"
      ]
    },
    {
      id: "current",
      step: "04",
      stageTag: "Current Academic Journey",
      institution: "CSE (Data Science) Core Track",
      qualification: "Algorithms, Systems & Data Science",
      years: "2024 – Present · Ongoing",
      score: "Active Progression",
      iconType: "code",
      summary: "Advancing through core Computer Science coursework while translating theory into practical code via Data Structures, DBMS, Computer Networks, and Data Science fundamentals.",
      highlights: [
        "Core subjects: Data Structures & Algorithms, OOP, DBMS, Computer Networks",
        "Daily algorithmic practice on LeetCode (50+ solved) & HackerRank (5-Star)",
        "Developing practical software & data-driven academic projects"
      ]
    },
    {
      id: "growth",
      step: "05",
      stageTag: "Additional Learning & Growth",
      institution: "Hackathons, Certifications & Workshops",
      qualification: "SIH 2026 · Industry Credentials · Self-Directed Tech",
      years: "Ongoing Technical Growth",
      score: "SIH 2026 Shortlisted + 7 Credentials",
      iconType: "sparkles",
      summary: "Extending classroom learning through team hackathons, industry certifications, technical workshops, and continuous hands-on experimentation.",
      highlights: [
        "SIH 2026: Internal Hackathon team (PIXEL_PREDATORS) shortlisted to submit problem statement for final SIH selection process",
        "Verified credentials across SIH 2026, CodeChef, Oracle, Red Hat, and Infosys Springboard",
        "Hands-on workshops & continuous learning in AI, Data Science & Software Engineering"
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     TECHNICAL SKILLS CATEGORIES (Editable)
     -------------------------------------------------------------------------- */
  skillsCategories: [
    {
      num: "01",
      id: "languages",
      title: "Programming Languages",
      icon: "terminal",
      items: [
        { name: "C", icon: "⚡" },
        { name: "Python", icon: "🐍" },
        { name: "Java", icon: "☕" },
        { name: "SQL", icon: "🗃️" }
      ]
    },
    {
      num: "02",
      id: "core-cs",
      title: "Core Computer Science",
      icon: "cpu",
      items: [
        { name: "Data Structures & Algorithms", icon: "🧩" },
        { name: "Object-Oriented Programming", icon: "🧱" },
        { name: "Computer Networks", icon: "🌐" },
        { name: "Database Management Systems", icon: "🗄️" }
      ]
    },
    {
      num: "03",
      id: "datascience-ai",
      title: "Data Science & AI",
      icon: "sparkles",
      items: [
        { name: "Data Analysis", icon: "📊" },
        { name: "Data Science Fundamentals", icon: "🔬" },
        { name: "Artificial Intelligence", icon: "🧠" },
        { name: "Data Visualization", icon: "📈" }
      ]
    },
    {
      num: "04",
      id: "databases",
      title: "Databases",
      icon: "database",
      items: [
        { name: "MySQL", icon: "🐬" }
      ]
    },
    {
      num: "05",
      id: "tools",
      title: "Tools & Development",
      icon: "wrench",
      items: [
        { name: "Full Stack Developer", icon: "🚀" },
        { name: "Git", icon: "🌿" },
        { name: "GitHub", icon: "🐙" },
        { name: "VS Code", icon: "💻" },
        { name: "Jupyter Notebook", icon: "📓" }
      ]
    },
    {
      num: "06",
      id: "professional",
      title: "Professional Skills",
      icon: "users",
      items: [
        { name: "Problem Solving", icon: "🎯" },
        { name: "Analytical Thinking", icon: "🔍" },
        { name: "Team Collaboration", icon: "🤝" },
        { name: "Communication", icon: "💬" },
        { name: "Continuous Learning", icon: "📚" }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     PROJECTS SHOWCASE (Actual GitHub Repositories — Auto-Synced in Browser)
     Live descriptions, languages, topics & deployment URLs load from GitHub
     when online; add custom screenshots or notes here anytime.
     -------------------------------------------------------------------------- */
  projects: [
    {
      number: "01",
      categoryKey: "application",
      categoryLabel: "GitHub Repository · Application",
      title: "BlinkIt",
      repoSlug: "BhanuGowda05/BlinkIt",
      icon: "🛒",
      status: "GitHub Repository",
      shortDescription: "GitHub project repository (BhanuGowda05/BlinkIt). Repository details and language breakdown sync directly from GitHub when viewed online.",
      technologies: [],
      image: "",
      githubUrl: "https://github.com/BhanuGowda05/BlinkIt",
      liveUrl: "",
      highlights: [
        "Hosted on GitHub at github.com/BhanuGowda05/BlinkIt",
        "Supports automatic sync of repository description, languages, and live deployment link"
      ]
    },
    {
      number: "02",
      categoryKey: "ai",
      categoryLabel: "AI · Digital Twin",
      title: "AeroGuard AI",
      repoSlug: "BhanuGowda05/AeroGuard-AI",
      icon: "✈️",
      status: "GitHub Repository",
      shortDescription: "AeroGuard AI – AI-Powered Digital Twin for Aero Engine Health Monitoring.",
      technologies: [],
      image: "",
      githubUrl: "https://github.com/BhanuGowda05/AeroGuard-AI",
      liveUrl: "",
      highlights: [
        "AI-Powered Digital Twin for Aero Engine Health Monitoring",
        "Hosted on GitHub at github.com/BhanuGowda05/AeroGuard-AI"
      ]
    },
    {
      number: "03",
      categoryKey: "security",
      categoryLabel: "AI · Data Protection",
      title: "PrivacyGuard AI",
      repoSlug: "BhanuGowda05/PrivacyGuard-AI",
      icon: "🛡️",
      status: "GitHub Repository",
      shortDescription: "Personal Data Protection and Sensitive Information Detection System.",
      technologies: [],
      image: "",
      githubUrl: "https://github.com/BhanuGowda05/PrivacyGuard-AI",
      liveUrl: "",
      highlights: [
        "Personal Data Protection and Sensitive Information Detection System",
        "Hosted on GitHub at github.com/BhanuGowda05/PrivacyGuard-AI"
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     SIH 2026 & CODING ACHIEVEMENTS (Editable Metadata)
     -------------------------------------------------------------------------- */
  sih2026: {
    badge: "Smart India Hackathon 2026",
    title: "Internal Hackathon Participation & Shortlisting",
    achievementStatement: "Participated in the Internal Smart India Hackathon (SIH) 2026. Our team was shortlisted to submit the problem statement for the final SIH selection process.",
    problemStatementTitle: "National Weather Big Data Analytics Platform",
    teamName: "PIXEL_PREDATORS",
    teamMembers: "Bhanushree G, Subham Kumar Singh, Biplab Mahapatra, Vinayak, Prince Kumar, Pallabi Mandal",
    image: "assets/certifications/sih-2026.webp",
    fallbackImage: "assets/certifications/sih-2026.jpg"
  }
};
