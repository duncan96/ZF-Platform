
import { Freelancer, Job, UserRole, SuccessStory, BlogPost, Course, PartnerHub, LeaderboardEntry, Quiz, LiveEvent, Comment } from './types';

export const COLORS = {
  navy: '#0B1521',
  teal: '#88C9B9',
  white: '#FFFFFF',
  gold: '#F4C542',
  background: '#F9F9F9'
};

export interface CalendarEvent {
  id: string;
  title: string;
  category: 'Workshops' | 'Networking' | 'Agri-Trade Shows' | 'Tech Meetups';
  date: string;
  location: string;
  image: string;
  description: string;
  isVetted: boolean;
  isOnline: boolean;
}

export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'ev-1',
    title: 'Lusaka Tech Hub: AI Integration Workshop',
    category: 'Workshops',
    date: 'Dec 12, 2024',
    location: 'BongoHive, Lusaka',
    image: 'https://images.unsplash.com/photo-1591115765373-520b7a21769b?auto=format&fit=crop&q=80&w=1200',
    description: 'Learn how to integrate LLMs into your Zambian software startup with hands-on sessions.',
    isVetted: true,
    isOnline: false
  },
  {
    id: 'ev-2',
    title: 'Copperbelt Agricultural Trade Show',
    category: 'Agri-Trade Shows',
    date: 'Jan 15, 2025',
    location: 'Kitwe Showgrounds',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200',
    description: 'The largest gathering of agro-innovators in the region. Explore the future of smart farming.',
    isVetted: true,
    isOnline: false
  },
  {
    id: 'ev-3',
    title: 'Creative Networking: Freelancer Sundowners',
    category: 'Networking',
    date: 'Dec 20, 2024',
    location: 'Latitude 15, Lusaka',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    description: 'Connect with photographers, designers, and writers in a relaxed professional atmosphere.',
    isVetted: true,
    isOnline: false
  },
  {
    id: 'ev-4',
    title: 'Zambian Web3 Meetup',
    category: 'Tech Meetups',
    date: 'Dec 28, 2024',
    location: 'Online via Zoom',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    description: 'Discussing the impact of blockchain on local remittances and financial inclusion.',
    isVetted: true,
    isOnline: true
  },
  {
    id: 'ev-5',
    title: 'Mastering Content Strategy for 2025',
    category: 'Workshops',
    date: 'Jan 05, 2025',
    location: 'Remote Session',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=1200',
    description: 'A deep dive into cross-platform content creation for the global audience.',
    isVetted: true,
    isOnline: true
  },
  {
    id: 'ev-6',
    title: 'Livingstone Digital Nomad Summit',
    category: 'Networking',
    date: 'Feb 10, 2025',
    location: 'Radisson Blu, Livingstone',
    image: 'https://images.unsplash.com/photo-1471623432079-b009d30b6729?auto=format&fit=crop&q=80&w=1200',
    description: 'Work from the smoke that thunders. Join creators from across Africa.',
    isVetted: true,
    isOnline: false
  }
];

export const MOCK_LIVE_EVENTS: LiveEvent[] = [
  {
    id: 'live-1',
    title: 'Scaling from Lusaka to Silicon Valley',
    host: 'Duncan Munakabayo',
    startTime: 'Today, 18:00 CAT',
    description: 'Join our founder for an exclusive session on how to position your Zambian freelance business for the high-end global tech market.',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
    isLive: true,
    platform: 'YouTube'
  }
];

export const MOCK_COMMENTS: Record<string, Comment[]> = {
  'c1': [
    { id: 'com-1', userName: 'Chanda Kapesa', userAvatar: 'https://picsum.photos/seed/chanda/100/100', text: 'How do you handle outdoor weddings when the lighting is harsh?', timestamp: '2h ago' },
    { id: 'com-2', userName: 'Taonga Banda', userAvatar: 'https://picsum.photos/seed/taonga/100/100', text: 'Great question! I usually look for natural shade.', timestamp: '1h ago', isInstructor: true },
  ]
};

