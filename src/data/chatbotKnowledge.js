import { profile } from './profile.js';
import { education } from './education.js';
import { skillCategories } from './skills.js';
import { projects } from './projects.js';

export const chatbotCategories = [
  { id: 'all', label: 'All' },
  { id: 'analytics', label: 'Data Analytics' },
  { id: 'projects', label: 'Projects' },
  { id: 'recruiter', label: 'Recruiter' },
];

export const categorizedQuestions = {
  all: [
    'Who is Krisha?',
    'Is she learning Data Analytics?',
    'What are her technical skills?',
    'Does she know SQL, Python & Power BI?',
    'How can I contact her?',
  ],
  analytics: [
    'Is she learning Data Analytics?',
    'Does she know SQL, Python & Power BI?',
    'What EDA & cleaning skills does she have?',
    'Where can I test her SQL & Data Cleaning Lab?',
  ],
  projects: [
    'What projects has she worked on?',
    'Does she have Shopify experience?',
  ],
  recruiter: [
    'Is she open to job opportunities?',
    'What is her education & CGPA?',
    'How can I contact her?',
  ],
};

export const suggestedQuestions = categorizedQuestions.all;

export const chatbotWelcomeMessage = {
  id: 'welcome',
  sender: 'bot',
  text: "Hi! I'm Krisha's portfolio assistant. Ask me anything about her BCA background, Data Analytics learning journey (Python, SQL, Excel, Power BI), Shopify experience, or how to connect.",
  source: 'Verified Portfolio Index',
  tags: ['Data Analytics', 'SQL & Python', 'BCA 2026'],
};

