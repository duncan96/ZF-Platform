import React, { useState, useMemo } from 'react';
import { MOCK_COURSES, MOCK_PARTNERS, MOCK_LEADERBOARD, MOCK_LIVE_EVENTS, MOCK_COMMENTS, MOCK_FREELANCERS } from '../constants';
import { Course, PartnerHub, LeaderboardEntry, Quiz, LiveEvent, Comment, Freelancer, Module, Resource, PartnerOffer } from '../types';

interface FreelancerAcademyProps {
  onNavigate: (page: string) => void;
  user?: any;
  onUpdateUser?: (updatedUser: any) => void;
  onInterest: (offerId: string, partnerId: string, offerTitle: string, date?: string) => void;
}

const FreelancerAcademy: React.FC<FreelancerAcademyProps> = ({ onNavigate, user, onUpdateUser, onInterest }) => {
  const [activeTab, setActiveTab] = useState<'Courses' | 'Live' | 'Leaderboard' | 'Pass'>('Courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [watchingCourse, setWatchingCourse] = useState<Course | null>(null);
  const [isPayingPass, setIsPayingPass] = useState(false);
  const [isPayingCourse, setIsPayingCourse] = useState(false);
  const [paymentStep, setPaymentStep] = useState(1);
  const [provider, setProvider] = useState<'MTN' | 'Airtel' | 'Zamtel' | null>(null);
  const [txId, setTxId] = useState('');
  const [unlockedCourses, setUnlockedCourses] = useState<string[]>([]);

  // Mock Partner Offers that might appear in the Academy
  const [academyOffers] = useState<PartnerOffer[]>([
    {
      id: 'off-mock-1',
      partnerId: 'p1',
      title: 'Zambian Developer Starter Pack',
      description: 'Free hosting and domain credits for local tech projects.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800',
      destinationUrl: 'https://hosting.zm/starter',
      placement: 'Freelancer Academy',
      clicks: 890,
      interests: 120,
      status: 'Live',
      date: 'Rolling Enrollment'
    }
  ]);

  // Lead Tracking State
  const [trackingLeads, setTrackingLeads] = useState<string[]>([]);

  // Discussion State
  const [commentInput, setCommentInput] = useState('');
  const [localComments, setLocalComments] = useState<Record<string, Comment[]>>(MOCK_COMMENTS);

  // Live Events State
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);

  // Mastery Quiz State
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpSkill, setLevelUpSkill] = useState('');

  // Knowledge Points State
  const [knowledgePoints, setKnowledgePoints] = useState(user?.points || 0);

  const isCourseUnlocked = (courseId: string) => {
    return user?.isMasteryPassActive || unlockedCourses.includes(courseId);
  };

  const handleStartCourse = (course: Course) => {
    if (!user) {
      onNavigate('login');
      return;
    }
    setWatchingCourse(course);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockCourse = (course: Course) => {
    setSelectedCourse(course);
    setPaymentStep(1);
    setProvider(null);
    setTxId('');
  };

  const handleProcessCoursePayment = () => {
    if (!txId) { alert("Please enter Transaction ID."); return; }
    setIsPayingCourse(true);
    setTimeout(() => {
      setIsPayingCourse(false);
      if (selectedCourse) {
        setUnlockedCourses([...unlockedCourses, selectedCourse.id]);
        alert(`Success! "${selectedCourse.title}" unlocked via MoMo.`);
        setSelectedCourse(null);
      }
    }, 2000);
  };

  const handleSubscribePass = () => {
    if (!txId) { alert("Please enter Transaction ID."); return; }
    setIsPayingPass(true);
    setTimeout(() => {
        setIsPayingPass(false);
        if (onUpdateUser) {
            onUpdateUser({ ...user, isMasteryPassActive: true });
        }
        alert("Welcome to Mastery Pass! All premium courses are now unlocked.");
        setActiveTab('Courses');
    }, 2000);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !watchingCourse) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      userName: user?.name || 'Anonymous',
      userAvatar: user?.avatar || 'https://picsum.photos/seed/anon/100/100',
      text: commentInput.trim(),
      timestamp: 'Just now'
    };
    setLocalComments(prev => ({
      ...prev,
      [watchingCourse.id]: [newComment, ...(prev[watchingCourse.id] || [])]
    }));
    setCommentInput('');
  };

  const handleStartQuiz = (course: Course) => {
    if (!user) { onNavigate('login'); return; }
    if (course.quiz) {
      setActiveQuiz(course.quiz);
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setShowQuizResults(false);
    }
  };

  const handleAnswerQuestion = (optionIndex: number) => {
    const nextAnswers = [...userAnswers, optionIndex];
    setUserAnswers(nextAnswers);
    if (currentQuestionIndex + 1 < (activeQuiz?.questions.length || 0)) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowQuizResults(true);
      const score = nextAnswers.filter((ans, i) => ans === activeQuiz?.questions[i].correctIndex).length;
      if ((score / activeQuiz!.questions.length) >= 0.8) {
        triggerLevelUp(activeQuiz!.skillName);
      }
    }
  };

  const triggerLevelUp = (skill: string) => {
    setShowLevelUp(true);
    setLevelUpSkill(skill);
    if (user && onUpdateUser) {
      const currentVerified = user.verifiedSkills || [];
      if (!currentVerified.includes(skill)) {
        onUpdateUser({
          ...user,
          verifiedSkills: [...currentVerified, skill],
          points: (user.points || 0) + 200
        });
        setKnowledgePoints(prev => prev + 200);
      }
    }
    setTimeout(() => {
      setShowLevelUp(false);
      setActiveQuiz(null);
    }, 4000);
  };

  const handlePartnerRegistration = (partner: PartnerHub) => {
    if (!user) {
      onNavigate('login');
      return;
    }
    setTrackingLeads(prev => [...prev, partner.id]);
    // Notify via central interest handler
    onInterest(partner.id, partner.name, partner.workshopTitle, partner.date);
  };

  const handleOfferClick = (offer: PartnerOffer) => {
      // Simulate DB Tracking save
      console.log(`Tracking Offer Click: User ${user?.id || 'Anon'} -> Partner ${offer.partnerId} (Academy Offers)`);
      window.open(offer.destinationUrl, '_blank');
  };

  const studyBuddy = useMemo(() => {
    if (!watchingCourse || !user?.location) return null;
    return MOCK_FREELANCERS.find(f => 
      f.location.toLowerCase().includes(user.location.toLowerCase()) && 
      f.name !== user.name
    );
  }, [watchingCourse, user]);

  return (
    <div className="bg-white min-h-screen">
      {watchingCourse ? (
        <div className="bg-neutral-light min-h-screen pb-32">
          {/* Course View Header */}
          <div className="bg-brand-navy py-10 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <button 
                onClick={() => setWatchingCourse(null)}
                className="mb-6 text-brand-teal font-black text-[10px] uppercase tracking-widest flex items-center hover:translate-x-[-4px] transition-transform"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                Academy Directory
              </button>
              <h1 className="text-3xl md:text-5xl font-display font-black leading-tight mb-2">{watchingCourse.title}</h1>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-12 text-center py-20">
             <p className="text-gray-400">Classroom content active. Progress tracked in real-time.</p>
             <button onClick={() => setWatchingCourse(null)} className="mt-8 text-brand-teal font-black uppercase tracking-widest hover:underline">Back to Academy</button>
          </div>
        </div>
      ) : (
        <>
          {/* Academy Main View */}
          <section className="bg-brand-navy pt-20 pb-32 relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/20 text-brand-teal font-black text-[10px] uppercase tracking-[0.3em] mb-6">Zambian Creator Hub</span>
              <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-tight mb-8">Freelancer <span className="text-brand-teal italic">Academy.</span></h1>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-40">
             <div className="bg-white p-2 rounded-[2rem] shadow-2xl border border-gray-100 flex flex-wrap gap-2">
                {[
                  { id: 'Courses', label: 'Masterclasses', icon: '🎓' },
                  { id: 'Pass', label: 'Mastery Pass', icon: '👑' },
                  { id: 'Live', label: 'Live Events', icon: '🔴' },
                  { id: 'Leaderboard', label: 'Leaderboard', icon: '🏆' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all flex items-center space-x-3 ${activeTab === tab.id ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-400 hover:bg-neutral-light'}`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
             </div>
          </div>

          <div className="py-24">
            {activeTab === 'Courses' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Partner Offers Grid */}
                  {academyOffers.map(offer => (
                    <div key={offer.id} className="bg-brand-teal/5 border-2 border-brand-teal rounded-[2.5rem] p-8 flex flex-col relative overflow-hidden group">
                        <div className="absolute top-4 right-4 bg-brand-navy text-white px-3 py-1 rounded-full text-[8px] font-black uppercase">Partner Offer</div>
                        <h4 className="text-xl font-display font-black text-brand-navy mb-4 leading-tight">{offer.title}</h4>
                        <p className="text-gray-600 text-xs mb-8 flex-1 leading-relaxed">{offer.description}</p>
                        <div className="flex flex-col gap-3">
                           <button 
                              onClick={() => onInterest(offer.id, offer.partnerId, offer.title, offer.date)}
                              className="w-full bg-brand-teal text-brand-navy py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white border-2 border-transparent hover:border-brand-teal transition-all flex items-center justify-center gap-2 shadow-xl"
                           >
                              <span>I'm Interested</span>
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                           </button>
                           <button 
                              onClick={() => handleOfferClick(offer)}
                              className="w-full bg-brand-navy text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-teal transition-all flex items-center justify-center gap-2 shadow-xl"
                           >
                              <span>Claim Offer</span>
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                           </button>
                        </div>
                    </div>
                  ))}

                  {MOCK_COURSES.map((course) => {
                    const isUnlocked = isCourseUnlocked(course.id);
                    return (
                      <div key={course.id} className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group">
                        <div className="aspect-video relative overflow-hidden">
                          <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          {course.isPremium && !isUnlocked && (
                             <div className="absolute top-4 left-4 bg-gold text-brand-navy px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg">Premium</div>
                          )}
                        </div>
                        <div className="p-8 flex flex-col flex-1">
                          <span className="text-brand-teal font-black text-[10px] uppercase tracking-widest mb-2">{course.category}</span>
                          <h4 className="text-2xl font-display font-black text-brand-navy mb-4 leading-tight group-hover:text-brand-teal transition-colors flex-1">{course.title}</h4>
                          <button 
                            onClick={() => handleStartCourse(course)}
                            className="w-full bg-brand-navy text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-teal transition-all shadow-lg mt-auto"
                          >
                            {isUnlocked ? 'Continue Learning' : 'Preview Course'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {/* ... Other Academy Tabs ... */}
          </div>

          {/* Partner Hubs Section (Academy Footer) */}
          <section className="py-24 bg-neutral-light/50 border-t border-gray-100">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                   <div>
                      <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.3em] mb-4">Ecosystem Collaboration</h2>
                      <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-navy">Partner <span className="text-brand-teal italic">Hubs.</span></h3>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {MOCK_PARTNERS.map((hub) => (
                      <div key={hub.id} className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all flex flex-col group h-full">
                         <div className="flex items-center gap-4 mb-8">
                            <img src={hub.logo} className="w-16 h-16 rounded-2xl object-cover border border-gray-50 shadow-inner group-hover:scale-110 transition-transform" alt={hub.name} />
                            <div>
                               <h4 className="font-black text-brand-navy text-sm uppercase tracking-tight">{hub.name}</h4>
                               <p className="text-[10px] text-brand-teal font-black uppercase tracking-widest mt-1">Verified Training Partner</p>
                            </div>
                         </div>
                         <h3 className="text-xl font-display font-black text-brand-navy mb-6 leading-tight flex-1">{hub.workshopTitle}</h3>
                         <div className="flex flex-col gap-2 mt-auto">
                            <button 
                                onClick={() => handlePartnerRegistration(hub)}
                                className="w-full bg-brand-navy text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl active:scale-95"
                            >
                                Register for Physical Class
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </section>
        </>
      )}
    </div>
  );
};

export default FreelancerAcademy;