export const skillCategories = {
  development: [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Go', 'Rust',
    'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST APIs', 'AWS', 'GCP',
    'Docker', 'Kubernetes', 'CI/CD', 'System Design', 'Microservices'
  ],
  design: [
    'UI Design', 'UX Design', 'Product Design', 'Brand Design', 'Figma',
    'Design Systems', 'Prototyping', 'User Research', 'Wireframing',
    'Motion Design', 'Illustration', 'Typography', 'Color Theory'
  ],
  marketing: [
    'Growth Marketing', 'SEO', 'Content Marketing', 'Social Media',
    'Email Marketing', 'Paid Ads', 'Analytics', 'Conversion Optimization',
    'Brand Strategy', 'Copywriting', 'Community Building'
  ],
  business: [
    'Product Management', 'Project Management', 'Agile/Scrum', 'Business Strategy',
    'Financial Modeling', 'Fundraising', 'Sales', 'Operations', 'Data Analysis',
    'Market Research', 'Customer Success', 'Partnership Development'
  ],
  ai: [
    'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'LLMs',
    'AI Integration', 'Data Science', 'MLOps', 'Prompt Engineering'
  ]
} as const;

export const allSkills = Object.values(skillCategories).flat();

export const trendingSkills = [
  'AI Integration', 'LLMs', 'Next.js', 'React', 'Product Design',
  'Growth Marketing', 'TypeScript', 'System Design'
];

export const skillLevelLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate', 
  advanced: 'Advanced',
  expert: 'Expert'
} as const;

export const skillLevelColors = {
  beginner: 'bg-muted text-muted-foreground',
  intermediate: 'bg-chart-4/20 text-chart-4',
  advanced: 'bg-chart-1/20 text-chart-1',
  expert: 'bg-accent/20 text-accent'
} as const;
