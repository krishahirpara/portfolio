/**
 * Technical skills organized by domain and honest proficiency tier.
 * Update the `level` property ('familiar' | 'learning') as skills grow.
 */
export const skillCategories = [
  {
    id: 'programming-development',
    title: 'Programming & Development',
    description: 'Core languages and database technologies used in academic and web projects.',
    icon: 'Code2',
    skills: [
      { name: 'HTML5', level: 'familiar', note: 'Semantic page structure & layouts' },
      { name: 'CSS3', level: 'familiar', note: 'Responsive styling & modern UI' },
      { name: 'JavaScript', level: 'familiar', note: 'Interactive web functionality' },
      { name: 'PHP', level: 'familiar', note: 'Server-side academic web projects' },
      { name: 'MySQL', level: 'familiar', note: 'Relational database design & queries' },
      { name: 'Python', level: 'learning', note: 'Expanding for data analysis workflows' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Tools and analytical techniques I am actively building proficiency in.',
    icon: 'BarChart3',
    skills: [
      { name: 'SQL', level: 'learning', note: 'Analytical querying & data extraction' },
      { name: 'Advanced Excel', level: 'learning', note: 'Spreadsheets, formulas & analysis' },
      { name: 'Power BI', level: 'learning', note: 'Interactive dashboards & reporting' },
      { name: 'Pandas', level: 'learning', note: 'Data manipulation & dataframes' },
      { name: 'NumPy', level: 'learning', note: 'Numerical computing in Python' },
      { name: 'Matplotlib', level: 'learning', note: 'Core data visualization' },
      { name: 'Seaborn', level: 'learning', note: 'Statistical data plots' },
      { name: 'Data Cleaning', level: 'learning', note: 'Preparing structured datasets' },
      { name: 'Exploratory Data Analysis', level: 'learning', note: 'Discovering patterns & trends' },
      { name: 'Data Visualization', level: 'learning', note: 'Communicating insights clearly' },
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    description: 'E-commerce and version control tools supporting daily development.',
    icon: 'Wrench',
    skills: [
      { name: 'Shopify', level: 'familiar', note: 'E-commerce store setup & customization' },
      { name: 'Git', level: 'familiar', note: 'Version control workflows' },
      { name: 'GitHub', level: 'familiar', note: 'Code hosting & collaboration' },
    ],
  },
];

export const skillLevelMeta = {
  familiar: {
    label: 'Familiar / Working Knowledge',
    shortLabel: 'Working Knowledge',
    description: 'Used across academic coursework, web projects, or practical Shopify exposure.',
  },
  learning: {
    label: 'Currently Learning',
    shortLabel: 'Currently Learning',
    description: 'Actively studying and practicing through coursework and hands-on exercises.',
  },
};
