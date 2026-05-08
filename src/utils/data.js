import frontendIcon from "../assets/frontend.png";
import backendIcon from "../assets/backend.png";
import toolsIcon from "../assets/tools.png";
import softSkillsIcon from "../assets/soft-skills.png";

export const SKILLS = [
    {
        title: "Frontend",
        icon: frontendIcon,
        skills: [
            {skill: "HTML5", percentage: "80%"},
            {skill: "CSS3 (SASS/SCSS)", percentage: "90%"},
            {skill: "JavaScript", percentage: "75%"},
            {skill: "React.js", percentage: "80%"},
        ],
    },
    {
        title: "Backend",
        icon: backendIcon,
        skills: [
            {skill: "Node.js", percentage: "85%"},
            {skill: "Laravel", percentage: "95%"},
            {skill: "Express.js", percentage: "60%"},
            {skill: "SQL", percentage: "80%"},
        ],
    },
    {
        title: "Tools & Platforms",
        icon: toolsIcon,
        skills: [
            {skill: "Git & GitHub", percentage: "85%"},
            {skill: "Visual Studio Code", percentage: "80%"},
            {skill: "AWS", percentage: "75%"},
            {skill: "Webpack", percentage: "60%"},
            {skill: "Jenkins", percentage: "75%"},
            {skill: "Resposive Design", percentage: "70%"},
        ],
    },
    
    {
        title: "Soft Skills",
        icon: softSkillsIcon,
        skills: [
            {skill: "Collaboration", percentage: "80%"},
            {skill: "Communication", percentage: "90%"},
            {skill: "Problem Solving", percentage: "85%"},
            {skill: "Teamwork", percentage: "95%"},
            {skill: "Attention to Detail", percentage: "75%"},
        ],
    },
]; 

export const WORK_EXPERIENCE = [
    {
        title: "Full Stack Developer at Tech Innovators",
        date: "January 2023 - Present",
        responsibilities: [
            "Developed and maintained full-stack web applications using React.js and Laravel, delivering scalable and high-performance solutions.",
            "Built dynamic and interactive user interfaces using React.js and integrated them with backend services powered by Laravel.",
            "Designed and implemented RESTful APIs using Laravel to support frontend functionality and third-party integrations.",
            "Managed and optimized MySQL databases, improving query performance and data handling efficiency.",
            "Implemented authentication and authorization systems using Laravel (Sanctum/Passport).",
            "Enhanced application performance by applying caching strategies and code optimization techniques.",
        ],
    },
    {
        title: "Web Developer at Digital Solution",
        date: "June 2022 - December 2022",
        responsibilities: [
            "Developed responsive and dynamic web applications using React.js for the frontend and Laravel for the backend.",
            "Built secure API endpoints using Laravel and integrated them with frontend applications.",
            "Improved user experience by creating fast and responsive interfaces using React.",
            "Worked with MySQL databases to efficiently manage and retrieve application data.",
            "Optimized websites for SEO and overall performance."
        ],
    },
    {
        title: "Frontend Intern at Web Studio",
        date: "May 2021 - August 2021",
        responsibilities: [
            "Developed responsive user interfaces using HTML, CSS, and JavaScript, ensuring cross-browser compatibility.",
            "Built reusable UI components using React.js, improving development efficiency and code organization.",
            "Collaborated with backend developers to integrate RESTful APIs into frontend applications.",
            "Optimized website performance by reducing load times and improving rendering efficiency.",
            "Participated in code reviews and followed best practices for clean and maintainable code.",
            "Used Git for version control and collaborated within a team-based development environment."
        ],
    }
];

export const PROJECTS = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A personal portfolio built with React.",
    image: "/projects/portfolio.png",
    link: "#"
  },
  {
    id: 2,
    title: "E-commerce App",
    description: "Simple online store UI using React.",
    image: "/projects/ecommerce.png",
    link: "#"
  },
  {
    id: 3,
    title: "Landing Page",
    description: "Modern responsive landing page design.",
    image: "/projects/landing.png",
    link: "#"
  }
];