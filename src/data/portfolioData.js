export const personalInfo = {
    name: "Saurabh Prajapati",
    firstName: "Saurabh",
    lastName: "Prajapati",
    roles: [
        "MERN Stack Developer",
        "Full Stack Developer",
        "Frontend Developer",
    ],
    tagline: "Building digital experiences that matter.",
    bio: "I am a passionate Fresher Full Stack Developer from Mumbai, Maharashtra. I love building modern, responsive web applications using the MERN stack. Always eager to learn new technologies and create impactful digital solutions.",
    location: "Mumbai, Maharashtra",
    email: "saurabhprajapati7756@gmail.com",
    phone: "+91 7709442247",
    github: "https://github.com/Saurabh-24-SP",
    linkedin: "https://www.linkedin.com/in/hsaurabh-prajapati-73a6912b8/",
    instagram: "https://www.instagram.com/saurabh_24_dnd/",
    profileImage: "/Saurabh.jpg",
    resumeUrl: "/resume.pdf",
    availability: "Open to All",
    experience: "Fresher",
};

export const skills = [
    { id: 1, name: "React.js", icon: "⚛️", level: 85, category: "Frontend" },
    { id: 2, name: "Node.js", icon: "🟢", level: 80, category: "Backend" },
    { id: 3, name: "MongoDB", icon: "🍃", level: 75, category: "Database" },
    { id: 4, name: "Express.js", icon: "⚡", level: 78, category: "Backend" },
    { id: 5, name: "JavaScript", icon: "🌐", level: 88, category: "Frontend" },
    { id: 6, name: "TypeScript", icon: "🔷", level: 75, category: "Frontend" },
    { id: 7, name: "HTML & CSS", icon: "🎨", level: 92, category: "Frontend" },
    { id: 8, name: "Tailwind CSS", icon: "💨", level: 85, category: "Frontend" },
    { id: 9, name: "Git/GitHub", icon: "🔧", level: 80, category: "Tools" },
    { id: 10, name: "REST APIs", icon: "🔗", level: 78, category: "Backend" },
];

export const projects = [
    {
        id: 1,
        title: "FitPro — Fitness Tracker & Gym Management",
        desc: "A modern gym management system featuring separate admin and member dashboards, workout and diet planning, real-time fitness tracking, and secure JWT-based authentication.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
        highlights: [
            "Separate Admin & Member dashboards",
            "Workout and diet planning module",
            "Real-time fitness progress tracking",
            "Secure JWT-based authentication",
            "Fully responsive across all devices",
        ],
        image: "/FitPro.png",
        live: "https://fit-pro-psi.vercel.app",
        github: "https://github.com/Saurabh-24-SP/FitPro",
        status: "completed",
        featured: true,
    },
    {
        id: 2,
        title: "TalentTrade — AI Powered Skill Swap Platform",
        desc: "A MERN-based platform where users exchange skills using time as currency instead of money. Features AI-powered skill matching via Groq AI for intelligent session recommendations.",
        tags: ["MongoDB", "Express", "React", "Node.js", "Groq AI"],
        highlights: [
            "Time-based currency system for skill exchange",
            "AI-powered skill matching using Groq AI",
            "Real-time session scheduling",
            "User profiles with skill ratings",
            "Secure authentication with JWT",
        ],
        image: "/TalentTradeAI.png",
        live: "https://talenttrade.saurabhtech.in/",
        github: "https://github.com/Saurabh-24-SP/TalentTrade",
        status: "completed",
        featured: true,
    },
];

export const education = [
    {
        id: 1,
        degree: "MCA — Master of Computer Applications",
        school: "St. Andrews Institute of Technology and Management, Gurugram",
        field: "Computer Applications",
        startYear: "2024",
        endYear: "2026",
        grade: "Pursuing",
        status: "Current",
        board: "",
        desc: "Currently pursuing MCA with focus on Advanced Web Development, Cloud Computing and Software Engineering.",
    },
    {
        id: 2,
        degree: "BCA — Bachelor of Computer Applications",
        school: "Veer Bahadur Singh Purvanchal University",
        field: "Computer Applications",
        startYear: "2021",
        endYear: "2024",
        grade: "71%",
        status: "Completed",
        board: "",
        desc: "Studied Web Development, Data Structures, Algorithms, Database Management and Software Engineering.",
    },
    {
        id: 3,
        degree: "HSC — Higher Secondary Certificate",
        school: "RP Wagh Junior College",
        field: "Science",
        startYear: "2019",
        endYear: "2021",
        grade: "76.33%",
        status: "Completed",
        board: "Maharashtra State Board (MSBSHSE)",
        desc: "",
    },
    {
        id: 4,
        degree: "SSC — Secondary School Certificate",
        school: "JSS English High School",
        field: "General",
        startYear: "2018",
        endYear: "2019",
        grade: "60.80%",
        status: "Completed",
        board: "Maharashtra State Board (MSBSHSE)",
        desc: "",
    },
];

// image: add certificate screenshot path to show on card & in modal
// Example: image: "/assets/certificates/cert1.jpg"
// Place image files in the public/assets/certificates/ folder
export const certificates = [
    { id: 1, name: "Data Analytics", issuer: "Kreativan Technologies", year: "November 2024", link: "https://drive.google.com/file/d/1-MebE8hlVYv7fYXaBxA1vxBayuPPei1R/view", image: "/DA.png" },
    { id: 2, name: "Java Programming And DSA", issuer: "Kreativan Technologies", year: "September 2024", link: "https://drive.google.com/file/d/1E565-aMM-abdkR3FDA4i4o3wTIuX_KQA/view", image: "/JAVA.png" },
    { id: 3, name: "Web Development", issuer: "IBM", year: "July 2024", link: "https://drive.google.com/file/d/13r80nqIxFCSFhydW4VLVlZ3LuRyTaPR7/view", image: "/IBM.png" },
    { id: 4, name: "Certificat of Appreciation ", issuer: "St.Andrew's Institute of Technology and Management", year: "April 2025", link: "https://drive.google.com/file/d/1q9GTNnSNf6anPmFiaJVxe4dd6F8NuxRI/view", image: "/CA.png" },
];

export const blogs = [];