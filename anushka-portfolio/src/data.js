const GH = "https://github.com/anushkalimbachiya";
export const LINKS = {
  github: GH,
  linkedin: "https://www.linkedin.com/in/anushka-limbachiya",
  email: "anushkalimbachiya.30@gmail.com",
  eljsLive: "https://employee-leave-management-system-eight.vercel.app",
};
// Opens the matching repository on her GitHub profile (profile filter by repo name).
const repo = (q) => `${GH}?tab=repositories&q=${encodeURIComponent(q)}`;

export const nav = ["About", "Skills", "Work", "Experience", "Education", "Contact"];

export const terminal = [
  { cmd: "whoami", out: ["Anushka Limbachiya"] },
  { cmd: "cat focus.txt", out: ["Python development", "Full-stack applications", "Machine learning"] },
  { cmd: "ls projects/", out: ["GreenCart · Horolog · ELMS"] },
  { cmd: "contact --init", out: ["ready to build something useful"] },
];

export const strip = ["Python", "React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs", "Machine Learning", "Git & GitHub", "Responsive Design"];

export const about = [
  "I am an aspiring software developer with an interest in Python development, full-stack applications, machine learning and building practical digital solutions.",
  "My work spans the full stack: building React frontends, wiring up Node.js and Express APIs, and shaping MongoDB data into features people actually use.",
];

export const skills = [
  { name: "Programming", items: ["Python", "React.js", "Node.js", "Express.js"] },
  { name: "Frontend", items: ["Node.js", "Express.js"] },
  { name: "Backend", items: ["MongoDB", "Tailwind CSS"] },
  { name: "Database", items: ["REST APIs", "Machine Learning"] },
  { name: "AI/ML", items: ["Git & GitHub", "Responsive Design"] },
  { name: "Tools", items: [] },
];

export const work = {
  heading: "Selected work.",
  projects: [
    {
      name: "GreenCart",
      desc: "Full-stack grocery e-commerce platform with customer shopping workflows, cart and address management, online/COD checkout, and a seller management dashboard.",
      tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Stripe", "Cloudinary", "JWT"],
      features: [
        "Browse grocery categories, view product details, and manage cart quantities",
        "Delivery address management, Cash on Delivery & Stripe checkout, and order tracking",
        "Seller portal with JWT auth, Cloudinary image uploads, stock toggles, and order updates",
      ],
      githubUrl: "https://github.com/anushkalimbachiya/greencart",
      liveUrl: "https://green-cart-anushka30.vercel.app/",
    },
    {
      name: "Horolog Watch Finder",
      desc: "Full-stack timepiece discovery and e-commerce platform with multi-brand filtering, side-by-side watch comparison, guided recommendations, and role-based order management.",
      tech: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "JWT"],
      features: [
        "Multi-brand catalog with grid/list views, side-by-side comparison, and Watch Advisor",
        "Guest browsing or buyer accounts with shortlist drawer, promo codes, and multi-step checkout",
        "Role-based Admin/Seller inventory management and order tracking with delivery OTPs",
      ],
      githubUrl: "https://github.com/anushkalimbachiya/horolog-watch-finder",
      liveUrl: "https://horolog-watch-finder.vercel.app",
    },
    {
      name: "Employee Leave Management System (ELMS)",
      desc: "Full-stack role-based leave management platform enabling employees to submit and track leave requests while managers review, approve, or reject team applications.",
      tech: ["React", "Vite", "React Router", "Axios", "Django", "Django REST Framework", "PostgreSQL", "SimpleJWT", "Swagger", "Docker"],
      features: [
        "Role-based JWT auth (SimpleJWT) with Axios auto-refresh, protected routes, and Employee/Manager accounts",
        "Employee dashboard tracking 20-day annual balance, leave history, cancellations, and date/overlap validation",
        "Manager team dashboard with search/status filters, approve/reject decisions, Swagger API docs, and Docker",
      ],
      githubUrl: "https://github.com/anushkalimbachiya/employee-leave-management-system",
      liveUrl: "https://employee-leave-management-system-eight.vercel.app",
    },
  ],
};

export const github = {
  intro: "A live window into the public work I am shaping and sharing on GitHub.",
  repos: [
    { name: "Anushkalimbachiya Portfolio", desc: "My personal developer portfolio website", tag: "Open source", url: repo("portfolio") },
    { name: "Horolog Watch Finder", desc: "A public project by Anushka Limbachiya.", tag: "JavaScript", url: repo("horolog") },
    { name: "Greencart", desc: "Full-stack GreenCart grocery e-commerce application built with React, Node.js, Express, MongoDB, and Tailwind CSS.", tag: "JavaScript", url: repo("greencart") },
    { name: "Employee Leave Management System", desc: "A public project by Anushka Limbachiya.", tag: "Python", url: repo("leave") },
  ],
};

export const experience = [
  { type: "1-Year Paid Internship", role: "Python Development Intern", org: "Stacknext (Next Gen Technology)", desc: "Python development, data handling, scripting, debugging and deployment." },
  { type: "Internship", role: "Software Development Intern", org: "Cognifyz Technologies", desc: "Professional software development experience." },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", org: "Gujarat Technological University (GTU)", year: "2026" },
  { degree: "Bachelor of Computer Applications (BCA)", org: "Gujarat University", year: "2024" },
];