function normalize(input) {
  return input
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getPortfolioResponse(query) {
  const q = normalize(query);

  if (!q) {
    return {
      text: 'Please type a question or pick one of the suggested prompts below.',
      source: 'Assistant Help',
    };
  }

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
    return {
      text: "Hi there! Glad you stopped by Krisha's portfolio. Feel free to ask about her Data Analytics learning journey, technical skills, Shopify experience, education, or how to get in touch.",
      source: 'Verified Portfolio Index',
    };
  }

  // Interactive Lab / SQL Playground / Cleaning Lab
  if (/(lab|playground|test|query|cleaning lab|try)/.test(q)) {
    return {
      text: 'You can test Krisha’s interactive **SQL & Pandas Profile Explorer** and step through a conceptual **Data Cleaning Lab** (`Trim`, `Normalize %`, `Impute Missing`, `Drop Duplicates`) directly in the Interactive Lab section on this page.',
      source: 'Interactive Lab',
      sectionId: 'data-explorer',
      sectionLabel: 'Open Interactive Lab',
      tags: ['SQL', 'Pandas', 'Data Cleaning'],
    };
  }

  // Specific project questions (checked before generic keywords)
  if (/(hospital|appointment|doctor)/.test(q)) {
    const p = projects.find((item) => item.id === 'hospital-appointment-booking');
    return {
      text: `${p.title} (${p.tags.join(', ')}): ${p.shortDescription} It is an academic web project; its scope can be viewed in the Featured Projects section.`,
      source: 'Projects · Web Development',
      sectionId: 'projects',
      sectionLabel: 'View Projects',
      tags: p.tags,
    };
  }

  if (/(exam score|exam|prediction|student performance|linear regression|scikit|machine learning|20 000|20000)/.test(q)) {
    const p = projects.find((item) => item.id === 'exam-score-prediction');
    return {
      text: `${p.title} (${p.tags.join(', ')}): ${p.shortDescription} It works with a dataset of approximately 20,000 rows, covering data exploration, preprocessing, analysis, Linear Regression, and prediction exploration.`,
      source: 'Projects · Data Analytics & ML',
      sectionId: 'projects',
      sectionLabel: 'View Project Details',
      tags: ['~20,000 Rows', 'Python', 'Pandas', 'Linear Regression'],
    };
  }

  if (/(bank|locker)/.test(q)) {
    const p = projects.find((item) => item.id === 'bank-locker-management');
    return {
      text: `${p.title} (${p.tags.join(', ')}): ${p.shortDescription}`,
      source: 'Projects · Web Development',
      sectionId: 'projects',
      sectionLabel: 'View Projects',
      tags: p.tags,
    };
  }

  if (/(portfolio|this website|react|vite|tailwind)/.test(q)) {
    const p = projects.find((item) => item.id === 'personal-portfolio-website');
    return {
      text: `${p.title} (${p.tags.join(', ')}): ${p.shortDescription}`,
      source: 'Projects · Frontend',
      sectionId: 'projects',
      sectionLabel: 'View Projects',
      tags: p.tags,
    };
  }

  // Contact
  if (/(contact|email|phone|number|call|reach|linkedin|github|connect|location|city|where)/.test(q)) {
    return {
      text: `You can reach ${profile.fullName} in ${profile.location} through:\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• LinkedIn: ${profile.linkedin}\n• GitHub: ${profile.github}\n\nYou can also use the Contact section form or copy her details directly.`,
      source: 'Contact Details',
      sectionId: 'contact',
      sectionLabel: 'Go to Contact',
    };
  }

  // Resume
  if (/(resume|cv|download)/.test(q)) {
    return {
      text: 'You can preview or download Krisha’s resume using the "Download Resume" button in the navigation bar, hero section, or contact section (/resume.pdf).',
      source: 'Resume',
    };
  }

  // Job opportunities / hiring
  if (/(job|opportunit|hire|hiring|open to|available|role|intern|career|work with)/.test(q)) {
    return {
      text: `${profile.openToOpportunities} She is actively building her Data Analytics capabilities alongside her BCA foundation and Shopify development experience.`,
      source: 'Availability & Roles',
      sectionId: 'contact',
      sectionLabel: 'Connect with Krisha',
      tags: ['Data Analytics', 'Shopify & Web', 'Entry-Level / Intern'],
    };
  }

  // Education / CGPA / University
  if (/(education|degree|bca|university|vnsgu|cgpa|grade|academic score|backlog|graduate|graduation|study|college)/.test(q)) {
    const edu = education[0];
    return {
      text: `${profile.fullName} holds a ${edu.degree} from ${edu.university}, graduating in ${edu.graduationYear} with a CGPA of ${edu.cgpa} and no academic backlogs. Her coursework gave her a strong foundation in web development, programming, and databases.`,
      source: 'Education · VNSGU',
      sectionId: 'education',
      sectionLabel: 'View Education',
      tags: ['BCA 2026', 'CGPA 7.84', '0 Backlogs'],
    };
  }

  // Shopify / Experience
  if (/(shopify|experience|work history|intern|e commerce|ecommerce|months|employment)/.test(q)) {
    return {
      text: `${profile.fullName} has approximately 3 months of practical experience in Shopify development. During that time, she worked on Shopify-based e-commerce store development, website structure, and frontend customization—gaining practical exposure to Shopify's e-commerce ecosystem.`,
      source: 'Experience · Shopify',
      sectionId: 'experience',
      sectionLabel: 'View Experience',
      tags: ['Shopify', '~3 Months', 'Frontend Customization'],
    };
  }

  // EDA, Data Cleaning, Visualization specifically
  if (/(eda|exploratory|cleaning|matplotlib|seaborn|visual)/.test(q)) {
    return {
      text: `Krisha is actively learning **Data Cleaning**, **Exploratory Data Analysis (EDA)**, and **Data Visualization** using **Pandas**, **NumPy**, **Matplotlib**, **Seaborn**, **Advanced Excel**, and **Power BI**—and applied EDA concepts on a ~20,000-row dataset in her Exam Score Prediction project.`,
      source: 'Data Analytics · EDA',
      sectionId: 'skills',
      sectionLabel: 'View Analytics Overview',
      tags: ['Data Cleaning', 'EDA', 'Matplotlib', 'Seaborn'],
    };
  }

  // Data Analytics learning / SQL / Python / Power BI
  if (/(data analytics|analytics|power bi|excel|pandas|numpy|course|learning|2027|february|sql|python)/.test(q)) {
    return {
      text: `Yes! ${profile.fullName} is currently learning Data Analytics (expected course completion: February 2027). Her analytical focus covers **Python**, **SQL**, **Advanced Excel**, **Power BI**, **Pandas**, **NumPy**, **Matplotlib**, **Seaborn**, **Data Cleaning**, **EDA**, and **Data Visualization**.`,
      source: 'Data Analytics Track',
      sectionId: 'skills',
      sectionLabel: 'View Analytics Stack',
      tags: ['Python', 'SQL', 'Power BI', 'Excel', 'Est. Feb 2027'],
    };
  }

  // All Skills
  if (/(skill|tech|stack|language|tool|php|mysql|javascript|html|css|git|know)/.test(q)) {
    const working = skillCategories
      .flatMap((c) => c.skills)
      .filter((s) => s.level === 'familiar')
      .map((s) => s.name)
      .join(', ');
    const learning = skillCategories
      .flatMap((c) => c.skills)
      .filter((s) => s.level === 'learning')
      .map((s) => s.name)
      .join(', ');

    return {
      text: `Here is an honest breakdown of Krisha's skills:\n• Working Knowledge: ${working}.\n• Currently Learning: ${learning}.`,
      source: 'Technical Skills',
      sectionId: 'skills',
      sectionLabel: 'View All 19 Skills',
      tags: ['8 Working', '11 Learning'],
    };
  }

  // All Projects
  if (/(project|built|build|work|developed|showcase)/.test(q)) {
    const list = projects.map((p) => `• ${p.title} (${p.category})`).join('\n');
    return {
      text: `Here are the projects featured in this portfolio:\n${list}`,
      source: 'Featured Projects',
      sectionId: 'projects',
      sectionLabel: 'Explore Projects',
      tags: ['5 Projects', '~20k-Row ML Dataset'],
    };
  }

  // Certifications / Awards
  if (/(certif|award|achievement|badge)/.test(q)) {
    return {
      text: 'There are no verified certifications listed yet—new learning milestones will be added to the Certifications & Achievements section as they are completed.',
      source: 'Certifications',
      sectionId: 'certifications',
      sectionLabel: 'View Section',
    };
  }

  // Who is Krisha / About
  if (/(who|about|krisha|hirpara|introduce|yourself|summary|background|tell me)/.test(q)) {
    return {
      text: `${profile.fullName} is a ${profile.title} based in ${profile.location}. She is a BCA graduate from Veer Narmad South Gujarat University (VNSGU, Class of 2026, CGPA 7.84) with approximately 3 months of Shopify development experience, and is currently learning Python, SQL, Advanced Excel, Power BI, and data analytics.`,
      source: 'Profile Summary',
      sectionId: 'about',
      sectionLabel: 'Read About Krisha',
      tags: ['BCA 2026', 'Aspiring Data Analyst', 'Surat'],
    };
  }

  // Thanks
  if (/(thank|thanks|helpful|awesome|great|nice)/.test(q)) {
    return {
      text: "You're welcome! Let me know if you'd like to explore Krisha's Data Analytics stack, interactive SQL/Pandas lab, projects, or contact details.",
      source: 'Assistant',
    };
  }

  return {
    text: "I only answer using verified information from Krisha's portfolio, so I don't have details on that specific question. Try switching to the Data Analytics chip below or asking about her skills, projects, education, or contact details.",
    source: 'Verified Guardrail',
  };
}

export function getPortfolioAnswer(query) {
  return getPortfolioResponse(query).text;
}
