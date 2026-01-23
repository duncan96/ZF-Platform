
import React, { useState, useMemo } from 'react';
import { MOCK_COURSES, MOCK_PARTNERS, MOCK_LEADERBOARD, MOCK_LIVE_EVENTS, MOCK_COMMENTS, MOCK_FREELANCERS } from '../constants';
import { Course, PartnerHub, LeaderboardEntry, Quiz, LiveEvent, Comment, Freelancer, Module, Resource, PartnerOffer } from '../types';

interface FreelancerAcademyProps {
  onNavigate: (page: string) => void;
  user?: any;
  onUpdateUser?: (updatedUser: any) => void;
  onInterest: (offerId: string, partnerId: string, offerTitle: string, date?: string) => void;
}

const PROVIDER_INSTRUCTIONS = {
  MTN: {
    ussd: '*115#',
    steps: ['Select 1: Pay Merchant', 'Select 2: Retailer', 'Enter ID: 979367', 'Enter Amount', 'Confirm with PIN'],
    color: 'bg-yellow-400',
    textColor: 'text-black'
  },
  Airtel: {
    ussd: '*778#',
    steps: ['Select 4: Make Payment', 'Select 5: Goods & Services', 'Enter Merchant Name: ZF', 'Enter Amount', 'Confirm with PIN'],
    color: 'bg-red-600',
    textColor: 'text-white'
  },
  Zamtel: {
    ussd: '*344#',
    steps: ['Select 3: Pay Merchant', 'Select 2: Pay Bill', 'Enter Merchant ID: 8822', 'Enter Amount', 'Confirm with PIN'],
    color: 'bg-blue-600',
    textColor: 'text-white'
  }
};

