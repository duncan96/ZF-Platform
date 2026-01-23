
import React, { useState, useMemo } from 'react';
import { MOCK_LIVE_EVENTS, MOCK_CALENDAR_EVENTS, CalendarEvent } from '../constants';

interface EventsPageProps {
  user: any;
  onNavigate: (page: string) => void;
  onInterest: (offerId: string, partnerId: string, offerTitle: string, date?: string) => void;
  onLiveRegister: (eventId: string, eventTitle: string) => void;
  onGuestRSVP: (name: string, phone: string, offerTitle: string, partnerId: string) => void;
}

const EventsPage: React.FC<EventsPageProps> = ({ user, onNavigate, onInterest, onLiveRegister, onGuestRSVP }) => {
  const [filter, setFilter] = useState<'All' | 'Workshops' | 'Networking' | 'Agri-Trade Shows' | 'Tech Meetups'>('All');
  
  // Guest Flow States
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [guestData, setGuestData] = useState({ name: '', phone: '' });
  const [activeEventForGuest, setActiveEventForGuest] = useState<CalendarEvent | null>(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [isSubmittingGuest, setIsSubmittingGuest] = useState(false);

  const categories = ['All', 'Workshops', 'Networking', 'Agri-Trade Shows', 'Tech Meetups'];

  const filteredEvents = useMemo(() => {
    if (filter === 'All') return MOCK_CALENDAR_EVENTS;
    return MOCK_CALENDAR_EVENTS.filter(ev => ev.category === filter);
  }, [filter]);

  const handleInterested = (event: CalendarEvent) => {
    if (!user) {
      setActiveEventForGuest(event);
      setShowGuestModal(true);
    } else {
      onInterest(event.id, 'admin', event.title, event.date);
    }
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestData.name || !guestData.phone || !activeEventForGuest) return;
    setIsSubmittingGuest(true);
    
    // Analytics Tracking
    console.log('[Analytics] Guest RSVP Submission:', {
      eventTitle: activeEventForGuest.title,
      partnerId: 'admin',
      timestamp: new Date().toISOString()
    });

    setTimeout(() => {
      onGuestRSVP(guestData.name, guestData.phone, activeEventForGuest.title, 'admin');
      setIsSubmittingGuest(false);
      setShowGuestModal(false);
      setShowSuccessPopup(true);
    }, 1500);
  };

  const getNudgeText = (category: string) => {
    switch (category) {
      case 'Tech Meetups':
      case 'Workshops':
        return "Coding is better when you get paid for it. Join our dev community and start bidding for local projects.";
      case 'Agri-Trade Shows':
        return "Don't just farm—monetize. Join Zambia Freelancers to connect with bulk buyers and agro-tech consultants.";
      default:
        return "Don't just create—monetize. Build your portfolio here and let Zambian clients find you.";
    }
  };

  const getSuggestedLesson = (category: string) => {
    switch (category) {
      case 'Tech Meetups':
      case 'Workshops':
        return "Intro to Local Tech Scaling";
      case 'Agri-Trade Shows':
        return "Agro-Business Foundations";
      case 'Legal':
        return "PACRA & ZRA Basics for Creatives";
      default:
        return "Digital Monetization for Zambian Creatives";
    }
  };

  return (
    <div className="bg-neutral-light min-h-screen relative">
      {/* Sticky Conversion CTA for Public View */}
      {!user && (
        <div className="fixed bottom-0 left-0 w-full z-[100] p-4 animate-in slide-in-from-bottom-full duration-500">
           <div className="max-w-4xl mx-auto bg-brand-navy rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-brand-teal/20 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-white text-sm font-medium">Enjoying this event? <span className="text-brand-teal font-bold italic">Learn how to turn this skill into a full-time income.</span></p>
              <button 
                onClick={() => onNavigate('register')}
                className="bg-brand-teal text-brand-navy px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all whitespace-nowrap shadow-xl"
              >
                Join as a Freelancer
              </button>
           </div>
        </div>
      )}

      {/* Guest Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-xl">
           <div className="max-w-lg w-full bg-white rounded-[4rem] p-12 text-center shadow-2xl animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-brand-teal text-brand-navy rounded-3xl flex items-center justify-center mx-auto mb-8 text-4xl shadow-xl">🇿🇲</div>
              <h2 className="text-3xl font-display font-black text-brand-navy mb-4">Your spot is reserved!</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Did you know? <span className="font-bold text-brand-navy">80% of our attendees are Certified Zambian Freelancers.</span> Join them today to get exclusive job alerts and higher pay.
              </p>
              
              <div className="bg-brand-teal/5 p-6 rounded-3xl border border-brand-teal/10 mb-10 text-left relative overflow-hidden group">
                 <div className="relative z-10">
                    <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-2 flex items-center">
                       <span className="mr-2">🎓</span> Recommended Academy Lesson
                    </p>
                    <p className="text-sm font-bold text-brand-navy leading-tight mb-3">
                       {getSuggestedLesson(activeEventForGuest?.category || '')}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed italic">
                       "While you wait for the event, check out this 5-minute intro lesson on our Academy. It’s free for all registered members!"
                    </p>
                 </div>
                 <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
              </div>

              <div className="flex flex-col gap-4">
                 <button 
                  onClick={() => onNavigate('register')}
                  className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center space-x-3"
                 >
                   <span>I want to become a Pro</span>
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                 </button>
                 <button 
                  onClick={() => setShowSuccessPopup(false)}
                  className="w-full py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-navy transition-colors"
                 >
                   I just want to attend the event
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Guest RSVP Modal */}
      {showGuestModal && activeEventForGuest && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-md">
           <div className="max-w-md w-full bg-white rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="p-10">
                 <div className="flex justify-between items-start mb-8">
                    <h2 className="text-2xl font-display font-black text-brand-navy">Quick RSVP</h2>
                    <button onClick={() => setShowGuestModal(false)} className="text-gray-400 hover:text-red-500">✕</button>
                 </div>
                 
                 <div className="bg-brand-teal/10 p-5 rounded-2xl border border-brand-teal/20 mb-8">
                    <p className="text-xs font-bold text-brand-navy leading-relaxed">
                       {getNudgeText(activeEventForGuest.category)}
                    </p>
                 </div>

                 <form onSubmit={handleGuestSubmit} className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Your Full Name</label>
                       <input 
                        required
                        value={guestData.name}
                        onChange={e => setGuestData({...guestData, name: e.target.value})}
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">WhatsApp Number</label>
                       <input 
                        required
                        value={guestData.phone}
                        onChange={e => setGuestData({...guestData, phone: e.target.value})}
                        type="tel" 
                        placeholder="+260..." 
                        className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all" 
                       />
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={isSubmittingGuest}
                      className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center space-x-3"
                    >
                       {isSubmittingGuest ? (
                         <>
                           <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span>
                           <span>Reserving...</span>
                         </>
                       ) : 'Reserve My Spot'}
                    </button>
                    <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest">We'll send you a WhatsApp confirmation</p>
                 </form>
              </div>
           </div>
        </div>
      )}

      {/* Hero Header */}
      <section className="bg-brand-navy pt-24 pb-32 relative overflow-hidden border-b border-brand-teal/20">
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/10 text-brand-teal font-black text-[10px] uppercase tracking-[0.4em] mb-6 border border-brand-teal/20">
            Professional Ecosystem
          </span>
          <h1 className="text-5xl md:text-8xl font-display font-black text-white leading-tight mb-8">
            The Industry <span className="text-brand-teal italic">Calendar.</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Curated workshops, trade shows, and meetups designed to scale the Zambian creator economy.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
           <div className="grid grid-cols-12 grid-rows-12 h-full">
              {[...Array(144)].map((_, i) => <div key={i} className="border border-white"></div>)}
           </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-30">
         <div className="bg-white p-4 rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-8 py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? 'bg-brand-navy text-white shadow-xl scale-105' 
                    : 'text-gray-400 hover:bg-neutral-light hover:text-brand-navy'
                }`}
              >
                {cat}
              </button>
            ))}
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pb-48">
         
         {/* Live Streams Section */}
         <div className="mb-32">
            <div className="flex items-center justify-between mb-12">
               <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.5em] flex items-center">
                  <span className="w-12 h-px bg-brand-teal mr-6"></span>
                  Live Educational Broadcasts
               </h2>
               <div className="flex items-center space-x-2 bg-red-500/10 px-4 py-1.5 rounded-full border border-red-500/20">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                  <span className="text-[10px] font-black text-red-500 uppercase">Live Channels</span>
               </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               {MOCK_LIVE_EVENTS.map(event => {
                  const isRegistered = user?.liveRegistrations?.includes(event.id);
                  return (
                    <div key={event.id} className="bg-white rounded-[4rem] border border-gray-100 overflow-hidden shadow-2xl group transition-all hover:border-brand-teal/30">
                      <div className="aspect-video bg-brand-navy relative overflow-hidden">
                        <iframe className="w-full h-full" src={event.embedUrl} title={event.title} frameBorder="0" allowFullScreen></iframe>
                        {event.isLive && (
                           <div className="absolute top-8 left-8 bg-red-600 text-white px-5 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl animate-pulse flex items-center border border-white/20">
                             <span className="w-2 h-2 bg-white rounded-full mr-3"></span> ACTIVE STREAM
                           </div>
                        )}
                      </div>
                      <div className="p-12">
                         <div className="flex justify-between items-start mb-6">
                            <div>
                               <h3 className="text-3xl font-display font-black text-brand-navy mb-2">{event.title}</h3>
                               <p className="text-brand-teal font-black text-xs uppercase tracking-widest flex items-center">
                                  <span className="mr-2 text-lg">🎙️</span> Host: {event.host}
                               </p>
                            </div>
                            <div className="text-right">
                               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Start Time</p>
                               <p className="text-sm font-bold text-brand-navy">{event.startTime}</p>
                            </div>
                         </div>
                         <p className="text-gray-500 text-lg mb-10 leading-relaxed font-light line-clamp-3 italic">
                            "{event.description}"
                         </p>
                         
                         <button 
                          onClick={() => onLiveRegister(event.id, event.title)}
                          disabled={isRegistered}
                          className={`w-full py-6 rounded-3xl font-black text-xs uppercase tracking-widest shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center space-x-3 ${
                            isRegistered 
                            ? 'bg-neutral-light text-gray-400 cursor-default border-2 border-gray-100' 
                            : 'bg-brand-navy text-white hover:bg-brand-teal'
                          }`}
                         >
                            {isRegistered ? 'Reminder Locked In' : 'Set Automated 10min Reminder'}
                         </button>
                      </div>
                    </div>
                  );
               })}
            </div>
         </div>

         {/* Premium Calendar Grid */}
         <div>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
               <div>
                  <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.5em] flex items-center mb-6">
                     <span className="w-12 h-px bg-brand-teal mr-6"></span>
                     Industry Events Grid
                  </h2>
                  <h3 className="text-4xl md:text-5xl font-display font-black text-brand-navy">Premium <span className="text-brand-teal italic">Opportunities.</span></h3>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
               {filteredEvents.map(event => (
                  <div key={event.id} className="bg-white rounded-[3.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col group h-full relative overflow-hidden">
                     <div className="aspect-[4/3] rounded-[3rem] overflow-hidden m-4 relative shadow-inner">
                        <img src={event.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" alt={event.title} />
                        <div className="absolute bottom-6 left-6">
                           <span className="bg-white/95 backdrop-blur-md text-brand-navy px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">
                              {event.isOnline ? '🌐 Online' : '📍 Physical'}
                           </span>
                        </div>
                     </div>

                     <div className="px-10 pb-12 pt-4 flex flex-col flex-1">
                        <div className="flex justify-between items-center mb-6">
                           <span className="text-brand-teal font-black text-[10px] uppercase tracking-widest px-3 py-1 bg-brand-teal/10 rounded-lg">
                              {event.category}
                           </span>
                           <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                              {event.date}
                           </span>
                        </div>

                        <h4 className="text-2xl font-display font-black text-brand-navy mb-4 leading-tight group-hover:text-brand-teal transition-colors flex-1">
                           {event.title}
                        </h4>
                        
                        <div className="flex items-center space-x-3 mb-10 text-gray-400 font-bold text-xs italic">
                           <svg className="w-4 h-4 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                           <span>{event.location}</span>
                        </div>

                        <button 
                            onClick={() => handleInterested(event)}
                            className="w-full bg-brand-teal text-brand-navy py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-white hover:border-brand-teal transition-all active:scale-95 flex items-center justify-center gap-3"
                        >
                            <span>Join Guestlist</span>
                        </button>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default EventsPage;
