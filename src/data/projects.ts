import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: "NovelNest",
    description: "I built a novel browsing platform with React and Django REST Framework, using JWT for authentication and routing readers based on their roles.",
    image: "/NovelNest.jpg",
    technologies: ["Django REST Framework", "React", "JWT", "Python", "JavaScript"],
    github: "https://github.com/Utchash007/NovelNest",
    live: "#",
    featured: true
  },
  {
    id: 2,
    title: "EngageAnalytics",
    description: "Our Learnathon 3.0 team built a platform that analyzes viewers’ emotional reactions to video ads to help advertisers assess their campaigns.",
    image: "/EngageAnalytics.jpg",
    technologies: ["React", "Tailwind CSS", "Django", "Vite", "Azure Storage", "PostgreSQL"],
    github: "https://github.com/Learnathon-By-Geeky-Solutions/h3cker",
    live: "https://h3cker.onrender.com/",
    featured: true
  },
  {
    id: 3,
    title: "American Sign Language Detection App",
    description: "I trained a convolutional neural network from scratch in Google Colab and built two ways to recognize signs, live video in Streamlit and still images in Gradio.",
    image: "/ASL.jpg",
    technologies: ["Python", "CNN", "TensorFlow", "Streamlit", "Gradio", "Computer Vision"],
    github: "https://github.com/Utchash007/American_Sign_Language_Detection_App",
    live: "#",
    featured: true
  },
  
  {
    id: 4,
    title: "Mobile Bank System",
    description: "For a database systems course, I built a JavaFX banking app with JDBC and MySQL. It supports creating, viewing, updating and deleting records and visualizing the data in charts.",
    image: "/Bank.jpg",
    technologies: ["Java", "JavaFX", "JDBC", "MySQL"],
    github: "https://github.com/Utchash007/Mobile_Banking_System_Desktop_App",
    live: "#",
    featured: true
  },
 
  
];