const FreelancerAcademy: React.FC<FreelancerAcademyProps> = ({ onNavigate, user, onUpdateUser, onInterest }) => {
  const [activeTab, setActiveTab] = useState<'Courses' | 'Live' | 'Leaderboard' | 'Pass'>('Courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [watchingCourse, setWatchingCourse] = useState<Course | null>(null);
  const [isPayingPass, setIsPayingPass] = useState(false);
  const [isPayingCourse, setIsPayingCourse] = useState(false);
  const [paymentStep, setPaymentStep] = useState(1);
  const [provider, setProvider] = useState<'MTN' | 'Airtel' | 'Zamtel' | null>(null);
  const [txId, setTxId] = useState('');
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpSkill, setLevelUpSkill] = useState('');

  const isCourseUnlocked = (courseId: string) => {
    return user?.isMasteryPassActive || user?.unlockedCourses?.includes(courseId);
  };

  const handleStartCourse = (course: Course) => {
    if (!user) {
      onNavigate('login');
      return;
    }

    if (isCourseUnlocked(course.id)) {
      setWatchingCourse(course);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSelectedCourse(course);
      setPaymentStep(1);
      setProvider(null);
      setTxId('');
    }
  };

  const handleProcessCoursePayment = () => {
    if (!txId || txId.length < 5) { alert("Please enter a valid Transaction ID."); return; }
    setIsPayingCourse(true);
    setTimeout(() => {
      setIsPayingCourse(false);
      if (selectedCourse && onUpdateUser) {
        const updatedUser = {
            ...user,
            unlockedCourses: [...(user.unlockedCourses || []), selectedCourse.id]
        };
        onUpdateUser(updatedUser);
        alert(`Masterclass Unlocked! You now have lifetime access to "${selectedCourse.title}".`);
        setWatchingCourse(selectedCourse);
        setSelectedCourse(null);
      }
    }, 2500);
  };

  const handleSubscribePass = () => {
    if (!txId || txId.length < 5) { alert("Please enter a valid Transaction ID."); return; }
    setIsPayingPass(true);
    setTimeout(() => {
        setIsPayingPass(false);
        if (onUpdateUser) {
            onUpdateUser({ ...user, isMasteryPassActive: true });
        }
        alert("Mastery Pass Activated! All current and future premium courses are now free for you.");
        setActiveTab('Courses');
    }, 2500);
  };

  return (
    <div className="bg-white min-h-screen">
      {watchingCourse ? (
        <div className="bg-neutral-light min-h-screen pb-32">
          <div className="bg-brand-navy py-12 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <button 
                onClick={() => setWatchingCourse(null)}
                className="mb-8 text-brand-teal font-black text-[10px] uppercase tracking-widest flex items-center hover:translate-x-[-4px] transition-transform"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                Back to Academy Directory
              </button>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                  <span className="text-brand-teal font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Currently Watching</span>
                  <h1 className="text-3xl md:text-5xl font-display font-black leading-tight">{watchingCourse.title}</h1>
                  <p className="text-gray-400 mt-4 font-medium">Instructor: {watchingCourse.instructorName}</p>
                </div>
                <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl backdrop-blur-sm">
                   <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-1">Your Progress</p>
                   <div className="flex items-center gap-4">
                      <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-teal w-[15%]"></div>
                      </div>
                      <span className="text-xs font-bold">15% Complete</span>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                   <div className="aspect-video bg-black rounded-[3rem] overflow-hidden shadow-2xl relative group border-8 border-white">
                      <div className="absolute inset-0 flex items-center justify-center bg-brand-navy/60 group-hover:bg-brand-navy/20 transition-all cursor-pointer">
                         <div className="w-24 h-24 bg-brand-teal text-brand-navy rounded-full flex items-center justify-center text-4xl shadow-2xl transition-transform group-hover:scale-110">▶</div>
                      </div>
                      <div className="absolute bottom-10 left-10 right-10">
                         <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between text-[10px] font-black text-white uppercase tracking-widest">
                            <span>Module 1: The Introduction</span>
                            <span>12:45 / 45:00</span>
                         </div>
                      </div>
                   </div>

                   <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm">
                      <h3 className="text-2xl font-display font-black text-brand-navy mb-6">Course Briefing</h3>
                      <p className="text-gray-600 leading-relaxed mb-8">{watchingCourse.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="p-6 bg-neutral-light rounded-3xl">
                            <h4 className="font-bold text-brand-navy mb-4">Instructor Tips</h4>
                            <ul className="space-y-3 text-sm text-gray-500 italic">
                               <li>"Always check for network stability before live sessions."</li>
                               <li>"Keep your NRC handy for verification milestones."</li>
                            </ul>
                         </div>
                         <div className="p-6 bg-brand-teal/5 rounded-3xl border border-brand-teal/10">
                            <h4 className="font-bold text-brand-navy mb-4">Mastery Resources</h4>
                            <div className="space-y-3">
                               {watchingCourse.resources?.map(r => (
                                 <button key={r.id} className="w-full text-left p-3 bg-white rounded-xl text-xs font-bold text-gray-600 hover:text-brand-teal transition-colors flex items-center gap-3">
                                    <span className="text-lg">📄</span> {r.title}
                                 </button>
                               ))}
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="space-y-8">
                   <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
                      <div className="p-8 border-b border-gray-50 bg-neutral-light">
                         <h3 className="font-display font-black text-brand-navy uppercase tracking-widest text-xs">Curriculum Modules</h3>
                      </div>
                      <div className="divide-y divide-gray-50 max-h-[500px] overflow-y-auto">
                         {watchingCourse.modules?.map((m, i) => (
                           <div key={m.id} className={`p-6 flex items-center gap-4 hover:bg-neutral-light transition-all cursor-pointer ${i === 0 ? 'bg-brand-teal/5' : ''}`}>
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ${i === 0 ? 'bg-brand-teal text-brand-navy' : 'bg-gray-100 text-gray-400'}`}>
                                 {i + 1}
                              </div>
                              <div className="flex-1">
                                 <p className={`text-sm font-bold ${i === 0 ? 'text-brand-navy' : 'text-gray-600'}`}>{m.title}</p>
                                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{m.duration}</p>
                              </div>
                              {i === 0 && <span className="text-brand-teal text-xs animate-pulse">Now Playing</span>}
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      ) : (
        <>
          <section className="bg-brand-navy pt-24 pb-32 relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/20 text-brand-teal font-black text-[10px] uppercase tracking-[0.3em] mb-6 border border-brand-teal/20">Zambian Creator Hub</span>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white leading-tight mb-8 tracking-tighter">Freelancer <span className="text-brand-teal italic">Academy.</span></h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">Structured learning paths to take you from local freelancer to global professional.</p>
            </div>
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
              <div className="grid grid-cols-12 grid-rows-12 h-full">
                {[...Array(144)].map((_, i) => <div key={i} className="border border-white"></div>)}
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-40">
             <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-wrap gap-2">
                {[
                  { id: 'Courses', label: 'Masterclasses', icon: '🎓' },
                  { id: 'Pass', label: 'Mastery Pass', icon: '👑' },
                  { id: 'Live', label: 'Live Events', icon: '🔴' },
                  { id: 'Leaderboard', label: 'Leaderboard', icon: '🏆' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all flex items-center space-x-3 ${activeTab === tab.id ? 'bg-brand-navy text-white shadow-lg scale-105' : 'text-gray-400 hover:bg-neutral-light'}`}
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {MOCK_COURSES.map((course) => {
                    const unlocked = isCourseUnlocked(course.id);
                    return (
                      <div key={course.id} className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group">
                        <div className="aspect-video relative overflow-hidden">
                          <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          {course.isPremium && !unlocked && (
                             <div className="absolute top-6 left-6 bg-gold text-brand-navy px-5 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">Premium</div>
                          )}
                          {unlocked && (
                             <div className="absolute top-6 left-6 bg-emerald text-brand-navy px-5 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">Unlocked</div>
                          )}
                        </div>
                        <div className="p-10 flex flex-col flex-1">
                          <div className="flex justify-between items-center mb-4">
                             <span className="text-brand-teal font-black text-[10px] uppercase tracking-widest bg-brand-teal/5 px-3 py-1 rounded-lg">{course.category}</span>
                             <span className="text-[10px] font-bold text-gray-400 uppercase">{course.duration}</span>
                          </div>
                          <h4 className="text-2xl font-display font-black text-brand-navy mb-8 leading-tight group-hover:text-brand-teal transition-colors flex-1">{course.title}</h4>
                          <button 
                            onClick={() => handleStartCourse(course)}
                            className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl active:scale-95 ${unlocked ? 'bg-brand-navy text-white hover:bg-brand-teal' : 'bg-white border-2 border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-brand-navy'}`}
                          >
                            {unlocked ? 'Resume Learning' : `Enroll for K${course.price}`}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'Pass' && (
               <div className="max-w-4xl mx-auto px-4 animate-in zoom-in-95 duration-500">
                  <div className="bg-brand-navy rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_40px_100px_rgba(11,21,33,0.3)] border border-brand-teal/20">
                     <div className="relative z-10">
                        <div className="w-24 h-24 bg-brand-teal text-brand-navy rounded-full flex items-center justify-center text-5xl mx-auto mb-10 shadow-[0_0_50px_rgba(136,201,185,0.4)]">👑</div>
                        <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6 leading-tight">Elite <span className="text-brand-teal italic">Mastery Pass.</span></h2>
                        <p className="text-gray-400 text-xl mb-12 max-w-xl mx-auto font-light">One payment. Lifetime access to all premium Zambian creator content. No recurring fees.</p>
                        
                        <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-16">
                           <div className="text-center">
                              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Individual Cost</p>
                              <p className="text-3xl font-display font-black text-white line-through opacity-30">K1,200+</p>
                           </div>
                           <div className="text-center bg-white/5 p-6 rounded-[2.5rem] border border-white/10 scale-110">
                              <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-2">Mastery Price</p>
                              <p className="text-6xl font-display font-black text-white leading-none">K350</p>
                           </div>
                        </div>

                        <button 
                          onClick={() => {
                            if (!user) { onNavigate('login'); return; }
                            if (user.isMasteryPassActive) { alert("You already have an active Mastery Pass!"); return; }
                            setPaymentStep(1); setProvider(null); setTxId(''); setActiveTab('Pass');
                          }}
                          className="bg-brand-teal text-brand-navy px-16 py-6 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-2xl active:scale-95"
                        >
                           {user?.isMasteryPassActive ? 'Pass Active ✓' : 'Get Mastery Pass'}
                        </button>
                     </div>
                     <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-teal/5 rounded-full -mr-64 -mt-64 blur-[120px]"></div>
                  </div>
               </div>
            )}

            {activeTab === 'Live' && (
              <div className="max-w-7xl mx-auto px-4 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  {MOCK_LIVE_EVENTS.map(event => (
                    <div key={event.id} className="bg-white rounded-[4rem] border border-gray-100 overflow-hidden shadow-2xl">
                       <div className="aspect-video bg-brand-navy relative">
                          <iframe className="w-full h-full" src={event.embedUrl} title={event.title} frameBorder="0" allowFullScreen></iframe>
                       </div>
                       <div className="p-12">
                          <h3 className="text-3xl font-display font-black text-brand-navy mb-4">{event.title}</h3>
                          <p className="text-brand-teal font-black text-xs uppercase tracking-widest mb-6">Host: {event.host} • {event.startTime}</p>
                          <p className="text-gray-500 leading-relaxed italic">"{event.description}"</p>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Leaderboard' && (
               <div className="max-w-3xl mx-auto px-4 animate-in slide-in-from-bottom-8 duration-500">
                  <div className="bg-white rounded-[4rem] shadow-2xl border border-gray-100 overflow-hidden">
                     <div className="bg-brand-navy p-10 text-white text-center">
                        <h2 className="text-3xl font-display font-black mb-2">Knowledge Leaderboard</h2>
                        <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em]">Weekly Excellence Recognition</p>
                     </div>
                     <div className="divide-y divide-gray-50">
                        {MOCK_LEADERBOARD.map((entry, idx) => (
                           <div key={entry.id} className="p-8 flex items-center justify-between group hover:bg-neutral-light transition-all">
                              <div className="flex items-center gap-8">
                                 <span className={`text-2xl font-black ${idx === 0 ? 'text-gold' : 'text-gray-300'}`}>#{idx + 1}</span>
                                 <img src={entry.avatar} className="w-16 h-16 rounded-2xl object-cover border-4 border-white shadow-xl" alt={entry.name} />
                                 <div>
                                    <h4 className="text-xl font-bold text-brand-navy">{entry.name}</h4>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{entry.province} Province</p>
                                 </div>
                              </div>
                              <div className="text-right">
                                 <p className="text-2xl font-black text-brand-navy">{entry.points}</p>
                                 <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest">Mastery Points</p>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            )}
          </div>

          {/* Unified Payment Gateway Modal */}
          {(selectedCourse || (activeTab === 'Pass' && !user?.isMasteryPassActive)) && (
             <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-xl animate-in fade-in duration-300 overflow-y-auto">
                <div className="max-w-4xl w-full bg-white rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row">
                   <button onClick={() => { setSelectedCourse(null); if (activeTab === 'Pass') setActiveTab('Courses'); }} className="absolute top-8 right-8 z-10 text-gray-400 hover:text-red-500 transition-colors">✕</button>
                   
                   {/* Left: Product & Pricing */}
                   <div className="w-full md:w-1/2 bg-neutral-light p-12 flex flex-col justify-between">
                      <div>
                        <div className="w-16 h-16 bg-brand-teal/20 rounded-2xl flex items-center justify-center text-3xl mb-8">
                           {selectedCourse ? '🎓' : '👑'}
                        </div>
                        <h3 className="text-3xl font-display font-black text-brand-navy leading-tight mb-4">
                           {selectedCourse ? selectedCourse.title : 'Elite Mastery Pass'}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-8">
                           {selectedCourse ? `Master this ${selectedCourse.category} skill with lifetime access and certification.` : 'Unlock all present and future masterclasses on the platform for one simple fee.'}
                        </p>
                      </div>

                      <div className="bg-brand-navy p-8 rounded-[2.5rem] text-white relative overflow-hidden">
                         <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-2">Total Payable</p>
                         <p className="text-6xl font-display font-black leading-none">K{selectedCourse ? selectedCourse.price : '350'}</p>
                         <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full -mr-12 -mt-12 blur-2xl"></div>
                      </div>
                   </div>

                   {/* Right: Payment Processor */}
                   <div className="w-full md:w-1/2 p-12">
                      <h4 className="text-[10px] font-black text-brand-navy uppercase tracking-[0.2em] mb-8">Select Payment Provider</h4>
                      <div className="grid grid-cols-3 gap-4 mb-10">
                        {Object.keys(PROVIDER_INSTRUCTIONS).map(m => (
                          <button 
                             key={m} 
                             onClick={() => setProvider(m as any)} 
                             className={`p-4 rounded-2xl border-2 transition-all font-black text-xs flex flex-col items-center gap-2 ${provider === m ? 'border-brand-teal bg-brand-teal/5 text-brand-teal' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                          >
                             <div className={`w-8 h-8 rounded-lg ${(PROVIDER_INSTRUCTIONS as any)[m].color} flex items-center justify-center text-[10px] font-black ${(PROVIDER_INSTRUCTIONS as any)[m].textColor}`}>{m.charAt(0)}</div>
                             {m}
                          </button>
                        ))}
                      </div>

                      {provider && (
                        <div className="animate-in slide-in-from-bottom-4 duration-500">
                           <div className="bg-neutral-light p-6 rounded-3xl border border-gray-100 mb-8">
                              <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-3">Instructions</p>
                              <p className="text-sm font-bold text-brand-navy mb-4">Dial <span className="text-lg text-brand-teal">{(PROVIDER_INSTRUCTIONS as any)[provider].ussd}</span> on your phone</p>
                              <div className="space-y-3">
                                 {(PROVIDER_INSTRUCTIONS as any)[provider].steps.map((step: string, i: number) => (
                                    <div key={i} className="flex items-center gap-3 text-[11px] text-gray-600">
                                       <span className="w-4 h-4 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[8px] font-black">{i + 1}</span>
                                       {step}
                                    </div>
                                 ))}
                              </div>
                           </div>

                           <div className="space-y-6">
                              <div className="space-y-2">
                                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Transaction ID from SMS</label>
                                 <input 
                                    required
                                    value={txId} 
                                    onChange={(e) => setTxId(e.target.value)} 
                                    type="text" 
                                    placeholder="e.g. 102938475" 
                                    className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all font-mono text-sm" 
                                 />
                              </div>

                              <button 
                                onClick={selectedCourse ? handleProcessCoursePayment : handleSubscribePass} 
                                disabled={isPayingCourse || isPayingPass || !txId}
                                className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
                              >
                                 {(isPayingCourse || isPayingPass) ? (
                                    <>
                                       <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span>
                                       <span>Verifying {provider} Gateway...</span>
                                    </>
                                 ) : 'Complete Purchase'}
                              </button>
                              <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest leading-relaxed">Verification typically takes 2-5 minutes. Your access will activate instantly upon confirmation.</p>
                           </div>
                        </div>
                      )}
                   </div>
                </div>
             </div>
          )}
        </>
      )}
    </div>
  );
};

export default FreelancerAcademy;
