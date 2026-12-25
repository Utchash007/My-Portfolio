import type { Experience, Education, SkillCategory } from '../types';

export const skills: SkillCategory[] = [
  {
    label: 'Backend',
    items: [
      { name: '.NET', href: 'https://dotnet.microsoft.com/en-us/apps/aspnet' },
      { name: 'Python', href: 'https://www.python.org' },
      { name: 'Django', href: 'https://www.djangoproject.com' },
      { name: 'FastAPI', href: 'https://fastapi.tiangolo.com' },
      { name: 'Flask', href: 'https://flask.palletsprojects.com' },
      { name: 'Streamlit', href: 'https://streamlit.io' },
      { name: 'GraphQL', href: 'https://graphql.org' },
      { name: 'C#' },
      { name: 'ASP.NET Core' },
      { name: 'Node.js' },
      { name: 'Express.js' },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'JavaScript', href: 'https://www.javascript.com' },
      { name: 'HTML5', href: 'https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5' },
      { name: 'CSS3', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { name: 'React', href: 'https://react.dev' },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com' },
      { name: 'TypeScript' },
      { name: 'Next.js' },
      { name: 'Bootstrap' },
    ],
  },
  {
    label: 'Machine learning',
    items: [
      { name: 'PyTorch', href: 'https://pytorch.org' },
      { name: 'Jupyter', href: 'https://jupyter.org' },
      { name: 'TensorFlow', href: 'https://www.tensorflow.org' },
      { name: 'OpenCV', href: 'https://opencv.org' },
      { name: 'NumPy', href: 'https://numpy.org' },
      { name: 'Pandas', href: 'https://pandas.pydata.org' },
      { name: 'Google Colab', href: 'https://colab.research.google.com' },
      { name: 'MediaPipe', href: 'https://mediapipe.dev' },
      { name: 'MLflow', href: 'https://mlflow.org' },
      { name: 'Scikit-learn' },
      { name: 'Matplotlib' },
      { name: 'Computer Vision' },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'MySQL', href: 'https://www.mysql.com' },
      { name: 'PostgreSQL', href: 'https://www.postgresql.org' },
      { name: 'MongoDB', href: 'https://www.mongodb.com' },
      { name: 'SQLite', href: 'https://www.sqlite.org' },
      { name: 'Supabase', href: 'https://supabase.com' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'PythonAnywhere', href: 'https://www.pythonanywhere.com' },
      { name: 'Git', href: 'https://git-scm.com' },
      { name: 'GitHub', href: 'https://github.com' },
      { name: 'GitKraken', href: 'https://www.gitkraken.com' },
      { name: 'Docker', href: 'https://www.docker.com' },
      { name: 'Ubuntu', href: 'https://ubuntu.com' },
      { name: 'VS Code Insiders', href: 'https://code.visualstudio.com/insiders/' },
      { name: 'Linux' },
      { name: 'VS Code' },
      { name: 'Figma' },
      { name: 'Postman' },
    ],
  },
];

export const experience: Experience[] = [
  {
    company: "DataSoft Systems Bangladesh Limited",
    position: "Intern",
    duration: "Dec 2024 - Jan 2025",
    description: "Developed a machine learning-based system to detect and extract structured data from PDF documents, integrating the model into a backend built with Django. Utilized MLflow to manage the machine learning lifecycle, including experiment tracking, parameter logging, and model versioning. Designed and implemented a user-friendly React front-end to streamline manual PDF data processing.",
    technologies: ["Python", "Django", "React", "MLflow", "Machine Learning", "PDF Processing"]
  },
  {
    company: "Learnathon 3.0 (Virtual Internship Program)",
    position: "Intern",
    duration: "Jan 2025 - Apr 2025",
    description: "Contributed to the development of full-stack web applications using React, Django, and Django REST Framework (DRF) in a collaborative team environment. Implemented GitHub Actions for CI/CD to automate testing and deployment workflows. Enhanced skills in backend API development, frontend integration, and team-based version control with Git.",
    technologies: ["React", "Django", "Django REST Framework", "GitHub Actions", "CI/CD", "Git"]
  },
  {
    company: "Softifybd Limited",
    position: "Software Engineer",
    duration: "Nov 2025 - Sep 2026",
    description: "Contributed to ISPDigital, an ISP management and billing ERP system using C#, ASP.NET Core, MVC, and WebAPI. Diagnosed and resolved production issues reported by support teams, improving system stability and reliability across live deployments. Refactored controller-level business logic into a dedicated service layer, reducing duplication and improving maintainability.",
    technologies: ["C#", "ASP.NET Core", "MVC", "WebAPI", "ERP"]
  },
  {
    company: "Room24.com (FomsTravel)",
    position: "Associate Software Engineer, Full-Stack (.NET / Angular)",
    duration: "Dec 2026 - Present",
    description: "Build and maintain features for Room24.com, FomsTravel.de, and OmniDesk, a back-office and car management system. Develop REST APIs with ASP.NET Core and C#, build Angular interfaces with TypeScript, and design tables and optimize queries in SQL Server. Integrate hotel and flight supplier APIs, payment services, and email providers. Write tests, review code, resolve production issues, and work with QA on CI/CD releases.",
    technologies: ["C#", "ASP.NET Core", "Angular", "TypeScript", "SQL Server", "REST APIs", "CI/CD"]
  }
];

export const voluntaryExperience: Experience[] = [
  {
    company: "BUP Infotech Club",
    position: "Head of Competitive Programming",
    duration: "Mar 2024 - Aug 2025",
    description: "Supervised training for juniors in algorithmic problem solving. Organized and hosted weekly programming contests. Led the club's competitive programming initiatives and mentored students in data structures and algorithms.",
    technologies: ["C++", "C", "Problem Solving", "Algorithms", "Data Structures", "Teaching"]
  }
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Information & Communication Engineering",
    institution: "Bangladesh University of Professionals (BUP)",
    duration: "2021 - 2025",
    description: "I studied software engineering, machine learning and communication systems while competing in programming contests.",
    grade: "3.59"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Science Group",
    duration: "Completed",
    description: "Completed higher secondary education in Science group with focus on Mathematics, Physics, and Chemistry, building strong analytical and problem-solving foundations for engineering studies."
  }
];
