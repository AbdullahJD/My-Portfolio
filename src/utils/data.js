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
            {skill: "CSS3 (Sass/SCSS", percentage: "90%"},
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
        title: "Senior Frontend Developer at Tech Innovators",
        date: "January 2022 - Present",
        responsibilities: [
            "Led a team of frontend developers in the redesign of the company's flagship product, resulting in a 30% increase in user engagement.",
            "Implemented advanced CSS animations and transitions to enhance the overall user experience.",
            "Collaborated with UX/UI designers to translate wireframes and mockups into responsive and interactive web interfaces.",
            "Introduced and integrated Vue.js into the tech stack, improving code maintainability and development efficiency."
        ],
    },
    {
        title: "Junior Web Developer at Digital Solution",
        date: "June 2021 - December 2021",
        responsibilities: [
            "Developed and maintained client websites, ensuring high-quality standards and timely project delivery.",
            "Implemented SEO best practices, leading to a 25% increase in organic search traffic for key clients.",
            "Worked closely with the design team to create pixel-perfect, cross-browser-compatible web pages.",
            "Conducted code reviews and mentored junior developers in adopting best coding practices."
        ],
    },
    {
        title: "Frontend Intern at Web Studio",
        date: "May 2019 - August 2019",
        responsibilities: [
            "Assisted in the development of a new e-commerce platform, contributing to the implementation of frontend features.",
            "Conducted performance optimization tasks, resulting in a 15% improvement in page load times.",
            "Participated in daily stand-up meetings and collaborated with senior developers to troubleshoot and resolve issues.",
            "Gained hands-on experience with version control systems, specifically Git, in a collaborative development environment."
        ],
    }
];