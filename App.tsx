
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
import DataProtection from './pages/DataProtection';
import WhatsAppButton from './components/WhatsAppButton';
import SupportChatbot from './components/SupportChatbot';
import { UserRole, LearningPathItem, Lead, Conversation, Message, Job, Freelancer as FreelancerType } from './types';
import { MOCK_JOBS, MOCK_FREELANCERS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  
  // Persistence Engine
  const [user, setUser] = useState<any>(() => {
    const saved = localStorage.getItem('zf_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('zf_jobs');
    return saved ? JSON.parse(saved) : MOCK_JOBS;
  });

  const [freelancers, setFreelancers] = useState<FreelancerType[]>(() => {
    const saved = localStorage.getItem('zf_freelancers');
    return saved ? JSON.parse(saved) : MOCK_FREELANCERS;
  });

  const [globalLeads, setGlobalLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('zf_leads');
    return saved ? JSON.parse(saved) : [];
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('zf_convs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('zf_user', JSON.stringify(user));
    localStorage.setItem('zf_jobs', JSON.stringify(jobs));
    localStorage.setItem('zf_freelancers', JSON.stringify(freelancers));
    localStorage.setItem('zf_leads', JSON.stringify(globalLeads));
    localStorage.setItem('zf_convs', JSON.stringify(conversations));
  }, [user, jobs, freelancers, globalLeads, conversations]);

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
    setUser(userData);
    if (userData.role === UserRole.ADMIN) {
      navigate('admin-review');
    } else if (userData.role === UserRole.PARTNER) {
      navigate('partner-dashboard');
    } else {
      navigate('dashboard');
    }
  };

  const handleUpdateUser = (updatedUser: any) => {
    setUser(updatedUser);
    if (updatedUser.role === UserRole.FREELANCER) {
      setFreelancers(prev => prev.map(f => f.id === updatedUser.id ? { ...f, ...updatedUser } : f));
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('home');
  };

  // Event & Lead Handlers
  const handleInterest = (offerId: string, partnerId: string, offerTitle: string, date?: string) => {
    if (!user) { navigate('login'); return; }
    
    // Create lead record for Admin/Partner tracking
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      partnerId,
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
    
    // Add to user's personal learning path
    const updatedUser = {
        ...user,
        learningPath: user.learningPath?.find((i:any) => i.id === offerId) 
          ? user.learningPath 
          : [...(user.learningPath || []), { id: offerId, title: offerTitle, date: date || 'Upcoming', type: 'Event', partnerName: partnerId }]
    };
    handleUpdateUser(updatedUser);
    alert(`Success! "${offerTitle}" added to your Learning Path.`);
  };

  const handleLiveRegister = (eventId: string, eventTitle: string) => {
    if (!user) { navigate('login'); return; }
    if (user.liveRegistrations?.includes(eventId)) return;
    handleUpdateUser({
      ...user,
      liveRegistrations: [...(user.liveRegistrations || []), eventId]
    });
    alert(`Success! Reminder set for "${eventTitle}".`);
  };

  const handleGuestRSVP = (name: string, phone: string, offerTitle: string, partnerId: string) => {
    const newLead: Lead = {
      id: `lead-guest-${Date.now()}`,
      partnerId,
      userName: name,
      userEmail: 'Guest User',
      userPhone: phone,
      userCategory: "Guest",
      userRating: 0,
      userLocation: "Unknown",
      offerTitle: `[GUEST RSVP] ${offerTitle}`,
      timestamp: new Date().toLocaleString(),
      status: 'New',
      isRevealed: false,
      isGuest: true
    };
    setGlobalLeads(prev => [...prev, newLead]);
  };

  const renderPage = () => {
    if (currentPage.startsWith('industry/')) {
      const industry = currentPage.split('/')[1];
      return <IndustryLanding industry={industry} onNavigate={navigate} />;
    }
    switch (currentPage) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'freelancers': return <Freelancers freelancers={freelancers} user={user} onNavigate={navigate} onStartChat={() => navigate('dashboard')} />;
      case 'jobs': return <Jobs jobs={jobs} user={user} onNavigate={navigate} />;
      case 'blog': return <Blog onNavigate={navigate} />;
      case 'academy': return <FreelancerAcademy user={user} onNavigate={navigate} onUpdateUser={handleUpdateUser} onInterest={handleInterest} />;
      case 'data-protection': return <DataProtection onNavigate={navigate} />;
      case 'admin-review': return user?.role === UserRole.ADMIN ? (
          <AdminReview 
            user={user} 
            onNavigate={navigate} 
            freelancers={freelancers} 
            jobs={jobs} 
            onUpdateFreelancers={setFreelancers}
            onUpdateJobs={setJobs}
          />
        ) : <Login onLogin={handleLogin} onNavigate={navigate} />;
      case 'partner-dashboard':
      case 'dashboard': return user ? (
        <Dashboard 
          user={user} 
          onNavigate={navigate} 
          onUpdateUser={handleUpdateUser} 
          allLeads={globalLeads}
          conversations={conversations} 
          onSendMessage={() => {}} 
          onPostJob={(job) => setJobs(prev => [job, ...prev])}
        />
      ) : <Login onLogin={handleLogin} onNavigate={navigate} />;
      case 'register': return <Register onRegister={handleLogin} onNavigate={navigate} />;
      case 'login': return <Login onLogin={handleLogin} onNavigate={navigate} />;
      case 'events': return <EventsPage user={user} onNavigate={navigate} onInterest={handleInterest} onLiveRegister={handleLiveRegister} onGuestRSVP={handleGuestRSVP} />;
      case 'podcast': return <PodcastPage onNavigate={navigate} />;
      case 'community': return <CommunityPage onNavigate={navigate} />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-light">
      {currentPage !== 'admin-review' && <Navbar currentPage={currentPage} onNavigate={navigate} user={user} onLogout={handleLogout} />}
      <main className="flex-grow">{renderPage()}</main>
      {currentPage !== 'admin-review' && <Footer onNavigate={navigate} />}
      <WhatsAppButton />
      <SupportChatbot />
    </div>
  );
};

export default App;
