
export enum UserRole {
  FREELANCER = 'FREELANCER',
  CLIENT = 'CLIENT',
  PARTNER = 'PARTNER',
  ADMIN = 'ADMIN'
}

export type AdminSubRole = 'SUPER' | 'STAFF';

export type AccountType = 'Individual' | 'Agency';

export type PartnerType = 'Training Hub' | 'Event Organizer' | 'Tech Provider' | 'Co-working Space';

export type OfferPlacement = 'Freelancer Academy' | 'Events Page';

export type AvailabilityStatus = 'Available Now' | 'Part-time' | 'Full-time' | 'Next Month';

export type LeadStatus = 'New' | 'Contacted' | 'Closed' | 'Not Interested';

export type ContactPreference = 'On-Platform' | 'Direct-WhatsApp' | 'Direct-Email';

export type RateUnit = 'hr' | 'day' | 'week' | 'month' | 'year';

export interface Rate {
  amount: number;
  unit: RateUnit;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastTimestamp: string;
  messages: Message[];
  unreadCount: number;
}

export interface Lead {
  id: string;
  partnerId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  userCategory: string;
  userRating: number;
  userLocation: string;
  offerTitle: string;
  timestamp: string;
  status: LeadStatus;
  isRevealed: boolean;
  isGuest?: boolean;
}

export interface LiveEventRegistration {
  eventId: string;
  userId: string;
  reminderSent: boolean;
  registeredAt: string;
}

export interface LearningPathItem {
  id: string;
  title: string;
  date: string;
  type: 'Course' | 'Event';
  partnerName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
  testimonial?: string;
  liveLink?: string;
  videoLink?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Quiz {
  id: string;
  skillName: string;
  questions: QuizQuestion[];
}

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
  isInstructor?: boolean;
}

export interface Module {
  id: string;
  title: string;
  duration: string;
  isCompleted?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  type: 'PDF' | 'ZIP' | 'LINK';
  url: string;
}

export interface Course {
  id: string;
  title: string;
  instructorId: string;
  instructorName: string;
  price: number;
  duration: string;
  category: string;
  thumbnail: string;
  description: string;
  isUnlocked?: boolean;
  whatsappGroup?: string;
  quiz?: Quiz;
  videoUrl?: string;
  isPremium?: boolean;
  modules?: Module[];
  resources?: Resource[];
}

export interface PartnerOffer {
  id: string;
  partnerId: string;
  title: string;
  description: string;
  imageUrl: string;
  highlights?: string[];
  destinationUrl: string;
  placement: OfferPlacement;
  clicks: number;
  interests: number;
  status: 'Live' | 'Pending' | 'Expired';
  date?: string;
}

export interface LiveEvent {
  id: string;
  title: string;
  host: string;
  startTime: string;
  description: string;
  embedUrl: string;
  isLive: boolean;
  platform: 'YouTube' | 'Zoom';
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  points: number;
  rank: number;
  province: string;
}

export interface PartnerHub {
  id: string;
  name: string;
  workshopTitle: string;
  location: string;
  date: string;
  price: string;
  logo: string;
  partnerEmail: string;
}

export interface SuccessStory {
  id: string;
  freelancerName: string;
  niche: string;
  storyTitle: string;
  content: string;
  image: string;
  impactMetric: string;
  impactLabel: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  author: string;
  authorTitle: string;
  readTime: string;
}

export interface VettingStatus {
  idVerified: boolean;
  portfolioReviewed: boolean;
  skillsAssessed: boolean;
  referencesChecked: boolean;
}

export interface ReferralStats {
  link: string;
  clicks: number;
  signups: number;
  earnedKwacha: number;
  nextJobCommissionFree: boolean;
}

export interface Freelancer {
  id: string;
  name: string;
  location: string;
  title: string;
  bio: string;
  skills: string[];
  verifiedSkills?: string[];
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  rates?: Rate[];
  isVerified: boolean;
  verificationStatus?: 'Pending' | 'Verified' | 'Rejected';
  avatar: string;
  portfolio: PortfolioItem[];
  availability: AvailabilityStatus;
  contactPreference?: ContactPreference;
  whatsapp?: string;
  email?: string;
  nrcImage?: string;
  previousCompany?: string;
  nrcStatus?: string;
  vetting?: VettingStatus;
  referral?: ReferralStats;
  accountType?: AccountType;
  companyRegNumber?: string;
  teamMembers?: string[];
  isPartnerInstructor?: boolean;
}

export interface Job {
  id: string;
  title: string;
  client: string;
  description: string;
  scope?: string;
  requiredSkills: string[];
  expectations?: string;
  budget: string;
  budgetAmount?: number;
  budgetUnit?: RateUnit | 'Total';
  type: 'Fixed' | 'Hourly';
  category: string;
  location: string;
  postedAt: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Disputed';
  verificationStatus: 'Pending' | 'Approved' | 'Rejected';
  guaranteeActive?: boolean;
  escrowStatus?: 'Held' | 'Released' | 'Refunded';
}

export interface AppState {
  user: {
    id: string;
    name: string;
    role: UserRole;
    adminSubRole?: AdminSubRole;
    avatar: string;
    bannerImage?: string;
    email?: string;
    phone?: string;
    location?: string;
    verifiedSkills?: string[];
    isMasteryPassActive?: boolean;
    isPartnerInstructor?: boolean;
    partnerType?: PartnerType;
    isVerifiedPartner?: boolean;
    learningPath?: LearningPathItem[];
    liveRegistrations?: string[];
    leads?: Lead[];
    leadCredits?: number;
    title?: string;
    rating?: number;
    contactPreference?: ContactPreference;
    whatsapp?: string;
    rates?: Rate[];
  } | null;
}