const MOCK_QUIZ_MC: Quiz = {
  id: 'q1',
  skillName: 'Professional MC',
  questions: [
    { id: '1', question: 'What is the "Golden Rule" for a corporate MC in Lusaka?', options: ['Arrive late', 'Always have backup power', 'Talk over speakers', 'Wear jeans'], correctIndex: 1 },
  ]
};

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'l1', name: 'Kabaso Chongo', avatar: 'https://picsum.photos/seed/kabaso/200/200', points: 1250, rank: 1, province: 'Copperbelt' },
  { id: 'l2', name: 'Martha Mwanza', avatar: 'https://picsum.photos/seed/martha/200/200', points: 1100, rank: 2, province: 'Lusaka' },
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'High-Paying MC Gigs in Lusaka',
    instructorId: 'f-event-1',
    instructorName: 'Taonga Banda',
    price: 100,
    duration: '4h 30m',
    category: 'Events',
    thumbnail: 'https://images.unsplash.com/photo-1475721027785-f74dea996849?auto=format&fit=crop&q=80&w=800',
    description: 'Master the art of event hosting in Zambia. Learn from the best to command the highest rates in the city.',
    whatsappGroup: 'https://chat.whatsapp.com/invite/mc-elite-lusaka',
    quiz: MOCK_QUIZ_MC,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    isPremium: true,
    modules: [
      { id: 'm1', title: 'The Psychology of the Audience', duration: '45m' },
      { id: 'm2', title: 'Handling Technical Glitches with Grace', duration: '30m' },
      { id: 'm3', title: 'Negotiating Corporate Contracts', duration: '60m' },
      { id: 'm4', title: 'Live Performance Breakdown', duration: '120m' },
    ],
    resources: [
      { id: 'r1', title: 'Event Flow Template.pdf', type: 'PDF', url: '#' },
      { id: 'r2', title: 'Corporate Gig Checklist.pdf', type: 'PDF', url: '#' },
    ]
  },
  {
    id: 'c2',
    title: 'Corporate Law for Startups',
    instructorId: 'f-legal-1',
    instructorName: 'Advocate Mutale Zulu',
    price: 150,
    duration: '6h 15m',
    category: 'Legal',
    thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    description: 'A complete guide to navigating PACRA and ZRA compliance for your freelance agency or startup.',
    whatsappGroup: 'https://chat.whatsapp.com/invite/legal-startups-zm',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    isPremium: true,
    modules: [
      { id: 'm1', title: 'Zambian Company Structures', duration: '90m' },
      { id: 'm2', title: 'Tax Compliance: TPIN & VAT', duration: '75m' },
      { id: 'm3', title: 'Drafting Water-Tight Contracts', duration: '120m' },
    ],
    resources: [
      { id: 'r1', title: 'Standard Service Agreement.docx', type: 'ZIP', url: '#' },
      { id: 'r2', title: 'ZRA Registration Guide.pdf', type: 'PDF', url: '#' },
    ]
  }
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Land Your First International Client from Lusaka',
    excerpt: 'A step-by-step guide to positioning your portfolio for the global market while staying true to your roots.',
    category: 'Freelancing',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 12, 2024',
    author: 'Mwamba Kapesa',
    authorTitle: 'Senior Designer',
    readTime: '5 min read'
  },
  {
    id: 'b2',
    title: 'Top 5 Skills in Demand for Zambian Developers in 2025',
    excerpt: 'We analyze platform data to see what international companies are looking for in local talent.',
    category: 'Engineering',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 10, 2024',
    author: 'Duncan Munakabayo',
    authorTitle: 'Founder',
    readTime: '8 min read'
  }
];

export const MOCK_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 's1',
    freelancerName: 'Kondwani Mwale',
    niche: 'UI/UX Design',
    storyTitle: 'From Solo Designer to International Agency Partner',
    content: 'Joining Zambia Freelancers changed my career. I went from doing small local gigs to designing apps for startups in Silicon Valley.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    impactMetric: 'K250k+',
    impactLabel: 'Annual Revenue'
  }
];

export const MOCK_PARTNERS: PartnerHub[] = [
  {
    id: 'p1',
    name: 'BongoHive',
    workshopTitle: 'Startup Scaling & Venture Capital',
    location: 'Thabo Mbeki Road, Lusaka',
    date: 'Nov 24, 2024',
    price: 'Free',
    logo: 'https://picsum.photos/seed/bongohive/200/200',
    partnerEmail: 'training@bongohive.co.zm'
  },
  {
    id: 'p2',
    name: 'Copperbelt Innovation Hub',
    workshopTitle: 'Advanced Agri-Tech Implementation',
    location: 'Kitwe, Copperbelt',
    date: 'Dec 05, 2024',
    price: 'K250',
    logo: 'https://picsum.photos/seed/hub/200/200',
    partnerEmail: 'events@cihub.org.zm'
  },
  {
    id: 'p3',
    name: 'Zambia ICT Authority',
    workshopTitle: 'Digital Rights & Cybersecurity',
    location: 'Manda Hill, Lusaka',
    date: 'Nov 30, 2024',
    price: 'Free',
    logo: 'https://picsum.photos/seed/ict/200/200',
    partnerEmail: 'workshops@zicta.zm'
  }
];

export const MOCK_FREELANCERS: Freelancer[] = [
  {
    id: 'f1',
    name: 'Mwamba Kapesa',
    location: 'Lusaka',
    title: 'Senior Brand Identity Designer',
    bio: 'Visual storyteller based in Lusaka.',
    skills: ['Logo Design', 'UI/UX'],
    rating: 4.9,
    reviewCount: 42,
    hourlyRate: 350,
    rates: [
      { amount: 350, unit: 'hr' },
      { amount: 2500, unit: 'day' },
      { amount: 12000, unit: 'week' }
    ],
    isVerified: true,
    avatar: 'https://picsum.photos/seed/mwamba/200/200',
    availability: 'Available Now',
    portfolio: [],
    isPartnerInstructor: true,
    nrcStatus: 'Verified',
    previousCompany: 'Freelance'
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'E-commerce UI Redesign',
    client: 'Lusaka Tech Hub',
    description: 'Looking for a clean, modern aesthetic for our expanding fintech shop.',
    requiredSkills: ['Figma', 'UI/UX'],
    budget: 'K2,500',
    budgetAmount: 2500,
    budgetUnit: 'Total',
    type: 'Fixed',
    category: 'Graphic Design',
    location: 'Lusaka',
    postedAt: '2h ago',
    status: 'Open',
    verificationStatus: 'Approved'
  },
  {
    id: 'j2',
    title: 'Agro-Data Analysis Tool',
    client: 'Southern Farms',
    description: 'Build a Python dashboard to track soil moisture across 500 hectares.',
    requiredSkills: ['Python', 'Data Science'],
    budget: 'K7,000 / month',
    budgetAmount: 7000,
    budgetUnit: 'month',
    type: 'Hourly',
    category: 'Software Development',
    location: 'Remote',
    postedAt: '5h ago',
    status: 'Open',
    verificationStatus: 'Approved'
  }
];
export const CATEGORIES = ['Software Development', 'Graphic Design', 'Legal', 'Agriculture', 'Events'];
export const JOB_TYPES = ['Fixed', 'Hourly'];
export const LOCATIONS = ['Lusaka', 'Copperbelt', 'Remote', 'Livingstone'];
