import type { Profile } from '@/types';

export const profiles: Profile[] = [
  {
    id: 'profile-1',
    userId: 'user-1',
    name: 'Alex Chen',
    role: 'founder',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=400&fit=crop',
    bio: 'Serial entrepreneur with 10+ years building tech startups. Currently working on revolutionizing the creator economy. Looking for talented developers and designers to join my journey.',
    headline: 'Founder & CEO at TechVenture | Building the future of work',
    location: 'San Francisco, CA',
    website: 'https://alexchen.io',
    skills: [
      { name: 'Product Management', level: 'expert', yearsOfExperience: 10 },
      { name: 'Business Strategy', level: 'expert', yearsOfExperience: 12 },
      { name: 'Fundraising', level: 'advanced', yearsOfExperience: 8 },
      { name: 'React', level: 'intermediate', yearsOfExperience: 3 }
    ],
    experience: [
      {
        id: 'exp-1',
        title: 'Founder & CEO',
        company: 'TechVenture',
        duration: '3 years',
        startDate: '2021-01',
        description: 'Building the next generation platform for creator monetization. Raised $5M seed round.',
        current: true
      },
      {
        id: 'exp-2',
        title: 'Co-founder & CTO',
        company: 'DataSync',
        duration: '4 years',
        startDate: '2017-03',
        endDate: '2021-01',
        description: 'Built and scaled data synchronization platform to 50K+ users. Acquired by TechCorp.'
      }
    ],
    portfolio: [
      {
        id: 'port-1',
        title: 'TechVenture Platform',
        problem: 'Creators struggle to monetize their audience effectively',
        solution: 'Built an all-in-one platform for subscriptions, tips, and digital products',
        outcome: '10K+ creators onboarded, $2M in creator earnings processed',
        tags: ['SaaS', 'Fintech', 'Creator Economy']
      }
    ],
    availability: 'busy',
    preferences: {
      budget: { min: 100, max: 250, currency: 'USD' },
      workType: ['project-based', 'contract'],
      timezone: 'America/Los_Angeles',
      remoteOnly: true
    },
    activity: {
      lastActive: '2024-03-22T08:30:00Z',
      responseTime: '< 2 hours',
      responseRate: 95,
      completedProjects: 12
    },
    verified: true,
    featured: true,
    rating: 4.9,
    reviewCount: 28
  },
  {
    id: 'profile-2',
    userId: 'user-2',
    name: 'Sarah Miller',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1200&h=400&fit=crop',
    bio: 'Senior Product Designer with a passion for creating intuitive, user-centered experiences. Specializing in SaaS and fintech products. I believe great design is invisible.',
    headline: 'Senior Product Designer | Crafting delightful experiences',
    location: 'New York, NY',
    website: 'https://sarahmiller.design',
    skills: [
      { name: 'Product Design', level: 'expert', yearsOfExperience: 8 },
      { name: 'UI Design', level: 'expert', yearsOfExperience: 8 },
      { name: 'UX Design', level: 'expert', yearsOfExperience: 7 },
      { name: 'Figma', level: 'expert', yearsOfExperience: 5 },
      { name: 'Design Systems', level: 'advanced', yearsOfExperience: 4 },
      { name: 'User Research', level: 'advanced', yearsOfExperience: 5 }
    ],
    experience: [
      {
        id: 'exp-3',
        title: 'Senior Product Designer',
        company: 'Freelance',
        duration: '2 years',
        startDate: '2022-06',
        description: 'Working with startups and scale-ups on product design, design systems, and UX strategy.',
        current: true
      },
      {
        id: 'exp-4',
        title: 'Lead Designer',
        company: 'FinanceApp',
        duration: '3 years',
        startDate: '2019-06',
        endDate: '2022-06',
        description: 'Led design team of 5, shipped 20+ features, increased user engagement by 40%.'
      }
    ],
    portfolio: [
      {
        id: 'port-2',
        title: 'FinanceApp Redesign',
        problem: 'Complex financial tools intimidated new users',
        solution: 'Simplified onboarding and created progressive disclosure patterns',
        outcome: '60% reduction in user drop-off, 4.8 App Store rating',
        tags: ['Fintech', 'Mobile', 'Redesign']
      },
      {
        id: 'port-3',
        title: 'SaaS Dashboard',
        problem: 'Data overload causing decision paralysis',
        solution: 'Designed focused dashboards with actionable insights',
        outcome: '3x increase in daily active usage',
        tags: ['SaaS', 'Dashboard', 'Data Viz']
      }
    ],
    availability: 'available',
    preferences: {
      budget: { min: 120, max: 180, currency: 'USD' },
      workType: ['contract', 'project-based'],
      timezone: 'America/New_York',
      remoteOnly: true
    },
    activity: {
      lastActive: '2024-03-22T10:15:00Z',
      responseTime: '< 1 hour',
      responseRate: 98,
      completedProjects: 34
    },
    verified: true,
    featured: true,
    rating: 5.0,
    reviewCount: 42
  },
  {
    id: 'profile-3',
    userId: 'user-3',
    name: 'James Wilson',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=400&fit=crop',
    bio: 'Full-stack engineer with expertise in AI/ML integration. I turn complex technical challenges into elegant solutions. Passionate about building scalable systems.',
    headline: 'Full-Stack Engineer | AI Specialist | Building intelligent systems',
    location: 'Austin, TX',
    website: 'https://jameswilson.dev',
    skills: [
      { name: 'React', level: 'expert', yearsOfExperience: 6 },
      { name: 'Next.js', level: 'expert', yearsOfExperience: 4 },
      { name: 'TypeScript', level: 'expert', yearsOfExperience: 5 },
      { name: 'Node.js', level: 'advanced', yearsOfExperience: 5 },
      { name: 'Python', level: 'advanced', yearsOfExperience: 4 },
      { name: 'AI Integration', level: 'advanced', yearsOfExperience: 2 },
      { name: 'LLMs', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'PostgreSQL', level: 'advanced', yearsOfExperience: 5 }
    ],
    experience: [
      {
        id: 'exp-5',
        title: 'Senior Software Engineer',
        company: 'Independent',
        duration: '1 year',
        startDate: '2023-03',
        description: 'Consulting for startups on full-stack development and AI integration.',
        current: true
      },
      {
        id: 'exp-6',
        title: 'Staff Engineer',
        company: 'AIStartup',
        duration: '2 years',
        startDate: '2021-03',
        endDate: '2023-03',
        description: 'Built core AI features and scaled platform to 100K+ users.'
      }
    ],
    portfolio: [
      {
        id: 'port-4',
        title: 'AI Content Platform',
        problem: 'Manual content moderation was slow and expensive',
        solution: 'Built ML-powered content analysis with human-in-the-loop workflow',
        outcome: '90% automation rate, 10x faster processing',
        tags: ['AI/ML', 'Full-Stack', 'Platform']
      }
    ],
    availability: 'available',
    preferences: {
      budget: { min: 150, max: 220, currency: 'USD' },
      workType: ['contract', 'project-based', 'part-time'],
      timezone: 'America/Chicago',
      remoteOnly: true
    },
    activity: {
      lastActive: '2024-03-22T09:00:00Z',
      responseTime: '< 4 hours',
      responseRate: 92,
      completedProjects: 18
    },
    verified: true,
    featured: false,
    rating: 4.8,
    reviewCount: 23
  },
  {
    id: 'profile-4',
    userId: 'user-4',
    name: 'Emily Zhang',
    role: 'founder',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&h=400&fit=crop',
    bio: 'Building the future of e-commerce. Former PM at Amazon, now creating tools for DTC brands. Looking for growth marketers and engineers.',
    headline: 'Founder at ShopifyPlus | Ex-Amazon PM | E-commerce obsessed',
    location: 'Seattle, WA',
    website: 'https://emilyzhang.co',
    skills: [
      { name: 'Product Management', level: 'expert', yearsOfExperience: 7 },
      { name: 'Business Strategy', level: 'advanced', yearsOfExperience: 6 },
      { name: 'Data Analysis', level: 'advanced', yearsOfExperience: 5 },
      { name: 'Growth Marketing', level: 'intermediate', yearsOfExperience: 3 }
    ],
    experience: [
      {
        id: 'exp-7',
        title: 'Founder',
        company: 'ShopifyPlus',
        duration: '1 year',
        startDate: '2023-04',
        description: 'Building analytics and automation tools for e-commerce brands.',
        current: true
      },
      {
        id: 'exp-8',
        title: 'Senior Product Manager',
        company: 'Amazon',
        duration: '4 years',
        startDate: '2019-04',
        endDate: '2023-04',
        description: 'Led seller tools team, shipped features used by 2M+ merchants.'
      }
    ],
    portfolio: [],
    availability: 'available',
    preferences: {
      budget: { min: 80, max: 150, currency: 'USD' },
      workType: ['full-time', 'part-time', 'contract'],
      timezone: 'America/Los_Angeles',
      remoteOnly: false
    },
    activity: {
      lastActive: '2024-03-21T15:30:00Z',
      responseTime: '< 6 hours',
      responseRate: 88,
      completedProjects: 5
    },
    verified: true,
    featured: false,
    rating: 4.7,
    reviewCount: 8
  },
  {
    id: 'profile-5',
    userId: 'user-5',
    name: 'Marcus Johnson',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=1200&h=400&fit=crop',
    bio: 'Growth marketing expert specializing in B2B SaaS. I help startups go from 0 to $1M ARR with data-driven strategies. Formerly led growth at 3 YC companies.',
    headline: 'Growth Marketing | B2B SaaS Expert | 0 to $1M ARR specialist',
    location: 'Los Angeles, CA',
    website: 'https://marcusgrowth.com',
    skills: [
      { name: 'Growth Marketing', level: 'expert', yearsOfExperience: 8 },
      { name: 'SEO', level: 'expert', yearsOfExperience: 7 },
      { name: 'Content Marketing', level: 'advanced', yearsOfExperience: 6 },
      { name: 'Paid Ads', level: 'advanced', yearsOfExperience: 5 },
      { name: 'Analytics', level: 'advanced', yearsOfExperience: 6 },
      { name: 'Email Marketing', level: 'advanced', yearsOfExperience: 5 }
    ],
    experience: [
      {
        id: 'exp-9',
        title: 'Fractional CMO',
        company: 'Independent',
        duration: '2 years',
        startDate: '2022-01',
        description: 'Helping B2B SaaS startups build and scale their marketing engines.',
        current: true
      },
      {
        id: 'exp-10',
        title: 'VP of Growth',
        company: 'SaaSCompany (YC W20)',
        duration: '3 years',
        startDate: '2019-01',
        endDate: '2022-01',
        description: 'Grew MRR from $50K to $1.2M through organic and paid channels.'
      }
    ],
    portfolio: [
      {
        id: 'port-5',
        title: 'SaaS Growth Case Study',
        problem: 'Early-stage SaaS struggling to find product-market fit',
        solution: 'Implemented content-led growth strategy with SEO focus',
        outcome: 'Grew organic traffic 20x, achieved $1M ARR in 18 months',
        tags: ['Growth', 'SEO', 'B2B SaaS']
      }
    ],
    availability: 'busy',
    preferences: {
      budget: { min: 200, max: 350, currency: 'USD' },
      workType: ['contract', 'project-based'],
      timezone: 'America/Los_Angeles',
      remoteOnly: true
    },
    activity: {
      lastActive: '2024-03-22T07:45:00Z',
      responseTime: '< 3 hours',
      responseRate: 94,
      completedProjects: 28
    },
    verified: true,
    featured: true,
    rating: 4.9,
    reviewCount: 35
  },
  {
    id: 'profile-6',
    userId: 'user-6',
    name: 'Lisa Park',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop',
    bio: 'Brand designer and illustrator with a love for storytelling. I help startups create memorable brand identities that resonate with their audience.',
    headline: 'Brand Designer & Illustrator | Making brands unforgettable',
    location: 'Portland, OR',
    website: 'https://lisapark.studio',
    skills: [
      { name: 'Brand Design', level: 'expert', yearsOfExperience: 6 },
      { name: 'Illustration', level: 'expert', yearsOfExperience: 8 },
      { name: 'UI Design', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Typography', level: 'advanced', yearsOfExperience: 5 },
      { name: 'Motion Design', level: 'intermediate', yearsOfExperience: 2 }
    ],
    experience: [
      {
        id: 'exp-11',
        title: 'Creative Director',
        company: 'Lisa Park Studio',
        duration: '4 years',
        startDate: '2020-01',
        description: 'Running boutique branding studio working with tech startups.',
        current: true
      }
    ],
    portfolio: [
      {
        id: 'port-6',
        title: 'Startup Brand Identity',
        problem: 'New fintech needed to stand out in crowded market',
        solution: 'Created bold, approachable brand with custom illustration system',
        outcome: 'Brand recognized as top 10 fintech designs of 2023',
        tags: ['Branding', 'Illustration', 'Fintech']
      }
    ],
    availability: 'available',
    preferences: {
      budget: { min: 100, max: 160, currency: 'USD' },
      workType: ['project-based'],
      timezone: 'America/Los_Angeles',
      remoteOnly: true
    },
    activity: {
      lastActive: '2024-03-22T11:00:00Z',
      responseTime: '< 2 hours',
      responseRate: 96,
      completedProjects: 45
    },
    verified: true,
    featured: false,
    rating: 4.95,
    reviewCount: 52
  },
  {
    id: 'profile-7',
    userId: 'user-7',
    name: 'David Kumar',
    role: 'founder',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=1200&h=400&fit=crop',
    bio: 'Building AI tools for healthcare. Doctor turned entrepreneur. Looking for engineers passionate about using technology to improve patient outcomes.',
    headline: 'Founder at HealthAI | MD | Building AI for better healthcare',
    location: 'Boston, MA',
    website: 'https://davidkumar.health',
    skills: [
      { name: 'Product Management', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Business Strategy', level: 'advanced', yearsOfExperience: 5 },
      { name: 'Data Analysis', level: 'intermediate', yearsOfExperience: 3 }
    ],
    experience: [
      {
        id: 'exp-12',
        title: 'Founder & CEO',
        company: 'HealthAI',
        duration: '2 years',
        startDate: '2022-06',
        description: 'Building AI-powered diagnostic tools for healthcare providers.',
        current: true
      }
    ],
    portfolio: [],
    availability: 'available',
    preferences: {
      budget: { min: 100, max: 200, currency: 'USD' },
      workType: ['full-time', 'contract'],
      timezone: 'America/New_York',
      remoteOnly: false
    },
    activity: {
      lastActive: '2024-03-22T06:30:00Z',
      responseTime: '< 12 hours',
      responseRate: 82,
      completedProjects: 3
    },
    verified: true,
    featured: false,
    rating: 4.6,
    reviewCount: 5
  },
  {
    id: 'profile-8',
    userId: 'user-8',
    name: 'Nina Rodriguez',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=400&fit=crop',
    bio: 'Backend engineer specializing in distributed systems and cloud infrastructure. I love solving complex scalability challenges. AWS certified solutions architect.',
    headline: 'Senior Backend Engineer | Cloud & Infrastructure Expert',
    location: 'Denver, CO',
    website: 'https://ninarodriguez.io',
    skills: [
      { name: 'Node.js', level: 'expert', yearsOfExperience: 7 },
      { name: 'Python', level: 'expert', yearsOfExperience: 6 },
      { name: 'AWS', level: 'expert', yearsOfExperience: 5 },
      { name: 'Docker', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Kubernetes', level: 'advanced', yearsOfExperience: 3 },
      { name: 'PostgreSQL', level: 'advanced', yearsOfExperience: 5 },
      { name: 'System Design', level: 'advanced', yearsOfExperience: 4 }
    ],
    experience: [
      {
        id: 'exp-13',
        title: 'Staff Engineer',
        company: 'CloudScale',
        duration: '3 years',
        startDate: '2021-01',
        description: 'Leading infrastructure team, building multi-region architecture.',
        current: true
      }
    ],
    portfolio: [
      {
        id: 'port-7',
        title: 'Multi-Region Platform',
        problem: 'Single-region architecture causing latency for global users',
        solution: 'Designed and implemented multi-region active-active architecture',
        outcome: '99.99% uptime, 60% latency reduction for international users',
        tags: ['Infrastructure', 'Cloud', 'Scalability']
      }
    ],
    availability: 'busy',
    preferences: {
      budget: { min: 175, max: 250, currency: 'USD' },
      workType: ['part-time', 'contract'],
      timezone: 'America/Denver',
      remoteOnly: true
    },
    activity: {
      lastActive: '2024-03-21T20:15:00Z',
      responseTime: '< 6 hours',
      responseRate: 90,
      completedProjects: 15
    },
    verified: true,
    featured: false,
    rating: 4.85,
    reviewCount: 19
  }
];

export const currentProfile = profiles[0];

export const featuredProfiles = profiles.filter(p => p.featured);
export const providerProfiles = profiles.filter(p => p.role === 'provider');
export const founderProfiles = profiles.filter(p => p.role === 'founder');
