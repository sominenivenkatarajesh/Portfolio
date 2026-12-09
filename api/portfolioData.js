const portfolioData = {
  name: "Somineni Venkata Rajesh",
  badge: "4TH YEAR B.TECH CSE • FULL-STACK & SOFTWARE DEVELOPER",
  title: "Full-Stack Developer & Software Engineer",
  tagline: "I engineer high-performance web applications and resilient systems with MERN Stack, Django, PHP, and Python. Final-year CSE student at LPU focused on building scalable, secure, and production-ready software.",
  valueProposition: "Building responsive, modern full-stack web applications and robust software systems with a strong foundation in JavaScript, Java, PHP, and Python.",
  about: {
    bio: "I am a 4th-year Computer Science & Engineering student at Lovely Professional University and an aspiring Full-Stack Web Developer. With hands-on expertise across MERN Stack, Django, PHP, and modern databases like MySQL and PostgreSQL, I specialize in building secure, user-centric web applications and scalable APIs.",
    focus: "Currently focused on full-stack web development, building clean RESTful APIs, securing architectures against vulnerabilities, and containerizing software with Docker.",
    profileImage: "/profile.jpg",
    quickFacts: [
      { label: "Academic Year", value: "4th Year B.Tech CSE" },
      { label: "Institution", value: "Lovely Professional University" },
      { label: "Target Role", value: "Full-Stack Web / Software Engineer" },
      { label: "Core Stack", value: "MERN Stack, Django, PHP, Python" },
      { label: "Databases & Tools", value: "MySQL, PostgreSQL, Docker, Git" },
      { label: "Availability", value: "Available for Software Dev Roles" }
    ],
    motto: "CLEAN_CODE // ROBUST_SECURITY // FULL_STACK_DEV"
  },
  skills: [
    {
      category: "Languages",
      icon: "Terminal",
      tag: "SYNTAX & FOUNDATIONS",
      desc: "Core programming languages, object-oriented software engineering principles, and backend logic.",
      items: [
        { name: "JavaScript", level: "Proficient", percentage: 92, desc: "Modern ES6+, Asynchronous programming, DOM APIs, and MERN stack logic" },
        { name: "Java", level: "Proficient", percentage: 88, desc: "Object-oriented programming, data structures, collections, and multi-threading" },
        { name: "PHP", level: "Proficient", percentage: 85, desc: "Server-side scripting, RBAC systems, relational MySQL modeling, and PHPMailer" },
        { name: "Python", level: "Proficient", percentage: 88, desc: "Django web framework, automation, algorithms, data processing, and REST APIs" }
      ]
    },
    {
      category: "Frameworks",
      icon: "Code",
      tag: "WEB & UI ECOSYSTEMS",
      desc: "Full-stack web frameworks, responsive layout architectures, and component-driven libraries.",
      items: [
        { name: "HTML and CSS", level: "Expert", percentage: 95, desc: "Semantic HTML5, CSS3, Flexbox, Grid, CSS animations & responsive design" },
        { name: "MERN Stack", level: "Proficient", percentage: 92, desc: "Full-stack development with MongoDB, Express.js, React.js, and Node.js" },
        { name: "Django", level: "Proficient", percentage: 86, desc: "Python framework, MTV architecture, ORM, RESTful APIs & admin dashboards" },
        { name: "Tailwind CSS", level: "Proficient", percentage: 90, desc: "Utility-first modern styling, responsive layouts & custom design systems" },
        { name: "React.js", level: "Proficient", percentage: 92, desc: "Component architecture, Hooks, Virtual DOM, and modern SPA interfaces" },
        { name: "Socket.IO", level: "Proficient", percentage: 88, desc: "Bi-directional real-time communication & WebRTC media streaming" }
      ]
    },
    {
      category: "Tools/Platforms",
      icon: "Cpu",
      tag: "DATABASES & DEVOPS PLATFORMS",
      desc: "Relational and cloud data stores, containerization workflows, and version control.",
      items: [
        { name: "MySQL", level: "Proficient", percentage: 88, desc: "Relational database modeling, complex joins, 8+ table schemas & indexing" },
        { name: "Salesforce", level: "Familiar", percentage: 76, desc: "Salesforce Certified AI Associate, CRM ecosystem & platform fundamentals" },
        { name: "PostgreSQL", level: "Proficient", percentage: 86, desc: "Advanced relational models, dynamic product variants & production queries" },
        { name: "Docker", level: "Proficient", percentage: 82, desc: "Containerizing full-stack applications, Dockerfile configurations & deployment" },
        { name: "Git", level: "Proficient", percentage: 90, desc: "Version control, branching workflows, PRs, and collaborative GitHub management" },
        { name: "AWS EC2", level: "Familiar", percentage: 78, desc: "Linux instance configuration, SSH keys & cloud hosting" }
      ]
    },
    {
      category: "Soft Skills",
      icon: "Sparkles",
      tag: "COLLABORATION & PROBLEM-SOLVING",
      desc: "Analytical reasoning, fast technical assimilation, cross-functional collaboration, and communication.",
      items: [
        { name: "Problem-Solving", level: "Expert", percentage: 95, desc: "LeetCode Data Navigator, algorithmic badges & debugging complex vulnerabilities" },
        { name: "Team Work", level: "Proficient", percentage: 92, desc: "Collaborative hackathon participation, code reviews & cross-functional coordination" },
        { name: "Communication", level: "Proficient", percentage: 90, desc: "Technical documentation, API specifications & clear stakeholder communication" },
        { name: "Quick Learning", level: "Expert", percentage: 95, desc: "Rapid adoption of new stacks from Django & PHP to MERN and AI models" },
        { name: "Adaptability", level: "Proficient", percentage: 92, desc: "Seamlessly pivoting across languages, platforms, and modern framework ecosystems" }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "ChatApp — Real-Time Messaging Platform (Chatly)",
      subtitle: "MERN Stack, Socket.IO & WebRTC Voice/Video Calling",
      category: "FULL-STACK / MERN",
      featured: true,
      description: "Built Chatly, a full-stack real-time messaging platform (MERN, Socket.io, Zustand) supporting 1:1/group chat, WebRTC voice/video calling, and synchronized music listening rooms. Hardened backend security by fixing 5 critical vulnerabilities exposed credentials, IDOR, and account enumeration through JWT auth, membership authorization, and ratelimiting. Delivered a premium responsive UI, crafting a custom design system with Framer Motion animations, Cloudinary image uploads, and consistent theming across all pages.",
      impact: "Hardened backend security against 5 critical vulnerabilities while delivering real-time WebRTC audio/video and synchronized listening rooms.",
      highlights: [
        "Built Chatly, a full-stack real-time messaging platform (MERN, Socket.io, Zustand) supporting 1:1/group chat, WebRTC voice/video calling, and synchronized music listening rooms.",
        "Hardened backend security by fixing 5 critical vulnerabilities exposed credentials, IDOR, and account enumeration through JWT auth, membership authorization, and ratelimiting.",
        "Delivered a premium responsive UI, crafting a custom design system with Framer Motion animations, Cloudinary image uploads, and consistent theming across all pages."
      ],
      tech: ["MERN Stack", "Socket.IO", "YouTube API", "JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/sominenivenkatarajesh/chatapp",
      live: "https://chatapp-kohl-six.vercel.app/",
      date: "Apr’ 26 – Jun’ 26"
    },
    {
      id: 2,
      title: "Find Style — Multi-Vendor E-Commerce Platform",
      subtitle: "Django (Python), PostgreSQL & RESTful APIs",
      category: "FULL-STACK / DJANGO",
      featured: true,
      description: "Architected a multi-vendor e-commerce platform featuring a dual-user ecosystem with personalized dashboards for storefront management, global inventory, and revenue tracking. Engineered complex business logic for dynamic product variants and multi-stage order tracking (Pending, Shipped, Delivered) with a secure, multi-method checkout process. Integrated RESTful APIs for real-time pin code validation, verified-purchase reviews, and automated email notifications to enhance the end-to-end user experience.",
      impact: "Engineered dynamic variant management, multi-stage order tracking, and automated email notifications with verified purchase reviews.",
      highlights: [
        "Architected a multi-vendor e-commerce platform featuring a dual-user ecosystem with personalized dashboards for storefront management, global inventory, and revenue tracking.",
        "Engineered complex business logic for dynamic product variants and multi-stage order tracking (Pending, Shipped, Delivered) with a secure, multi-method checkout process.",
        "Integrated RESTful APIs for real-time pin code validation, verified-purchase reviews, and automated email notifications to enhance the end-to-end user experience."
      ],
      tech: ["Django", "Python", "PostgreSQL", "HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/sominenivenkatarajesh/Find-Style",
      live: null,
      date: "Jan’ 26 – Feb’ 26"
    },
    {
      id: 3,
      title: "Employee Management System (EMS)",
      subtitle: "Full-Stack PHP, MySQL & Docker Containerization",
      category: "FULL-STACK / PHP",
      featured: true,
      description: "Developed a full-stack Employee Management System using PHP and MySQL with role-based access control (RBAC) for admin and employee login flows. Designed a relational database with 8+ interconnected tables (users, attendance, leaves, projects, payroll) and built modules for attendance tracking, leave approval workflows, and payroll management. Containerized the application using Docker and deployed it on Render, integrating PHPMailer for automated email notifications and audit logging for security tracking.",
      impact: "Engineered 8+ relational tables with role-based access control (RBAC), Docker containerization on Render, and automated email logging.",
      highlights: [
        "Developed a full-stack Employee Management System using PHP and MySQL with role-based access control (RBAC) for admin and employee login flows.",
        "Designed a relational database with 8+ interconnected tables (users, attendance, leaves, projects, payroll) and built modules for attendance tracking, leave approval workflows, and payroll management.",
        "Containerized the application using Docker and deployed it on Render, integrating PHPMailer for automated email notifications and audit logging for security tracking."
      ],
      tech: ["PHP", "MySQL", "Docker", "HTML5", "CSS3", "JavaScript", "Xampp"],
      github: "https://github.com/sominenivenkatarajesh/Employee-Management-System",
      live: "https://employeesmanagementsystem.infinityfreeapp.com/index.php",
      date: "Jan’ 26 – Feb’ 26"
    }
  ],
  internships: [],
  certifications: [
    {
      id: 1,
      title: "RAG with MongoDB",
      issuer: "MongoDB",
      date: "Jul’ 26",
      type: "Certification",
      description: "Mastered Retrieval-Augmented Generation (RAG) architectural patterns, vector search embeddings, semantic data indexing, and integrating Large Language Models with MongoDB Atlas Vector Search.",
      credentialUrl: "https://learn.mongodb.com"
    },
    {
      id: 2,
      title: "Gen AI NASSCOM",
      issuer: "SFJ / NASSCOM",
      date: "Feb’ 26",
      type: "Certification",
      description: "Comprehensive certification in Generative AI foundations, prompt engineering principles, foundation models, and AI-powered modern application development certified under NASSCOM & SFJ.",
      credentialUrl: "https://www.nasscom.in"
    },
    {
      id: 3,
      title: "NPTEL Cloud Computing",
      issuer: "NPTEL (SWAYAM)",
      date: "Apr’ 25",
      type: "Certification",
      description: "In-depth certification covering distributed cloud infrastructure, virtualization, hypervisors, cloud storage, container models, and security architectures through NPTEL.",
      credentialUrl: "https://nptel.ac.in"
    },
    {
      id: 4,
      title: "Salesforce Certified AI Associate",
      issuer: "Trailhead / Salesforce",
      date: "Dec’ 24",
      type: "Certification",
      description: "Officially certified on Salesforce AI fundamentals, Einstein AI capabilities, trustworthy AI principles, CRM data governance, and ethical AI implementation.",
      credentialUrl: "https://trailhead.salesforce.com"
    }
  ],
  achievements: [
    {
      id: 1,
      title: "LeetCode Data Navigator Badge",
      context: "LeetCode SQL & Database Problem Solving",
      date: "Apr’ 26",
      statHighlight: "DATA NAVIGATOR",
      description: "Earned the LeetCode Data Navigator Badge for SQL and database problem-solving, excelling in complex relational queries, joins, and window functions."
    },
    {
      id: 2,
      title: "Level 6 Gold Badge — Java & Python",
      context: "HackerRank Competitive Programming",
      date: "Oct’ 25",
      statHighlight: "LEVEL 6 GOLD BADGE",
      description: "Earned the highest Level 6 Gold Badge in both Java and Python on HackerRank, solving extensive algorithmic and object-oriented programming challenges."
    },
    {
      id: 3,
      title: "Code-a-Haunt Hackathon Finalist",
      context: "National Code-a-Haunt Hackathon",
      date: "Feb’ 24",
      statHighlight: "SHORTLISTED LEVEL-2",
      description: "Got shortlisted to Level-2 in the code-a-haunt national hackathon from a highly competitive pool of over 2,000+ developer participants."
    }
  ],
  education: [
    {
      id: 1,
      degree: "Bachelor of Technology - Computer Science and Engineering",
      institution: "Lovely Professional University",
      period: "Aug’ 23 - Present",
      grade: "CGPA: 6.55",
      location: "Punjab, India",
      details: "Core Coursework: Computer Science and Engineering, Full-Stack Web Development, Data Structures & Algorithms, Object-Oriented Programming (Java, Python), Relational Database Management Systems (MySQL, PostgreSQL), Operating Systems."
    },
    {
      id: 2,
      degree: "Intermediate",
      institution: "Narayana Junior College",
      period: "Apr’ 21 - Mar’ 23",
      grade: "Percentage: 87%",
      location: "Tirupathi, Andhra Pradesh",
      details: "Completed Higher Secondary Certificate with major coursework in Mathematics, Physics, and Chemistry (MPC)."
    },
    {
      id: 3,
      degree: "Matriculation (10th Grade)",
      institution: "Sri Chaitanya School",
      period: "Apr’ 20 - Mar’ 21",
      grade: "Percentage: 95%",
      location: "Tirupathi, Andhra Pradesh",
      details: "Secondary School Examination with high academic distinction of 95% across Mathematics, Science, and Social Studies."
    }
  ],
  contact: {
    email: "sominenivenkatarajesh@gmail.com",
    github: "https://github.com/sominenivenkatarajesh",
    linkedin: "https://www.linkedin.com/in/somineni-venkat-rajesh",
    whatsapp: "https://wa.me/916302759116",
    location: "India",
    availability: "Actively seeking entry-level software engineer & full-stack developer roles",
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
