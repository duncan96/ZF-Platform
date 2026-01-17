import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Freelancers from './pages/Freelancers';
import Dashboard from './pages/Dashboard';
import SuccessStories from './pages/SuccessStories';
import Jobs from './pages/Jobs';
import About from './pages/About';
import Careers from './pages/Careers';
import Register from './pages/Register';
import PartnerSignUp from './pages/PartnerSignUp';
import Login from './pages/Login';
import Verification from './pages/Verification';
import Blog from './pages/Blog';
import AdminReview from './pages/AdminReview';
import IndustryLanding from './pages/IndustryLanding';
import FreelancerAcademy from './pages/FreelancerAcademy';
import EventsPage from './pages/EventsPage';
import PodcastPage from './pages/PodcastPage';
import PodcastGuestApplication from './pages/PodcastGuestApplication';
import CommunityPage from './pages/CommunityPage';
import WhatsAppButton from './components/WhatsAppButton';
import SupportChatbot from './components/SupportChatbot';
import { UserRole, LearningPathItem, Lead } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<{
    id: string;
    name: string;
    email?: string;
    phone?: string;
    location?: string;
    role: UserRole;
    avatar: string;
    bio?: string;
    title?: string;
    rating?: number;
    skills?: string[];
    verifiedSkills?: string[];
    points?: number;
    hasPaidCommitment?: boolean;
    isMasteryPassActive?: boolean;
    isPartnerInstructor?: boolean;
    partnerType?: any;
    isVerifiedPartner?: boolean;
    learningPath?: LearningPathItem[];
    liveRegistrations?: string[];
    leads?: Lead[];
    leadCredits?: number;
  } | null>(null);

  const [globalLeads, setGlobalLeads] = useState<Lead[]>([]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) setCurrentPage(hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  const handleLogin = (userData: any) => {
    setUser({
      ...userData,
      email: userData.email || `${userData.name.toLowerCase().replace(/\s/g, '')}@example.zm`,
      phone: userData.phone || `+260 97 ${Math.floor(1000000 + Math.random() * 9000000)}`,
      location: userData.location || 'Lusaka',
      verifiedSkills: userData.verifiedSkills || [],
      points: userData.points || 0,
      learningPath: userData.learningPath || [],
      liveRegistrations: userData.liveRegistrations || [],
      leadCredits: userData.role === UserRole.PARTNER ? (userData.leadCredits ?? 5) : 0,
      rating: userData.rating || 4.8,
      title: userData.title || "Pro Creative"
    });
    if (userData.role === UserRole.ADMIN) {
      navigate('admin-review');
    } else {
      navigate('dashboard');
    }
  };

  const handleUpdateUser = (updatedUser: any) => {
    setUser(updatedUser);
  };

  const handleLogout = () => {
    setUser(null);
    navigate('home');
  };

  const handleLiveRegister = (eventId: string, eventTitle: string) => {
    if (!user) {
      navigate('login');
      return;
    }

    if (user.liveRegistrations?.includes(eventId)) {
      alert("You are already registered for this event!");
      return;
    }

    const updatedUser = {
      ...user,
      liveRegistrations: [...(user.liveRegistrations || []), eventId]
    };
    setUser(updatedUser);
    alert(`Success! Smart reminder set for "${eventTitle}".`);
  };

  // --- AUTOMATED WHATSAPP WORKFLOW: GUEST-TO-FREELANCER ---
  const handleGuestRSVP = (guestName: string, guestPhone: string, offerTitle: string, partnerId: string) => {
    const newLead: Lead = {
      id: `guest-${Date.now()}`,
      partnerId: partnerId === 'admin' ? 'BongoHive' : partnerId,
      userName: guestName,
      userEmail: 'guest@external.zm',
      userPhone: guestPhone,
      userCategory: "External Guest",
      userRating: 0,
      userLocation: "Unknown",
      offerTitle,
      timestamp: new Date().toLocaleString(),
      status: 'New',
      isRevealed: false,
      isGuest: true
    };
    
    setGlobalLeads(prev => [...prev, newLead]);
    
    // 1. PHASE 1: Immediate WhatsApp RSVP Confirmation + Conversion Nudge
    const immediateMsg = `
🇿🇲 You’re In! Your spot for ${offerTitle} is reserved.

Hi ${guestName}, we’ve added you to the guest list. We’ll send you a reminder 1 hour before we start!

---
💡 Did you know? Most attendees at this event are already earning money on Zambia Freelancers. Why not join them?

🎁 Special Offer: Complete your profile today and we’ll give you a "Certified Learner" badge to help you land your first K500+ gig.

👉 Tap here to start earning: https://zambiafreelancers.zm/register
    `.trim();

    console.log(`%c[WHATSAPP API TRIGGERED] To: ${guestPhone}`, "color: #25D366; font-weight: bold; font-size: 14px;");
    console.log(`%cScript Content:`, "color: #0B1521; font-weight: bold;");
    console.log(immediateMsg);

    // 2. PHASE 2: 24-Hour Follow-up Simulation (Triggered if still a guest)
    // For this prototype, we simulate the '24 hour' check after 15 seconds
    setTimeout(() => {
        const currentLeadStatus = globalLeads.find(l => l.userPhone === guestPhone);
        if (!user || user.phone !== guestPhone) {
            const followUpMsg = `Still just a guest? Don't miss out on the job board. Join 5,000+ Zambian pros here: https://zambiafreelancers.zm/register`;
            console.log(`%c[WORKFLOW: 24HR FOLLOW-UP NUDGE] To: ${guestPhone}`, "color: #F4C542; font-weight: bold;");
            console.log(followUpMsg);
        }
    }, 15000); 
  };

  const handleInterest = (offerId: string, partnerId: string, offerTitle: string, date?: string) => {
    if (!user) {
      navigate('login');
      return;
    }

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      partnerId: partnerId === 'admin' ? 'BongoHive' : partnerId,
      userName: user.name,
      userEmail: user.email || 'hidden@zf.com',
      userPhone: user.phone || 'hidden',
      userCategory: user.title || "Professional",
      userRating: user.rating || 4.8,
      userLocation: user.location || "Lusaka",
      offerTitle,
      timestamp: new Date().toLocaleString(),
      status: 'New',
      isRevealed: false
    };

    setGlobalLeads(prev => [...prev, newLead]);

    const newPathItem: LearningPathItem = {
      id: offerId,
      title: offerTitle,
      date: date || 'Upcoming',
      type: 'Event',
      partnerName: partnerId
    };

    if (user) {
      setUser(prev => prev ? ({
        ...prev,
        learningPath: prev.learningPath?.find(i => i.id === offerId) 
          ? prev.learningPath 
          : [...(prev.learningPath || []), newPathItem]
      }) : null);
    }
    
    alert(`Success! "${offerTitle}" added to your Learning Path.`);
  };

  const renderPage = () => {
    if (currentPage.startsWith('industry/')) {
      const industry = currentPage.split('/')[1];
      return <IndustryLanding industry={industry} onNavigate={navigate} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'freelancers':
        return <Freelancers user={user} onNavigate={navigate} />;
      case 'jobs':
        return <Jobs user={user} onNavigate={navigate} />;
      case 'blog':
        return <Blog onNavigate={navigate} />;
      case 'academy':
        return <FreelancerAcademy user={user} onNavigate={navigate} onUpdateUser={handleUpdateUser} onInterest={handleInterest} />;
      case 'events':
        return <EventsPage user={user} onNavigate={navigate} onInterest={handleInterest} onLiveRegister={handleLiveRegister} onGuestRSVP={handleGuestRSVP} />;
      case 'podcast':
        return <PodcastPage onNavigate={navigate} />;
      case 'podcast-collab':
        return <PodcastPage onNavigate={navigate} scrollToApply={true} />;
      case 'podcast-apply':
        return <PodcastGuestApplication onNavigate={navigate} user={user} />;
      case 'community':
        return <CommunityPage onNavigate={navigate} />;
      case 'success-stories':
        return <SuccessStories onNavigate={navigate} />;
      case 'about':
        return <About onNavigate={navigate} />;
      case 'careers':
        return <Careers onNavigate={navigate} />;
      case 'partner-signup':
        return <PartnerSignUp onRegister={handleLogin} onNavigate={navigate} />;
      case 'admin-review':
        return user?.role === UserRole.ADMIN ? (
          <AdminReview onNavigate={navigate} />
        ) : (
          <Home onNavigate={navigate} />
        );
      case 'dashboard':
        return user ? (
          <Dashboard 
            user={user} 
            onNavigate={navigate} 
            onUpdateUser={handleUpdateUser}
            allLeads={globalLeads}
          />
        ) : (
          <Login onLogin={handleLogin} onNavigate={navigate} />
        );
      case 'verification':
        return user ? <Verification user={user} onNavigate={navigate} /> : <Login onLogin={handleLogin} onNavigate={navigate} />;
      case 'register':
        return <Register onRegister={handleLogin} onNavigate={navigate} />;
      case 'login':
        return <Login onLogin={handleLogin} onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-light">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={navigate} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
      
      <WhatsAppButton />
      <SupportChatbot />
    </div>
  );
};

export default App;