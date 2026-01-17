import React, { useState, useMemo, useEffect, useRef } from 'react';
import { UserRole, Course, PartnerOffer, OfferPlacement, LearningPathItem, Lead, LeadStatus, Job } from '../types';
import { MOCK_COURSES, MOCK_LIVE_EVENTS, MOCK_JOBS } from '../constants';
import { geminiService } from '../services/geminiService';

interface DashboardProps {
  user: any;
  onNavigate: (page: string) => void;
  onUpdateUser: (updatedUser: any) => void;
  allLeads?: Lead[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate, onUpdateUser, allLeads = [] }) => {
  const isClient = user.role === UserRole.CLIENT;
  const isPartner = user.role === UserRole.PARTNER;
  const isInstructor = user.isPartnerInstructor || user.rating >= 4.5;
  const [activeTab, setActiveTab] = useState(isPartner ? 'Leads' : 'Overview');
  const [showWelcome, setShowWelcome] = useState(false);
  const [isBuyingCredits, setIsBuyingCredits] = useState(false);
  const [currentLeads, setCurrentLeads] = useState<Lead[]>(allLeads);

  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [offerData, setOfferData] = useState<Partial<PartnerOffer>>({
    title: '',
    description: '',
    destinationUrl: '',
    placement: 'Events Page',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    highlights: []
  });

  // Client Job Posting State
  const [showJobForm, setShowJobForm] = useState(false);
  const [isSubmittingJob, setIsSubmittingJob] = useState(false);
  const [newJob, setNewJob] = useState<Partial<Job>>({
    title: '',
    description: '',
    category: 'Software Development',
    budget: '',
    type: 'Fixed',
    location: 'Remote'
  });

  // Podcast Upgrade State
  const [showPodcastUpgradeModal, setShowPodcastUpgradeModal] = useState(false);
  const [selectedPodcastFeature, setSelectedPodcastFeature] = useState<{name: string, price: number} | null>(null);
  const [podcastTxId, setPodcastTxId] = useState('');
  const [isVerifyingPodcast, setIsVerifyingPodcast] = useState(false);

  const bannerInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const highlightInputRef = useRef<HTMLInputElement>(null);

  const processImage = async (file: File, maxWidth: number = 1200): Promise<string> => {
    setIsProcessingImage(true);
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height = (maxWidth / width) * height;
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/webp', 0.8);
          setTimeout(() => {
            setIsProcessingImage(false);
            resolve(dataUrl);
          }, 800);
        };
      };
    });
  };

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const processed = await processImage(file, 1600);
      onUpdateUser({ ...user, bannerImage: processed });
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const processed = await processImage(file, 400);
      onUpdateUser({ ...user, avatar: processed });
    }
  };

  const handleOfferImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const processed = await processImage(file);
      setOfferData({ ...offerData, imageUrl: processed });
    }
  };

  useEffect(() => {
    setCurrentLeads(allLeads);
  }, [allLeads]);

  useEffect(() => {
    if (isPartner) {
      const hasSeenWelcome = localStorage.getItem(`zf_welcome_seen_${user.id}`);
      if (!hasSeenWelcome) setShowWelcome(true);
    }
  }, [isPartner, user.id]);

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title || !newJob.description) return;
    setIsSubmittingJob(true);
    
    // Simulate API call to create job (Pending Vetting)
    const jobToAdd: Job = {
      id: 'j-' + Math.random().toString(36).substr(2, 9),
      title: newJob.title!,
      client: user.name,
      description: newJob.description!,
      requiredSkills: [],
      budget: `K${newJob.budget}`,
      type: newJob.type as 'Fixed' | 'Hourly',
      category: newJob.category!,
      location: newJob.location!,
      postedAt: 'Just now',
      status: 'Open',
      verificationStatus: 'Pending'
    };

    setTimeout(() => {
      MOCK_JOBS.unshift(jobToAdd);
      setIsSubmittingJob(false);
      setShowJobForm(false);
      setNewJob({ title: '', description: '', category: 'Software Development', budget: '', type: 'Fixed', location: 'Remote' });
      alert("Job posted successfully! It is now pending admin vetting.");
    }, 1500);
  };

  const handleRevealLead = (leadId: string) => {
    if ((user.leadCredits || 0) <= 0) {
      alert("You have 0 Lead Credits. Please top up to reveal contact details.");
      setIsBuyingCredits(true);
      return;
    }
    if (window.confirm("Revealing this lead will deduct 1 Credit. Proceed?")) {
      const updatedCredits = (user.leadCredits || 0) - 1;
      onUpdateUser({ ...user, leadCredits: updatedCredits });
      setCurrentLeads(prev => prev.map(l => l.id === leadId ? { ...l, isRevealed: true } : l));
      alert("Lead Unlocked! Pro-tip: Call them within 5 minutes for 7x higher conversion.");
    }
  };

  const updateLeadStatus = (leadId: string, newStatus: LeadStatus) => {
    setCurrentLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const handlePodcastPayment = () => {
    if (!podcastTxId) {
      alert("Please enter Transaction ID.");
      return;
    }
    setIsVerifyingPodcast(true);
    setTimeout(() => {
      setIsVerifyingPodcast(false);
      setShowPodcastUpgradeModal(false);
      setPodcastTxId('');
      alert(`Booking Success! Our production team will contact you for the "${selectedPodcastFeature?.name}" assets.`);
    }, 2000);
  };

  const dashboardTabs = useMemo(() => {
    const instructorTabs = isInstructor ? ['Instructor Hub'] : [];
    const partnerTabs = isPartner ? ['Partner Hub', 'Analytics', 'Leads'] : [];
    const clientTabs = isClient ? ['My Postings'] : [];
    const standardTabs = !isPartner && !isClient ? ['Learning Path'] : [];
    return ['Overview', 'Profile', ...standardTabs, ...instructorTabs, ...partnerTabs, ...clientTabs, 'Earnings'];
  }, [isInstructor, isPartner, isClient]);

  const guestLeads = useMemo(() => currentLeads.filter(l => l.isGuest), [currentLeads]);
  const platformLeads = useMemo(() => currentLeads.filter(l => !l.isGuest), [currentLeads]);
  const registeredLiveSessions = MOCK_LIVE_EVENTS.filter(ev => user.liveRegistrations?.includes(ev.id));
  const myJobs = MOCK_JOBS.filter(j => j.client === user.name);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {isProcessingImage && (
        <div className="fixed inset-0 z-[300] bg-brand-navy/60 backdrop-blur-sm flex items-center justify-center">
           <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center">
              <div className="w-12 h-12 border-4 border-brand-teal border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-brand-navy font-black text-xs uppercase tracking-widest">Optimizing for Mobile...</p>
           </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-64 space-y-4">
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center">
            <div className="relative group">
              <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-brand-teal mb-4 object-cover" />
              {(isPartner || isClient) && (
                <button onClick={() => logoInputRef.current?.click()} className="absolute inset-0 bg-brand-navy/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[8px] font-black uppercase">Change Logo</button>
              )}
              <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
              {(isPartner || isClient) && <span className="absolute bottom-4 right-0 bg-brand-teal text-brand-navy p-1 rounded-full border-2 border-white shadow-lg">✓</span>}
            </div>
            <h2 className="text-xl font-bold text-brand-navy">{user.name}</h2>
            <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mt-1">{isPartner ? user.partnerType : (isClient ? 'Enterprise Client' : 'Premium Member')}</p>
          </div>
          <div className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm space-y-1">
            {dashboardTabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`w-full text-left px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === tab ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-500 hover:bg-neutral-light'}`}>{tab}</button>
            ))}
          </div>
        </aside>

        <div className="flex-1">
          {activeTab === 'My Postings' && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-display font-black text-brand-navy">My Job <span className="text-brand-teal italic">Postings.</span></h2>
                    <p className="text-gray-400 text-sm mt-1">Manage your active projects and discover elite talent.</p>
                  </div>
                  <button 
                    onClick={() => setShowJobForm(true)}
                    className="bg-brand-navy text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all"
                  >
                    + Post New Job
                  </button>
               </div>

               {showJobForm && (
                 <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-2xl animate-in zoom-in-95 duration-500">
                    <div className="flex justify-between items-center mb-8">
                       <h3 className="text-2xl font-display font-black text-brand-navy">New Project Brief</h3>
                       <button onClick={() => setShowJobForm(false)} className="text-gray-400 hover:text-red-500">✕</button>
                    </div>
                    <form onSubmit={handlePostJob} className="space-y-6">
                       <div>
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 mb-2 block">Project Title</label>
                          <input required value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} type="text" placeholder="e.g. Graphic Designer for Annual Report" className="w-full px-6 py-4 rounded-2xl bg-neutral-light border-none outline-none text-sm font-bold focus:ring-2 ring-brand-teal/20" />
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 mb-2 block">Category</label>
                             <select value={newJob.category} onChange={e => setNewJob({...newJob, category: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-neutral-light border-none outline-none text-sm font-bold">
                                {['Software Development', 'Graphic Design', 'Legal', 'Agriculture', 'Events'].map(c => <option key={c} value={c}>{c}</option>)}
                             </select>
                          </div>
                          <div>
                             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 mb-2 block">Budget (ZMW)</label>
                             <input required value={newJob.budget} onChange={e => setNewJob({...newJob, budget: e.target.value})} type="number" placeholder="500" className="w-full px-6 py-4 rounded-2xl bg-neutral-light border-none outline-none text-sm font-bold focus:ring-2 ring-brand-teal/20" />
                          </div>
                       </div>
                       <div>
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 mb-2 block">Detailed Description</label>
                          <textarea required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} rows={4} placeholder="What needs to be done?" className="w-full px-6 py-4 rounded-2xl bg-neutral-light border-none outline-none text-sm resize-none focus:ring-2 ring-brand-teal/20" />
                       </div>
                       <button disabled={isSubmittingJob} type="submit" className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center gap-3">
                          {isSubmittingJob ? 'Submitting to Vetting...' : 'Submit Project Brief'}
                       </button>
                    </form>
                 </div>
               )}

               <div className="space-y-6">
                  {myJobs.length > 0 ? myJobs.map(job => (
                    <div key={job.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center group">
                       <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                             <span className="text-xs font-black text-brand-teal uppercase tracking-widest">{job.category}</span>
                             <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${job.verificationStatus === 'Approved' ? 'bg-emerald/10 text-emerald' : (job.verificationStatus === 'Pending' ? 'bg-gold/10 text-gold-dark' : 'bg-red-50 text-red-500')}`}>
                                {job.verificationStatus}
                             </span>
                          </div>
                          <h4 className="text-xl font-display font-black text-brand-navy mb-2">{job.title}</h4>
                          <p className="text-gray-400 text-xs">{job.postedAt} • {job.budget}</p>
                       </div>
                       <div className="mt-6 md:mt-0">
                          <button className="px-6 py-3 bg-neutral-light text-brand-navy rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-all">Manage Brief</button>
                       </div>
                    </div>
                  )) : (
                    <div className="py-24 text-center bg-white rounded-[3rem] border border-gray-100">
                       <div className="w-16 h-16 bg-neutral-light rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 grayscale opacity-50">💼</div>
                       <p className="text-gray-400 text-sm font-medium">You haven't posted any jobs yet.</p>
                       <button onClick={() => setShowJobForm(true)} className="mt-6 text-brand-teal font-black text-[10px] uppercase tracking-widest hover:underline">Create your first brief →</button>
                    </div>
                  )}
               </div>
            </div>
          )}

          {activeTab === 'Leads' && (
            <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
               <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-display font-black text-brand-navy">Lead <span className="text-brand-teal italic">Manager.</span></h2>
                    <p className="text-gray-400 text-sm mt-1">Convert high-intent interest from across the Zambian ecosystem.</p>
                  </div>
                  <button onClick={() => setIsBuyingCredits(true)} className="bg-brand-navy text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-brand-teal transition-all">+ Top up Credits</button>
               </div>

               {/* Guest Leads (External Prospects) Section */}
               <section>
                  <div className="flex items-center justify-between mb-6">
                     <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center text-xl shadow-inner">🌍</div>
                        <h3 className="text-xl font-display font-black text-brand-navy">Guest Leads <span className="text-[10px] ml-2 text-brand-teal bg-brand-teal/5 px-3 py-1 rounded-full uppercase tracking-widest font-black">External Prospects</span></h3>
                     </div>
                     <span className="text-[10px] font-black text-gray-400 uppercase">New Audiences Found: {guestLeads.length}</span>
                  </div>

                  <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden mb-6">
                     <div className="p-8 bg-brand-navy/[0.02] border-b border-gray-50 flex items-center justify-between">
                        <div className="max-w-md">
                           <p className="text-xs font-bold text-brand-navy leading-relaxed">These users found your event on our public pages but haven't created a full freelancer account yet. This is your chance to bring them into your hub!</p>
                        </div>
                     </div>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                           <thead>
                              <tr className="bg-neutral-light/50">
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">External Prospect</th>
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Acquisition Source</th>
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Contact Details</th>
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-gray-50">
                              {guestLeads.length > 0 ? guestLeads.map(lead => (
                                 <tr key={lead.id} className="hover:bg-brand-teal/[0.03] transition-colors group">
                                    <td className="px-8 py-6">
                                       <div className="flex items-center gap-4">
                                          <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center font-black text-sm">?</div>
                                          <div>
                                             <p className="text-sm font-black text-brand-navy mb-0.5">{lead.userName}</p>
                                             <p className="text-[8px] text-brand-teal font-black uppercase tracking-widest">New to Ecosystem</p>
                                          </div>
                                       </div>
                                    </td>
                                    <td className="px-8 py-6">
                                       <p className="text-xs font-bold text-gray-600 truncate max-w-[150px]">{lead.offerTitle}</p>
                                       <p className="text-[9px] text-gray-400 mt-1 uppercase font-black tracking-widest">External RSVP</p>
                                    </td>
                                    <td className="px-8 py-6">
                                       {lead.isRevealed ? (
                                          <div className="space-y-1 animate-in fade-in">
                                             <p className="text-xs font-bold text-brand-navy flex items-center"><span className="mr-2">📞</span> {lead.userPhone}</p>
                                          </div>
                                       ) : (
                                          <div className="space-y-1 opacity-40 blur-[4px] select-none">
                                             <p className="text-xs font-mono">+260 97 XXX XXXX</p>
                                          </div>
                                       )}
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                       {lead.isRevealed ? (
                                          <span className="text-[9px] font-black text-emerald uppercase bg-emerald/10 px-3 py-1.5 rounded-lg border border-emerald/20">Lead Captured ✓</span>
                                       ) : (
                                          <button onClick={() => handleRevealLead(lead.id)} className="bg-brand-navy text-white px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all active:scale-95 flex items-center gap-2 ml-auto">
                                             <span>Reveal Contact</span>
                                             <span className="bg-gold text-brand-navy px-1.5 py-0.5 rounded text-[8px]">-1 Credit</span>
                                          </button>
                                       )}
                                    </td>
                                 </tr>
                              )) : (
                                 <tr><td colSpan={4} className="py-24 text-center">
                                    <div className="flex flex-col items-center">
                                       <div className="w-16 h-16 bg-neutral-light rounded-2xl flex items-center justify-center text-3xl mb-4 grayscale opacity-50">👥</div>
                                       <p className="text-gray-400 text-sm font-medium">No external guest leads yet.</p>
                                       <p className="text-[10px] text-gray-300 mt-1 uppercase font-black">Increase event visibility to attract new audiences.</p>
                                    </div>
                                 </td></tr>
                              )}
                           </tbody>
                        </table>
                     </div>
                  </div>
               </section>

               {/* Platform Leads (Internal Users) Section */}
               <section>
                  <div className="flex items-center justify-between mb-6">
                     <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-brand-navy/5 rounded-xl flex items-center justify-center text-xl shadow-inner">💎</div>
                        <h3 className="text-xl font-display font-black text-brand-navy">Platform Leads <span className="text-[10px] ml-2 text-gray-400 bg-neutral-light px-3 py-1 rounded-full uppercase tracking-widest font-black">Certified Pros</span></h3>
                     </div>
                     <span className="text-[10px] font-black text-gray-400 uppercase">Total Matches: {platformLeads.length}</span>
                  </div>

                  <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                           <thead>
                              <tr className="bg-neutral-light/50">
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Zambia Freelancers User</th>
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Interest Area</th>
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Profile Rank</th>
                                 <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-gray-50">
                              {platformLeads.length > 0 ? platformLeads.map(lead => (
                                 <tr key={lead.id} className="hover:bg-neutral-light/20 transition-colors">
                                    <td className="px-8 py-6">
                                       <div className="flex items-center gap-4">
                                          <div className="w-10 h-10 rounded-xl bg-brand-navy text-brand-teal flex items-center justify-center font-black text-sm">{lead.userName.charAt(0)}</div>
                                          <div>
                                             <p className="text-sm font-black text-brand-navy mb-0.5">{lead.userName}</p>
                                             <p className="text-[10px] text-gray-400 font-bold uppercase">{lead.userCategory}</p>
                                          </div>
                                       </div>
                                    </td>
                                    <td className="px-8 py-6">
                                       <p className="text-sm font-bold text-gray-600 truncate max-w-[150px]">{lead.offerTitle}</p>
                                       <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest font-bold">Platform User</p>
                                    </td>
                                    <td className="px-8 py-6">
                                       <div className="flex items-center space-x-1">
                                          <span className="text-sm font-black text-brand-navy">{lead.userRating}</span>
                                          <span className="text-gold">★</span>
                                       </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                       {lead.isRevealed ? (
                                          <select 
                                             value={lead.status} 
                                             onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                                             className="bg-neutral-light border-none rounded-lg text-[10px] font-black uppercase py-1.5 px-3 focus:ring-0 outline-none cursor-pointer"
                                          >
                                             <option value="New">New</option>
                                             <option value="Contacted">Contacted</option>
                                             <option value="Closed">Closed</option>
                                             <option value="Not Interested">N.I.</option>
                                          </select>
                                       ) : (
                                          <button onClick={() => handleRevealLead(lead.id)} className="bg-brand-navy text-white px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all active:scale-95 flex items-center gap-2 ml-auto">
                                             <span>Reveal Contact</span>
                                             <span className="bg-gold text-brand-navy px-1.5 py-0.5 rounded text-[8px]">-1 Credit</span>
                                          </button>
                                       )}
                                    </td>
                                 </tr>
                              )) : (
                                 <tr><td colSpan={4} className="py-24 text-center text-gray-400 italic font-medium">Platform users are browsing. Leads will appear here!</td></tr>
                              )}
                           </tbody>
                        </table>
                     </div>
                  </div>
               </section>
            </div>
          )}

          {activeTab === 'Overview' && (
             <div className="space-y-10 animate-in fade-in duration-500">
                <div className="flex justify-between items-end">
                   <h1 className="text-3xl font-display font-black text-brand-navy">Dashboard <span className="text-brand-teal italic">Overview.</span></h1>
                   <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Session: {new Date().toLocaleDateString()}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{isClient ? 'My Listings' : 'Projects'}</p>
                    <p className="text-3xl font-black text-brand-navy">{isClient ? myJobs.length : '12'}</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Escrow Wallet</p>
                    <p className="text-3xl font-black text-brand-teal">K2,450</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Network Rank</p>
                    <p className="text-3xl font-black text-brand-navy">#42</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-brand-teal/20 shadow-sm bg-brand-teal/[0.02]">
                    <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-2">Lead Credits</p>
                    <p className="text-3xl font-black text-brand-navy">{user.leadCredits || 0}</p>
                  </div>
                </div>

                {registeredLiveSessions.length > 0 && (
                   <section className="bg-brand-navy rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                      <div className="relative z-10">
                         <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-display font-black">Monitored <span className="text-brand-teal italic">Live Events</span></h3>
                            <span className="bg-brand-teal text-brand-navy px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">Smart Alerts On</span>
                         </div>
                         <div className="space-y-4">
                            {registeredLiveSessions.map(ev => (
                               <div key={ev.id} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] flex flex-col md:flex-row justify-between items-center group hover:bg-white/10 transition-all">
                                  <div className="flex items-center space-x-6 mb-4 md:mb-0">
                                     <div className="w-12 h-12 bg-brand-teal/20 rounded-2xl flex items-center justify-center text-brand-teal text-xl animate-pulse">🔔</div>
                                     <div>
                                        <h4 className="font-bold text-sm leading-tight">{ev.title}</h4>
                                        <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mt-1">Starts: {ev.startTime}</p>
                                     </div>
                                  </div>
                                  <div className="flex items-center space-x-4">
                                     <div className="text-right">
                                        <p className="text-[8px] font-black text-brand-teal uppercase mb-1">WhatsApp Dispatch</p>
                                        <p className="text-[10px] font-bold">10 mins before</p>
                                     </div>
                                     <button onClick={() => onNavigate('events')} className="bg-white text-brand-navy px-4 py-2 rounded-xl text-[9px] font-black uppercase shadow-xl hover:scale-105 transition-all">View Stream</button>
                                  </div>
                               </div>
                            ))}
                         </div>
                      </div>
                      <div className="absolute top-0 right-0 w-48 h-48 bg-brand-teal/10 rounded-full -mr-12 -mt-12 blur-3xl opacity-50"></div>
                   </section>
                )}
             </div>
          )}

          {activeTab === 'Profile' && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <h1 className="text-3xl font-display font-black text-brand-navy">Account <span className="text-brand-teal italic">Settings.</span></h1>
               
               {(isPartner || isClient) && (
                 <section className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold text-brand-navy mb-8">Brand Appearance</h3>
                    <div className="space-y-8">
                       <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Profile Banner (16:9)</p>
                          <div 
                            onClick={() => bannerInputRef.current?.click()}
                            className="relative aspect-[21/9] w-full rounded-[2.5rem] bg-neutral-light border-2 border-dashed border-gray-200 overflow-hidden cursor-pointer group"
                          >
                             {user.bannerImage ? (
                               <img src={user.bannerImage} className="w-full h-full object-cover" alt="Banner" />
                             ) : (
                               <div className="flex flex-col items-center justify-center h-full">
                                  <span className="text-4xl mb-2">🖼️</span>
                                  <p className="text-[10px] font-black text-gray-400 uppercase">Click to upload banner</p>
                               </div>
                             )}
                             <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="bg-white text-brand-navy px-6 py-2 rounded-xl text-[10px] font-black uppercase">Replace Banner</span>
                             </div>
                             <input type="file" ref={bannerInputRef} className="hidden" accept="image/*" onChange={handleBannerUpload} />
                          </div>
                       </div>
                       
                       <div className="flex items-center gap-10">
                          <div className="w-32 h-32 rounded-[2rem] bg-neutral-light border-2 border-dashed border-gray-200 overflow-hidden relative group cursor-pointer" onClick={() => logoInputRef.current?.click()}>
                             <img src={user.avatar} className="w-full h-full object-cover" alt="Logo" />
                             <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white text-[8px] font-black uppercase">Upload</span>
                             </div>
                          </div>
                          <div>
                             <h4 className="font-bold text-brand-navy">Organization Logo</h4>
                             <p className="text-xs text-gray-400 mt-1">1:1 Ratio. PNG/JPG supported.</p>
                             <button onClick={() => logoInputRef.current?.click()} className="mt-4 text-[10px] font-black text-brand-teal uppercase tracking-widest hover:underline">Choose File</button>
                          </div>
                       </div>
                    </div>
                 </section>
               )}

               <section className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
                  <h3 className="text-xl font-bold text-brand-navy mb-8">Professional Bio</h3>
                  <textarea defaultValue={user.bio} className="w-full p-6 bg-neutral-light rounded-2xl text-sm focus:ring-2 ring-brand-teal/20 border-none outline-none" rows={5} placeholder="Describe your expertise or organization..."/>
                  <button className="mt-8 bg-brand-navy text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-brand-teal transition-all shadow-lg">Save Settings</button>
               </section>
            </div>
          )}
          
          {/* ... Rest of Dashboard (Partner Hub, etc.) ... */}
        </div>
      </div>

      {/* Podcast Upgrade Modal */}
      {showPodcastUpgradeModal && selectedPodcastFeature && (
         <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="max-w-md w-full bg-white rounded-[4rem] p-12 shadow-2xl relative">
               <button onClick={() => setShowPodcastUpgradeModal(false)} className="absolute top-8 right-8 text-gray-400 hover:text-red-500 transition-colors">✕</button>
               
               <div className="text-center mb-10">
                  <div className="w-20 h-20 bg-brand-teal/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-4xl">🎙️</div>
                  <h3 className="text-2xl font-display font-black text-brand-navy">Confirm Upgrade</h3>
                  <p className="text-gray-500 text-sm mt-2">{selectedPodcastFeature.name}</p>
               </div>

               <div className="bg-brand-navy p-8 rounded-[2.5rem] text-white text-center mb-8 relative overflow-hidden">
                  <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-2">Total Payable</p>
                  <p className="text-5xl font-display font-black">K{selectedPodcastFeature.price}</p>
                  <p className="text-[8px] text-gray-500 mt-4 uppercase tracking-[0.3em] font-black">Pay to: +260 979367054</p>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full -mr-12 -mt-12 blur-2xl"></div>
               </div>

               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Transaction ID from SMS</label>
                     <input 
                        value={podcastTxId} 
                        onChange={(e) => setPodcastTxId(e.target.value)} 
                        type="text" 
                        placeholder="e.g. 102938475" 
                        className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 font-mono text-sm focus:border-brand-teal outline-none transition-all" 
                     />
                  </div>
                  <button 
                     onClick={handlePodcastPayment}
                     disabled={isVerifyingPodcast || !podcastTxId}
                     className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center space-x-3"
                  >
                     {isVerifyingPodcast ? (
                        <>
                           <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span>
                           <span>Verifying Payment...</span>
                        </>
                     ) : 'Confirm & Book Feature'}
                  </button>
                  <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest">A production coordinator will follow up via WhatsApp</p>
               </div>
            </div>
         </div>
      )}

      {/* Credit Modal */}
      {isBuyingCredits && (
        <div className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-md animate-in fade-in duration-300">
           <div className="max-w-md w-full bg-white rounded-[3rem] p-10 shadow-2xl">
              <div className="text-center mb-8">
                 <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">🪙</div>
                 <h3 className="text-2xl font-display font-black text-brand-navy">Lead Credits</h3>
                 <p className="text-gray-400 text-sm mt-2">Reveal 10 prospects for K100.</p>
              </div>
              <button onClick={() => {
                  onUpdateUser({ ...user, leadCredits: (user.leadCredits || 0) + 10 });
                  setIsBuyingCredits(false);
              }} className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all">Buy 10 Credits (MoMo)</button>
              <button onClick={() => setIsBuyingCredits(false)} className="w-full text-xs font-bold text-gray-400 mt-4">Close</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;