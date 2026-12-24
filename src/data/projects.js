/**
 * Featured projects data.
 * Notes:
 * - Replace `image` with actual project screenshot paths under /images/projects/ when available.
 * - Replace `repoUrl` with exact repository URLs once published on GitHub.
 * - Never invent live URLs, accuracy metrics, or unverified features.
 */
export const projects = [
  {
    id: 'hospital-appointment-booking',
    title: 'Hospital Appointment Booking Website',
    category: 'Web Development',
    status: 'Academic Project',
    shortDescription:
      'A hospital appointment booking web application designed to help patients find doctors, explore departments, and manage appointment requests.',
    fullDescription:
      'A full-stack academic web project built using HTML5, CSS3, JavaScript, PHP, and MySQL. The application concept centers on streamlining the interaction between patients and doctors through structured department browsing and organized appointment scheduling.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    visualType: 'hospital',
    visualCaption: 'Conceptual illustration — replace with actual project screenshot when available',
    image: null, // e.g. '/images/projects/hospital-booking.png'
    scopeLabel: 'Project Scope / Planned & Core Modules',
    highlights: [
      'Patient registration and login flow design',
      'Doctor search and department filtering structure',
      'Appointment booking and request tracking workflow',
      'Doctor dashboard and patient appointment management views',
    ],
    disclaimer:
      'Listed modules reflect the project specification and academic scope. Actual screenshot and repository link will be added once prepared.',
    repoUrl: 'https://github.com/krishahirpara',
    repoLabel: 'GitHub Profile',
    isRepoExact: false,
    liveUrl: null,
  },
  {
    id: 'exam-score-prediction',
    title: 'Exam Score Prediction',
    category: 'Data Analytics & ML',
    status: 'Data Analysis Project',
    shortDescription:
      'A machine learning and data analysis project examining student performance data and exploring relationships between study variables and exam scores.',
    fullDescription:
      'An exploratory data analysis and predictive modeling project working with a dataset of approximately 20,000 rows. Using Python, Pandas, NumPy, and Scikit-learn, the workflow focuses on inspecting raw data, preprocessing inputs, and applying Linear Regression to explore score prediction.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Linear Regression'],
    visualType: 'analytics',
    visualCaption: 'Conceptual illustration — not actual model output or chart',
    image: null,
    scopeLabel: 'Workflow Highlights',
    highlights: [
      'Worked with a student performance dataset of approximately 20,000 rows',
      'Performed data exploration and structured preprocessing',
      'Conducted exploratory analysis on relationships between variables and exam scores',
      'Applied Linear Regression using Scikit-learn for score prediction exploration',
    ],
    disclaimer:
      'Presented as an analytical and learning project. Evaluation metrics and notebooks can be added when the repository is published.',
    repoUrl: 'https://github.com/krishahirpara',
    repoLabel: 'GitHub Profile',
    isRepoExact: false,
    liveUrl: null,
  },
  {
    id: 'bank-locker-management',
    title: 'Bank Locker Management System',
    category: 'Web Development',
    status: 'Academic Project',
    shortDescription:
      'A web-based academic project focused on organizing and managing bank locker-related information and records.',
    fullDescription:
      'Developed as a structured web-based academic project using PHP, MySQL, HTML, CSS, and JavaScript. It focuses on practicing database-backed information management and clean web interfaces for bank locker records and operations.',
    tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    visualType: 'bank',
    visualCaption: 'Conceptual illustration — replace with actual project screenshot when available',
    image: null,
    scopeLabel: 'Project Focus',
    highlights: [
      'Structured web interface built with HTML, CSS, and JavaScript',
      'Backend data handling with PHP and MySQL',
      'Focused on managing bank locker-related records and operations',
    ],
    disclaimer:
      'Detailed module documentation and actual screenshots can be added as they become available.',
    repoUrl: 'https://github.com/krishahirpara',
    repoLabel: 'GitHub Profile',
    isRepoExact: false,
    liveUrl: null,
  },
  {
    id: 'shopify-ecommerce-store',
    title: 'Shopify E-Commerce Store',
    category: 'E-Commerce',
    status: 'Practical Experience',
    shortDescription:
      'Showcases practical experience in Shopify-based e-commerce store development, website structure, and frontend customization.',
    fullDescription:
      'Built upon approximately 3 months of practical exposure to Shopify development. Demonstrates familiarity with e-commerce store layout, frontend customization using HTML and CSS, and working inside Shopify’s ecosystem.',
    tags: ['Shopify', 'HTML', 'CSS', 'E-Commerce'],
    visualType: 'shopify',
    visualCaption: 'Conceptual illustration — no client store assets displayed',
    image: null,
    scopeLabel: 'Experience Areas',
    highlights: [
      'Shopify-based e-commerce store structure and setup',
      'Frontend customization with HTML and CSS',
      'Exposure to Shopify themes and e-commerce workflows',
    ],
    disclaimer:
      'Client details and live store URLs are intentionally omitted to respect privacy and accuracy.',
    repoUrl: 'https://github.com/krishahirpara',
    repoLabel: 'GitHub Profile',
    isRepoExact: false,
    liveUrl: null,
  },
  {
    id: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'Frontend Engineering',
    status: 'Active / Recently Built',
    shortDescription:
      'A responsive personal portfolio showcasing Krisha Hirpara’s skills, Shopify experience, education, learning journey, and selected projects.',
    fullDescription:
      'Designed and built with React, Vite, JavaScript, Tailwind CSS, Framer Motion, and Lucide React. Features light and dark themes with persistence, accessible navigation, project detail modals, Netlify Forms integration, and a knowledge-based portfolio assistant.',
    tags: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    visualType: 'portfolio',
    visualCaption: 'Conceptual preview of this portfolio architecture',
    image: null,
    scopeLabel: 'Key Features',
    highlights: [
      'Responsive layout tailored for mobile, tablet, and desktop screens',
      'Persistent dark/light mode with smooth, reduced-motion-aware animations',
      'Interactive project details modal and knowledge-based portfolio assistant',
      'SEO metadata, semantic HTML, and Netlify deployment configuration',
    ],
    disclaimer: null,
    repoUrl: 'https://github.com/krishahirpara',
    repoLabel: 'GitHub Profile',
    isRepoExact: false,
    liveUrl: null,
  },
];

export const projectCategories = [
  'All',
  'Data Analytics & ML',
  'Web Development',
  'E-Commerce',
  'Frontend Engineering',
];
