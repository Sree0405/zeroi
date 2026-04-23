import type { Post } from '@/types';
import { profiles } from './profiles';

export const posts: Post[] = [
  {
    id: 'post-1',
    authorId: 'profile-1',
    author: profiles.find(p => p.id === 'profile-1')!,
    type: 'job',
    title: 'Senior Full-Stack Engineer for Creator Platform',
    description: `We're looking for a senior full-stack engineer to join our founding team and help build the next generation creator monetization platform.

**What you'll do:**
- Design and implement core platform features
- Work directly with founders on product decisions
- Build scalable APIs and real-time features
- Mentor junior engineers as we grow

**What we're looking for:**
- 5+ years of experience with React and Node.js
- Experience with real-time systems (WebSockets, etc.)
- Strong system design skills
- Passion for the creator economy`,
    requirements: [
      '5+ years full-stack experience',
      'React & Node.js expertise',
      'Real-time systems experience',
      'Strong communication skills'
    ],
    budget: {
      min: 150000,
      max: 200000,
      currency: 'USD',
      type: 'fixed'
    },
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'System Design'],
    duration: 'Full-time',
    location: 'San Francisco, CA',
    remote: true,
    status: 'open',
    applicants: 24,
    views: 342,
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-03-20T14:30:00Z',
    deadline: '2024-04-15T23:59:59Z'
  },
  {
    id: 'post-2',
    authorId: 'profile-4',
    author: profiles.find(p => p.id === 'profile-4')!,
    type: 'project',
    title: 'E-commerce Analytics Dashboard Design',
    description: `Looking for an experienced product designer to create a comprehensive analytics dashboard for DTC e-commerce brands.

**Project scope:**
- User research and competitive analysis
- Information architecture
- High-fidelity designs in Figma
- Interactive prototype
- Design system documentation

**Timeline:** 6-8 weeks

We want a dashboard that makes complex data actionable and beautiful.`,
    requirements: [
      'Portfolio with dashboard designs',
      'Experience with data visualization',
      'Figma expertise',
      'Understanding of e-commerce metrics'
    ],
    budget: {
      min: 15000,
      max: 25000,
      currency: 'USD',
      type: 'fixed'
    },
    skills: ['Product Design', 'UI Design', 'Figma', 'Data Visualization'],
    duration: '6-8 weeks',
    location: 'Remote',
    remote: true,
    status: 'open',
    applicants: 18,
    views: 256,
    createdAt: '2024-03-18T09:00:00Z',
    updatedAt: '2024-03-21T16:45:00Z',
    deadline: '2024-03-30T23:59:59Z'
  },
  {
    id: 'post-3',
    authorId: 'profile-7',
    author: profiles.find(p => p.id === 'profile-7')!,
    type: 'collaboration',
    title: 'AI/ML Engineer Co-founder for HealthTech Startup',
    description: `Looking for a technical co-founder to join HealthAI. We're building AI-powered diagnostic tools for healthcare providers.

**The opportunity:**
- Join as technical co-founder with significant equity
- Build cutting-edge AI for healthcare
- Work with experienced medical advisors
- Potential to impact millions of patients

**What you bring:**
- Deep ML/AI expertise
- Experience with healthcare or regulated industries (preferred)
- Startup mentality and ownership mindset
- Vision for AI in healthcare`,
    requirements: [
      'ML/AI expertise (5+ years)',
      'Experience building production ML systems',
      'Entrepreneurial mindset',
      'Healthcare experience (preferred)'
    ],
    budget: {
      min: 0,
      max: 0,
      currency: 'USD',
      type: 'fixed'
    },
    skills: ['Machine Learning', 'Deep Learning', 'Python', 'AI Integration'],
    duration: 'Full-time co-founder',
    location: 'Boston, MA',
    remote: false,
    status: 'open',
    applicants: 12,
    views: 489,
    createdAt: '2024-03-10T11:30:00Z',
    updatedAt: '2024-03-22T09:15:00Z'
  },
  {
    id: 'post-4',
    authorId: 'profile-1',
    author: profiles.find(p => p.id === 'profile-1')!,
    type: 'project',
    title: 'Growth Marketing Strategy & Execution',
    description: `We need a growth marketing expert to help us scale from 10K to 100K creators.

**What we need:**
- Growth strategy audit and roadmap
- SEO and content strategy
- Paid acquisition optimization
- Conversion rate optimization
- Analytics setup and reporting

**Current situation:**
- 10K active creators
- $500K ARR
- Strong product-market fit
- Ready to scale`,
    requirements: [
      'Proven track record in B2C growth',
      'Experience with creator/marketplace platforms',
      'Data-driven approach',
      'Strong analytical skills'
    ],
    budget: {
      min: 150,
      max: 250,
      currency: 'USD',
      type: 'hourly'
    },
    skills: ['Growth Marketing', 'SEO', 'Analytics', 'Paid Ads', 'Content Marketing'],
    duration: '3-6 months',
    location: 'Remote',
    remote: true,
    status: 'open',
    applicants: 31,
    views: 567,
    createdAt: '2024-03-12T14:00:00Z',
    updatedAt: '2024-03-21T11:20:00Z'
  },
  {
    id: 'post-5',
    authorId: 'profile-4',
    author: profiles.find(p => p.id === 'profile-4')!,
    type: 'job',
    title: 'Frontend Engineer - React/Next.js',
    description: `Join our team building the future of e-commerce analytics.

**About the role:**
- Build beautiful, performant UI components
- Work with real-time data streams
- Collaborate closely with design team
- Help shape our engineering culture

**Tech stack:**
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- tRPC
- PostgreSQL`,
    requirements: [
      '3+ years React experience',
      'TypeScript proficiency',
      'Eye for design and UX',
      'Experience with data-heavy applications'
    ],
    budget: {
      min: 120000,
      max: 160000,
      currency: 'USD',
      type: 'fixed'
    },
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    duration: 'Full-time',
    location: 'Seattle, WA',
    remote: true,
    status: 'open',
    applicants: 45,
    views: 623,
    createdAt: '2024-03-08T10:30:00Z',
    updatedAt: '2024-03-19T12:00:00Z',
    deadline: '2024-04-01T23:59:59Z'
  },
  {
    id: 'post-6',
    authorId: 'profile-5',
    author: profiles.find(p => p.id === 'profile-5')!,
    type: 'service',
    title: 'Fractional CMO Services for B2B SaaS',
    description: `Offering fractional CMO services for B2B SaaS startups looking to scale.

**What I offer:**
- Marketing strategy development
- Team building and mentorship
- Growth playbook creation
- Investor-ready metrics
- Weekly strategy calls

**Best fit for:**
- Seed to Series A startups
- $100K-$1M ARR range
- Product-market fit achieved
- Ready to invest in growth`,
    skills: ['Growth Marketing', 'Business Strategy', 'Analytics', 'Content Marketing'],
    duration: 'Ongoing retainer',
    location: 'Remote',
    remote: true,
    status: 'open',
    applicants: 8,
    views: 234,
    createdAt: '2024-03-14T08:45:00Z',
    updatedAt: '2024-03-22T10:00:00Z'
  }
];

export const getPostsByAuthor = (authorId: string) => 
  posts.filter(p => p.authorId === authorId);

export const getOpenPosts = () => 
  posts.filter(p => p.status === 'open');

export const getPostsByType = (type: Post['type']) => 
  posts.filter(p => p.type === type);
