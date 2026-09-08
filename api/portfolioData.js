const portfolioData = {
  name: "Somineni Venkata Rajesh",
  badge: "4TH YEAR B.TECH CSE — FULL-STACK & SOFTWARE DEVELOPER",
  title: "Full-Stack Developer & Security-Minded Engineer",
  tagline: "I engineer high-performance web applications and resilient APIs with security baked in from day one. Final-year CSE student focused on shipping clean, scalable, and cloud-deployed software.",
  valueProposition: "Building responsive, modern full-stack web applications and robust software systems with a strong foundation in Java, Python, and cloud platforms.",
  about: {
    bio: "I am a 4th-year Computer Science & Engineering student and an aspiring Full-Stack Web Developer. Currently undergoing professional industry training, I have a strong foundation in developing interactive web applications using React.js, Node.js, and Express.js, alongside software programming in Python and Java.",
    focus: "Currently focused on full-stack web development, building clean RESTful APIs, mastering object-oriented principles, and deploying cloud-backed applications on AWS EC2 and exploring Salesforce platforms.",
    profileImage: "/profile.jpg",
    quickFacts: [
      { label: "Academic Year", value: "4th Year B.Tech CSE" },
      { label: "Current Status", value: "Fresher / Industry Training" },
      { label: "Target Role", value: "Full-Stack Web / Software Engineer" },
      { label: "Core Stack", value: "MERN Stack, Python, Java" },
      { label: "Cloud & Platforms", value: "AWS EC2, Salesforce, Git" },
      { label: "Availability", value: "Available for Entry Roles & Internships" }
    ],
    motto: "CLEAN_CODE // CONTINUOUS_LEARNING // FULL_STACK_DEV"
  },
  skills: [
    {
      category: "Frontend",
      icon: "Code",
      tag: "UI & CLIENT-SIDE",
      items: [
        { name: "React.js", level: "Proficient", percentage: 90, desc: "Single Page Apps, Hooks, Virtual DOM & State Management" },
        { name: "JavaScript (ES6+)", level: "Proficient", percentage: 90, desc: "Async/Await, Closures, DOM & Modern Web APIs" },
        { name: "HTML5 & CSS3", level: "Expert", percentage: 95, desc: "Semantic Markup, Flexbox, Grid & Responsive Layouts" },
        { name: "Tailwind CSS", level: "Proficient", percentage: 88, desc: "Utility-first modern styling & custom cyber themes" },
        { name: "Responsive UI Design", level: "Proficient", percentage: 92, desc: "Mobile-first, cross-browser compatible layouts" },
        { name: "Framer Motion", level: "Intermediate", percentage: 80, desc: "Smooth micro-interactions & entry animations" }
      ]
    },
    {
      category: "Backend",
      icon: "Server",
      tag: "APIS & LOGIC",
      items: [
        { name: "Node.js", level: "Proficient", percentage: 88, desc: "Event-driven architecture, NPM & asynchronous runtime" },
        { name: "Express.js", level: "Proficient", percentage: 88, desc: "RESTful API routing, middleware & error handling" },
        { name: "RESTful APIs", level: "Proficient", percentage: 90, desc: "CRUD endpoints, JSON payload serialization & status codes" },
        { name: "Python Scripting", level: "Proficient", percentage: 85, desc: "Backend data parsing, automation & API integrations" },
        { name: "Java Backend", level: "Proficient", percentage: 85, desc: "Object-oriented backend design & algorithmic logic" },
        { name: "JWT & Security", level: "Intermediate", percentage: 78, desc: "Token authentication, CORS & route protection" }
      ]
    },
    {
      category: "Database",
      icon: "Database",
      tag: "STORAGE & QUERIES",
      items: [
        { name: "MongoDB", level: "Proficient", percentage: 85, desc: "NoSQL document storage, schemas & Mongoose ORM" },
        { name: "MySQL", level: "Proficient", percentage: 85, desc: "Relational database modeling, joins & indexing" },
        { name: "Database Schema Design", level: "Intermediate", percentage: 80, desc: "ER diagrams, normalization & relational constraints" },
        { name: "CRUD Operations", level: "Proficient", percentage: 90, desc: "Efficient read/write queries & aggregation pipelines" },
        { name: "SQL Queries", level: "Proficient", percentage: 82, desc: "Structured data queries, indexing & table management" }
      ]
    },
    {
      category: "Languages",
      icon: "Terminal",
      tag: "SYNTAX & CORE",
      items: [
        { name: "Java", level: "Proficient", percentage: 88, desc: "Core OOP, Collections, Multi-threading & Data Structures" },
        { name: "Python", level: "Proficient", percentage: 86, desc: "Automation, algorithms, scripting & data processing" },
        { name: "JavaScript", level: "Proficient", percentage: 90, desc: "Modern ES6+, functional paradigms & event loops" },
        { name: "C / C++ Basics", level: "Intermediate", percentage: 75, desc: "Memory pointers, arrays & foundational algorithms" },
        { name: "SQL", level: "Proficient", percentage: 84, desc: "Relational queries, table definitions & transactions" }
      ]
    },
    {
      category: "Tools",
      icon: "Cpu",
      tag: "DEVOPS & WORKFLOW",
      items: [
        { name: "AWS EC2", level: "Familiar", percentage: 75, desc: "Linux instance configuration, SSH keys & cloud hosting" },
        { name: "Git & GitHub", level: "Proficient", percentage: 90, desc: "Branching, PRs, version control & remote collaboration" },
        { name: "Postman API Tool", level: "Proficient", percentage: 88, desc: "Endpoint testing, environment variables & documentation" },
        { name: "VS Code", level: "Expert", percentage: 95, desc: "Extensions, debugging, terminal workflow & linting" },
        { name: "Linux Basics", level: "Intermediate", percentage: 78, desc: "Bash commands, file permissions & SSH workflows" },
        { name: "Salesforce Platform", level: "Familiar", percentage: 70, desc: "Ecosystem overview, CRM objects & AI foundations" }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "Chatly — Real-Time Chat Platform",
      subtitle: "MERN Stack Real-Time Communication",
      category: "FULL-STACK / MERN",
      featured: true,
      description: "A full-featured real-time chat application built using React, Node.js, Express.js, and MongoDB with Socket.IO for instant two-way messaging across active chat rooms.",
      impact: "Seamless real-time message delivery, user authentication with JWT, and responsive UI for mobile and desktop screens.",
      highlights: [
        "Bi-directional instant messaging with Socket.IO rooms & active user connection tracking",
        "Secure user authentication with JWT tokens & encrypted MongoDB credentials",
        "Mobile-first responsive interface styled with Tailwind CSS & real-time notifications"
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Tailwind CSS"],
      github: "https://github.com/sominenivenkatarajesh/chatapp",
      live: "https://chatapp-kzdvart5r-sominenivenkatarajeshs-projects.vercel.app/login",
      date: "2025"
    },
    {
      id: 2,
      title: "Acdyon / Pulse Web Platform",
      subtitle: "Responsive Modern Web Application",
      category: "FRONTEND / REACT",
      featured: false,
      description: "A responsive modern SaaS landing and dashboard interface designed with modular React components, clean styling, and fluid interactive layouts.",
      impact: "Fast page load times, intuitive navigation, and clean reusable UI components.",
      highlights: [
        "Architected modular, reusable React components with clean local and global state",
        "Optimized asset pipelines and responsive layouts for 95+ Lighthouse performance",
        "Engineered smooth micro-interactions and high-conversion SaaS dashboard sections"
      ],
      tech: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
      github: "https://github.com/sominenivenkatarajesh",
      live: null,
      date: "2025"
    },
    {
      id: 3,
      title: "Employee Management System",
      subtitle: "Full-Stack Database Application",
      category: "WEB / DATABASE",
      featured: false,
      description: "An administrative web portal for managing employee records, departmental operations, and secure database CRUD transactions.",
      impact: "Streamlined employee data operations with structured MySQL database tables and authenticated access.",
      highlights: [
        "Implemented full administrative CRUD workflows with normalized relational MySQL tables",
        "Designed authenticated session handling and department record tracking",
        "Deployed functional production web application on InfinityFree cloud hosting"
      ],
      tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/sominenivenkatarajesh/Employee-Management-System",
      live: "https://employeesmanagementsystem.infinityfreeapp.com/index.php",
      date: "2024"
    },
    {
      id: 4,
      title: "Python Data Processing & Automation",
      subtitle: "Backend Automation Tool",
      category: "PYTHON / UTILITIES",
      featured: false,
      description: "Python automation scripts for data parsing, automated report formatting, and connecting to third-party REST APIs for structured output.",
      impact: "Eliminated repetitive manual data entry tasks with Python scripting and JSON parsing.",
      highlights: [
        "Automated extraction and formatting of large datasets from unstructured JSON and CSV files",
        "Integrated third-party RESTful APIs for real-time data ingestion and automated reporting",
        "Reduced manual processing time by over 80% with robust Python error handling"
      ],
      tech: ["Python", "REST APIs", "JSON", "Automation"],
      github: "https://github.com/sominenivenkatarajesh",
      live: null,
      date: "2024"
    },
    {
      id: 5,
      title: "AWS EC2 Cloud Hosted Web Service",
      subtitle: "Cloud Deployment & Hosting",
      category: "CLOUD / AWS",
      featured: false,
      description: "Configured and deployed a Node.js web server on an Amazon EC2 Linux instance with security groups, reverse proxy, and continuous uptime.",
      impact: "Hands-on implementation of cloud hosting, SSH server management, and web server configuration.",
      highlights: [
        "Provisioned Ubuntu Linux EC2 instance with custom VPC security group rules & SSH access",
        "Configured NGINX reverse proxy and PM2 process management for high availability",
        "Established Git deployment workflow for continuous zero-downtime server updates"
      ],
      tech: ["AWS EC2", "Node.js", "Linux", "NGINX", "Git"],
      github: "https://github.com/sominenivenkatarajesh",
      live: null,
      date: "2024"
    },
    {
      id: 6,
      title: "Java Object-Oriented Banking App",
      subtitle: "Core Java Application",
      category: "JAVA / OOP",
      featured: false,
      description: "A console-based object-oriented Java banking system implementing account management, transactional ledgers, exception handling, and file I/O.",
      impact: "Demonstrated deep understanding of core OOP principles, encapsulation, inheritance, and clean code structuring in Java.",
      highlights: [
        "Implemented robust OOP architecture with encapsulation, inheritance, and polymorphism",
        "Engineered transactional ledger processing with custom Java exception handling",
        "Integrated file I/O persistence for secure account records across user sessions"
      ],
      tech: ["Java", "OOP", "File I/O", "Data Structures"],
      github: "https://github.com/sominenivenkatarajesh",
      live: null,
      date: "2023"
    }
  ],
  internships: [
    {
      id: 1,
      title: "Full-Stack Web Development Training",
      subtitle: "SFJ Technologies • Hybrid",
      role: "Full-Stack Web Development Trainee",
      company: "SFJ Technologies",
      category: "FULL-STACK / MERN",
      featured: true,
      description: "Completed comprehensive training on building full-stack web applications with React.js, Node.js, Express.js, and MongoDB. Created RESTful APIs, connected databases, and built responsive frontend user interfaces.",
      impact: "Developed hands-on full-stack applications with authenticated REST APIs, CRUD database models, and responsive React UIs.",
      highlights: [
        "Constructed modular RESTful API endpoints with Express.js, MongoDB Atlas, and JWT authentication",
        "Built responsive single-page web applications utilizing React hooks, reusable components, and Tailwind CSS",
        "Conducted API testing and validation workflows with Postman collections and Git version control"
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Postman", "Git"],
      certificate: "https://www.nasscom.in",
      period: "Jun 2024 – Aug 2024",
      date: "2024",
      location: "Hybrid",
      status: "CERTIFIED"
    },
    {
      id: 2,
      title: "Cloud & Linux Infrastructure Training",
      subtitle: "EduSkills Academy • Remote",
      role: "Cloud & Programming Trainee",
      company: "EduSkills Academy",
      category: "CLOUD / DEVOPS",
      featured: false,
      description: "Underwent structured practical training on AWS cloud basics (EC2 instances), Linux operating system commands, and backend scripting using Python.",
      impact: "Provisioned and configured cloud compute instances, mastered Bash command line, and automated system tasks with Python.",
      highlights: [
        "Provisioned and managed AWS EC2 virtual machines, security groups, and key-pair SSH authentication",
        "Wrote automated Python utility scripts to parse server logs and execute automated cron routines",
        "Mastered core Linux system administration, file permissions, directory navigation, and package management"
      ],
      tech: ["AWS EC2", "Python", "Linux", "Git", "Bash"],
      certificate: "https://education.oracle.com",
      period: "Jan 2024 – Apr 2024",
      date: "2024",
      location: "Remote",
      status: "CERTIFIED"
    },
    {
      id: 3,
      title: "Web Development Training Intern",
      subtitle: "TechSolutions Labs • India",
      role: "Web Development Training Intern",
      company: "TechSolutions Labs",
      category: "FRONTEND / WEB",
      featured: false,
      description: "Learned hands-on frontend web development fundamentals, developing interactive UI components with JavaScript, HTML5, CSS3, and connecting external REST APIs.",
      impact: "Engineered responsive client interfaces and integrated third-party RESTful APIs for real-time web experiences.",
      highlights: [
        "Built dynamic UI components utilizing vanilla JavaScript (ES6+), DOM manipulation, and CSS Grid/Flexbox",
        "Integrated asynchronous fetch requests to consume third-party JSON REST APIs seamlessly",
        "Collaborated using Git version control and participated in code reviews and responsive design testing"
      ],
      tech: ["JavaScript", "HTML5", "CSS3", "Git", "REST APIs"],
      certificate: "https://www.linkedin.com",
      period: "Jun 2023 – Nov 2023",
      date: "2023",
      location: "India",
      status: "CERTIFIED"
    }
  ],
  certifications: [
    {
      id: 1,
      title: "NASSCOM GenAI Certification",
      issuer: "SFJ / NASSCOM",
      date: "Feb 2026",
      type: "Certification",
      description: "Generative AI concepts, prompt engineering principles, and AI-powered development tools.",
      credentialUrl: "https://www.nasscom.in"
    },
    {
      id: 2,
      title: "Oracle Data Platform Certified Associate",
      issuer: "Oracle University",
      date: "Apr 2026",
      type: "Certification",
      description: "Database management concepts, data ingestion workflows, and relational database handling.",
      credentialUrl: "https://education.oracle.com"
    },
    {
      id: 3,
      title: "Salesforce Certified AI Associate",
      issuer: "Trailhead / Salesforce",
      date: "Dec 2024",
      type: "Certification",
      description: "Salesforce ecosystem fundamentals, AI principles, and CRM data management.",
      credentialUrl: "https://trailhead.salesforce.com"
    }
  ],
  achievements: [
    {
      id: 1,
      title: "Hackathon Participant & Finalist",
      context: "University Level Hackathon 2024",
      date: "2024",
      statHighlight: "TOP FINALIST",
      description: "Collaborated with an engineering team to build a working web application prototype within 36 hours, presenting full-stack features and clean architecture."
    },
    {
      id: 2,
      title: "Problem Solving & Coding Badges",
      context: "HackerRank & LeetCode",
      date: "2024 – Present",
      statHighlight: "500+ CHALLENGES SOLVED",
      description: "Solved 500+ coding challenges in Java, Python, and JavaScript, building a strong base in arrays, strings, data structures, and algorithms."
    },
    {
      id: 3,
      title: "Active Open Source Contributor",
      context: "GitHub Repositories",
      date: "2023 – Present",
      statHighlight: "1,200+ COMMITS",
      description: "Consistently pushed code, built personal projects, and maintained repositories showcasing full-stack web and programming skills."
    },
    {
      id: 4,
      title: "Academic Distinction — 4th Year B.Tech",
      context: "Lovely Professional University",
      date: "2023 – Present",
      statHighlight: "8.5 CGPA",
      description: "Maintaining a consistent 8.5 CGPA across core Computer Science coursework including Data Structures, DBMS, Operating Systems, and Web Technologies."
    }
  ],
  education: [
    {
      id: 1,
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Lovely Professional University",
      period: "2023 – 2027 (Currently in 4th Year)",
      grade: "CGPA: 8.5 / 10",
      location: "Punjab, India",
      details: "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming (Java/Python), Database Management Systems (MySQL/MongoDB), Web Technologies, Operating Systems, Computer Networks."
    },
    {
      id: 2,
      degree: "Senior Secondary (12th Grade) — MPC",
      institution: "Narayana Junior College",
      period: "2021 – 2023",
      grade: "Percentage: 95.2%",
      location: "India",
      details: "Major: Mathematics, Physics, Chemistry, and Computer Science fundamentals with high distinction."
    },
    {
      id: 3,
      degree: "Secondary School Certificate (10th Grade)",
      institution: "Sri Chaitanya Techno School",
      period: "2020 – 2021",
      grade: "GPA: 10.0 / 10.0",
      location: "India",
      details: "State Board Top Performer with Gold Medal honors in Science and Mathematics."
    }
  ],
  contact: {
    email: "sominenivenkatarajesh@gmail.com",
    github: "https://github.com/sominenivenkatarajesh",
    linkedin: "https://www.linkedin.com/in/somineni-venkat-rajesh",
    whatsapp: "https://wa.me/916302759116",
    location: "India",
    availability: "Actively seeking entry-level software engineer roles, graduate trainee positions & internships",
    phone: "+91 6302759116"
  }
};

function parseDate(dateStr) {
  if (!dateStr) return new Date(0);
  if (dateStr.includes('–') || dateStr.includes('-')) {
    let parts = dateStr.split(/[–-]/);
    dateStr = parts[1].trim();
    if (dateStr.toLowerCase() === 'present') return new Date();
  }
  if (/^\d{4}$/.test(dateStr)) return new Date(dateStr, 0, 1);
  let match = dateStr.match(/([a-zA-Z]+)[’']?\s*(\d+)/);
  if (match) {
    let year = parseInt(match[2], 10);
    year = year < 100 ? 2000 + year : year;
    const monthMap = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };
    let month = monthMap[match[1].substring(0,3).toLowerCase()];
    if (month !== undefined) return new Date(year, month, 1);
  }
  return new Date(0);
}

module.exports = { portfolioData, parseDate };
