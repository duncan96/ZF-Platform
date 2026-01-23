
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { UserRole, Course, LearningPathItem, Lead, Conversation, Rate, RateUnit, Job, LeadStatus } from '../types';
import { MOCK_COURSES, MOCK_LIVE_EVENTS, MOCK_JOBS, CATEGORIES, LOCATIONS, MOCK_CALENDAR_EVENTS, CalendarEvent } from '../constants';

interface Transaction {
  id: string;
  type: 'Credit Purchase' | 'Course Revenue' | 'Withdrawal';
  amount: string;
  date: string;
  status: 'Completed' | 'Pending';
}

interface DashboardProps {
  user: any;
  onNavigate: (page: string) => void;
  onUpdateUser: (updatedUser: any) => void;
  allLeads?: Lead[];
  conversations?: Conversation[];
  onSendMessage: (tid: string, tname: string, tavatar: string, text: string) => void;
  onPostJob?: (jobData: any) => void;
}

const PROVIDER_INSTRUCTIONS = {
  MTN: {
    ussd: '*115#',
    steps: ['Select 1: Pay Merchant', 'Select 2: Retailer', 'ID: 979367'],
    color: 'bg-yellow-400'
  },
  Airtel: {
    ussd: '*778#',
    steps: ['Select 4: Payment', 'Select 5: Services', 'Name: ZF'],
    color: 'bg-red-600'
  },
  Zamtel: {
    ussd: '*344#',
    steps: ['Select 3: Pay Merchant', 'Select 2: Bill', 'ID: 8822'],
    color: 'bg-blue-600'
  }
};

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate, onUpdateUser, allLeads = [], conversations = [], onSendMessage, onPostJob }) => {
  const isClient = user.role === UserRole.CLIENT;
  const isPartner = user.role === UserRole.PARTNER;
  const isFreelancer = user.role === UserRole.FREELANCER;
  const isInstructor = user.isPartnerInstructor || (user.rating >= 4.5 && isFreelancer);
  
  const [activeTab, setActiveTab] = useState(() => {
    if (isPartner) return 'Leads';
    if (isClient) return 'Overview';
    return 'Overview';
  });
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);

  const [activeConvId, setActiveConvId] = useState<string | null>(conversations[0]?.id || null);
  const [chatInput, setChatInput] = useState('');
  
  const [leads, setLeads] = useState<Lead[]>(allLeads.filter(l => l.partnerId === user.id || l.partnerId === 'admin'));
  const [leadCredits, setLeadCredits] = useState(user.leadCredits || 10);
  const [partnerBalance, setPartnerBalance] = useState(2450);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 'tx-1', type: 'Credit Purchase', amount: '-K250', date: 'Oct 12, 2024', status: 'Completed' },
    { id: 'tx-2', type: 'Course Revenue', amount: '+K1,200', date: 'Oct 10, 2024', status: 'Completed' },
  ]);

  // Course Management State
  const [partnerCourses, setPartnerCourses] = useState<Course[]>(MOCK_COURSES.filter(c => c.instructorId === user.id));
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    category: CATEGORIES[0],
    price: 150,
    description: '',
    videoFile: null as File | null,
    thumbnailFile: null as File | null,
    videoPreview: '',
    thumbnailPreview: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  });
  
  const [partnerEvents, setPartnerEvents] = useState<CalendarEvent[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'Workshops' as any,
    date: '',
    location: '',
    description: '',
    isOnline: false,
    image: 'https://images.unsplash.com/photo-1591115765373-520b7a21769b?auto=format&fit=crop&q=80&w=1200'
  });

  const [showJobModal, setShowJobModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [isProcessingAction, setIsProcessingAction] = useState(false);

  const [newJob, setNewJob] = useState({ title: '', category: CATEGORIES[0], description: '', budgetAmount: 1000, budgetUnit: 'Total' as any, location: LOCATIONS[0], type: 'Fixed' as any });
  const [withdrawal, setWithdrawal] = useState({ amount: '', provider: 'MTN' });
  const [topupAmount, setTopupAmount] = useState('250');
  const [txId, setTxId] = useState('');
  const [topupProvider, setTopupProvider] = useState<'MTN' | 'Airtel' | 'Zamtel' | null>(null);

  const activeConv = useMemo(() => conversations.find(c => c.id === activeConvId), [conversations, activeConvId]);

  useEffect(() => {
    if (chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeConv?.messages]);

  const handleRevealLead = (leadId: string) => {
    if (leadCredits <= 0) {
      alert("Insufficient Lead Credits. Please top up your Partner Wallet.");
      return;
    }
    if (confirm("Revealing contact info will deduct 1 Credit. Proceed?")) {
      setLeadCredits(prev => prev - 1);
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, isRevealed: true } : l));
      onUpdateUser({ ...user, leadCredits: leadCredits - 1 });
    }
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
  };

  const handleWithdraw = () => {
    if (!withdrawal.amount || parseInt(withdrawal.amount) <= 0) return;
    setIsProcessingAction(true);
    setTimeout(() => {
      setIsProcessingAction(false);
      setShowWithdrawModal(false);
      setPartnerBalance(prev => prev - parseInt(withdrawal.amount));
      setTransactions(prev => [{
        id: `tx-${Date.now()}`,
        type: 'Withdrawal',
        amount: `-K${withdrawal.amount}`,
        date: new Date().toLocaleDateString(),
        status: 'Completed'
      }, ...prev]);
      alert(`K${withdrawal.amount} withdrawal initiated to your ${withdrawal.provider} wallet.`);
    }, 2000);
  };

  const handleTopupCredits = () => {
    if (!txId) { alert("Please enter the Transaction ID."); return; }
    setIsProcessingAction(true);
    setTimeout(() => {
      setIsProcessingAction(false);
      setShowTopupModal(false);
      const creditsToAdd = Math.floor(parseInt(topupAmount) / 10);
      setLeadCredits(prev => prev + creditsToAdd);
      setTransactions(prev => [{
        id: `tx-${Date.now()}`,
        type: 'Credit Purchase',
        amount: `-K${topupAmount}`,
        date: new Date().toLocaleDateString(),
        status: 'Completed'
      }, ...prev]);
      onUpdateUser({ ...user, leadCredits: (user.leadCredits || 10) + creditsToAdd });
      setTxId('');
      setTopupProvider(null);
      alert(`Success! ${creditsToAdd} Lead Credits added to your account.`);
    }, 2500);
  };

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) { // 100MB Limit for demo
        alert("Video size exceeds the 100MB demonstration limit.");
        return;
      }
      setNewCourse({ 
        ...newCourse, 
        videoFile: file, 
        videoPreview: URL.createObjectURL(file) 
      });
    }
  };

  const handleThumbSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCourse({ 
          ...newCourse, 
          thumbnailFile: file, 
          thumbnailPreview: reader.result as string 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadCourse = () => {
    if (!newCourse.title || !newCourse.videoFile) {
      alert("Please provide a title and select a video file for your Masterclass.");
      return;
    }
    
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate Chunked Upload Progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const uploaded: Course = {
              id: `c-p-${Date.now()}`,
              title: newCourse.title,
              category: newCourse.category,
              price: newCourse.price,
              description: newCourse.description,
              thumbnail: newCourse.thumbnailPreview,
              videoUrl: newCourse.videoPreview, // In production, this would be the CDN URL
              instructorId: user.id,
              instructorName: user.name,
              duration: 'Calculating...',
              isUnlocked: false,
              isPremium: true
            };
            setPartnerCourses(prevCourses => [uploaded, ...prevCourses]);
            setIsUploading(false);
            setShowCourseModal(false);
            setUploadProgress(0);
            setNewCourse({
              title: '', category: CATEGORIES[0], price: 150, description: '',
              videoFile: null, thumbnailFile: null, videoPreview: '',
              thumbnailPreview: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
            });
            alert(`Elite Masterclass "${uploaded.title}" has been uploaded and submitted for quality review.`);
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 300);
  };

  const dashboardTabs = useMemo(() => {
    const instructorTabs = isInstructor ? ['Instructor Hub'] : [];
    const standardTabs = isFreelancer ? ['Learning Path', 'Earnings'] : [];
    const clientTabs = isClient ? ['My Postings'] : [];
    const partnerTabs = isPartner ? ['Leads', 'My Academy', 'Events Hub', 'Partner Wallet'] : [];
    return ['Overview', 'Profile', 'Messages', ...standardTabs, ...instructorTabs, ...clientTabs, ...partnerTabs];
  }, [isInstructor, isClient, isFreelancer, isPartner]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <input type="file" ref={fileInputRef} onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => onUpdateUser({ ...user, avatar: reader.result as string });
          reader.readAsDataURL(file);
        }
      }} className="hidden" accept="image/*" />

      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-64 space-y-4">
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-brand-teal mb-4 object-cover" />
            </div>
            <h2 className="text-xl font-bold text-brand-navy">{user.name}</h2>
            <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mt-1">
              {isPartner ? 'Strategic Partner' : (isClient ? 'Enterprise Client' : (isInstructor ? 'Verified Instructor' : 'Elite Talent'))}
            </p>
          </div>
          <div className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm space-y-1">
            {dashboardTabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`w-full text-left px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === tab ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-500 hover:bg-neutral-light'}`}>
                {tab}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1 min-h-[600px]">
          {activeTab === 'Overview' && (
            <div className="space-y-10 animate-in fade-in duration-500">
              <div className="flex justify-between items-end">
                <h1 className="text-3xl font-display font-black text-brand-navy">Dashboard <span className="text-brand-teal italic">Overview.</span></h1>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{isPartner ? 'Active Leads' : 'Projects'}</p>
                  <p className="text-3xl font-black text-brand-navy">{isPartner ? leads.length : 12}</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{isPartner ? 'Lead Credits' : 'Escrow Wallet'}</p>
                  <p className="text-3xl font-black text-brand-teal">{isPartner ? leadCredits : 'K2,450'}</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{isPartner ? 'Total Revenue' : 'Platform Rank'}</p>
                  <p className="text-3xl font-black text-brand-navy">{isPartner ? `K${partnerBalance}` : '#42'}</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-brand-teal/20 shadow-sm bg-brand-teal/[0.02]">
                  <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-2">Network Reach</p>
                  <p className="text-3xl font-black text-brand-navy">85%</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'My Academy' && isPartner && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <div className="flex justify-between items-center">
                  <h1 className="text-3xl font-display font-black text-brand-navy">My <span className="text-brand-teal italic">Academy Hub.</span></h1>
                  <button onClick={() => setShowCourseModal(true)} className="bg-brand-navy text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all">Create Masterclass</button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {partnerCourses.map(course => (
                    <div key={course.id} className="bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                       <div className="aspect-video relative overflow-hidden">
                          <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                          <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-all"></div>
                       </div>
                       <div className="p-8">
                          <div className="flex justify-between items-center mb-4">
                             <span className="text-brand-teal font-black text-[9px] uppercase tracking-widest bg-brand-teal/10 px-3 py-1 rounded-lg">{course.category}</span>
                             <span className="text-[10px] font-bold text-gray-400 uppercase">K{course.price}</span>
                          </div>
                          <h4 className="text-xl font-display font-black text-brand-navy mb-4 leading-tight">{course.title}</h4>
                          <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                             <div>
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Enrollments</p>
                                <p className="text-xl font-black text-brand-navy">124</p>
                             </div>
                             <div className="text-right">
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Revenue</p>
                                <p className="text-xl font-black text-emerald">K{(124 * course.price).toLocaleString()}</p>
                             </div>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'Leads' && isPartner && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <div className="flex justify-between items-center">
                  <h1 className="text-3xl font-display font-black text-brand-navy">Partner <span className="text-brand-teal italic">Leads Terminal.</span></h1>
                  <button onClick={() => setShowTopupModal(true)} className="bg-gold text-brand-navy px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-brand-navy hover:text-white transition-all">Top-up Credits</button>
               </div>

               <div className="bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-xl">
                  <table className="w-full text-left">
                     <thead className="bg-neutral-light border-b border-gray-50">
                        <tr>
                           <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Professional</th>
                           <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Offer Title</th>
                           <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {leads.map(lead => (
                          <tr key={lead.id} className="hover:bg-neutral-light/50 transition-colors">
                            <td className="px-8 py-6">
                               <p className="font-bold text-brand-navy">{lead.userName}</p>
                            </td>
                            <td className="px-8 py-6">
                               <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">{lead.offerTitle}</span>
                            </td>
                            <td className="px-8 py-6 text-right">
                               {!lead.isRevealed && (
                                 <button onClick={() => handleRevealLead(lead.id)} className="bg-brand-navy text-white px-5 py-2 rounded-xl font-black text-[9px] uppercase tracking-widest">Reveal Info</button>
                               )}
                            </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeTab === 'Partner Wallet' && isPartner && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <div className="bg-brand-navy p-12 rounded-[4rem] text-white flex flex-col md:flex-row justify-between items-center gap-12 relative overflow-hidden">
                  <div className="relative z-10">
                     <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.3em] mb-4">Course & Affiliate Balance</p>
                     <h2 className="text-7xl font-display font-black leading-none">K{partnerBalance.toLocaleString()}</h2>
                     <div className="flex gap-4 mt-10">
                        <button onClick={() => setShowWithdrawModal(true)} className="bg-brand-teal text-brand-navy px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest">Withdraw Funds</button>
                        <button onClick={() => setShowTopupModal(true)} className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest">Buy Credits</button>
                     </div>
                  </div>
                  <div className="relative z-10 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md text-center">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Available Lead Credits</p>
                     <p className="text-5xl font-black text-gold">{leadCredits}</p>
                  </div>
               </div>

               <div className="bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-sm">
                  <div className="p-8 border-b border-gray-50">
                     <h3 className="text-sm font-black text-brand-navy uppercase tracking-widest">Transaction History</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                     {transactions.map(tx => (
                        <div key={tx.id} className="p-8 flex items-center justify-between">
                           <div>
                              <p className="font-bold text-brand-navy">{tx.type}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">{tx.date}</p>
                           </div>
                           <div className="text-right">
                              <p className={`text-xl font-black ${tx.amount.startsWith('+') ? 'text-emerald' : 'text-brand-navy'}`}>{tx.amount}</p>
                              <p className="text-[10px] text-gray-300 font-black uppercase">{tx.status}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Course Modal */}
      {showCourseModal && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row">
            <button onClick={() => setShowCourseModal(false)} className="absolute top-8 right-8 z-10 text-gray-400 hover:text-red-500 transition-colors">✕</button>
            
            <div className="w-full md:w-1/2 bg-neutral-light p-12 overflow-y-auto max-h-[90vh]">
              <h2 className="text-3xl font-display font-black text-brand-navy mb-8">Course Creator</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Masterclass Title</label>
                  <input type="text" value={newCourse.title} onChange={e => setNewCourse({...newCourse, title: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 outline-none focus:border-brand-teal transition-all" placeholder="e.g. Advanced Digital Marketing in Lusaka" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Sector</label>
                    <select value={newCourse.category} onChange={e => setNewCourse({...newCourse, category: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 outline-none">
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Price (K)</label>
                    <input type="number" value={newCourse.price} onChange={e => setNewCourse({...newCourse, price: parseInt(e.target.value)})} className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Masterclass Description</label>
                  <textarea rows={4} value={newCourse.description} onChange={e => setNewCourse({...newCourse, description: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 outline-none resize-none" placeholder="What will students learn?" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 p-12 bg-white">
              <h3 className="text-[10px] font-black text-brand-navy uppercase tracking-[0.2em] mb-8">Course Assets</h3>
              
              <div className="space-y-8">
                 {/* Thumbnail Upload */}
                 <div className="space-y-4">
                    <p className="text-xs font-bold text-gray-400">1. Cover Thumbnail</p>
                    <div onClick={() => thumbInputRef.current?.click()} className="aspect-video rounded-3xl border-2 border-dashed border-gray-100 bg-neutral-light flex flex-col items-center justify-center cursor-pointer hover:border-brand-teal transition-all overflow-hidden relative">
                       {newCourse.thumbnailPreview ? (
                         <img src={newCourse.thumbnailPreview} className="w-full h-full object-cover" alt="" />
                       ) : (
                         <>
                           <span className="text-3xl mb-2">📸</span>
                           <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Select Image</span>
                         </>
                       )}
                       <input ref={thumbInputRef} type="file" className="hidden" accept="image/*" onChange={handleThumbSelect} />
                    </div>
                 </div>

                 {/* Video Upload */}
                 <div className="space-y-4">
                    <p className="text-xs font-bold text-gray-400">2. Masterclass Video</p>
                    <div onClick={() => !isUploading && videoInputRef.current?.click()} className={`aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all ${isUploading ? 'bg-brand-navy border-brand-teal' : 'bg-neutral-light border-gray-100 cursor-pointer hover:border-brand-teal'}`}>
                       {isUploading ? (
                          <div className="text-center w-full px-12">
                             <p className="text-brand-teal font-black text-[10px] uppercase tracking-[0.3em] mb-6 animate-pulse">Encoding Assets...</p>
                             <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                                <div className="h-full bg-brand-teal transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                             </div>
                             <p className="text-white font-mono text-xs">{uploadProgress}%</p>
                          </div>
                       ) : newCourse.videoFile ? (
                          <div className="text-center">
                             <span className="text-3xl mb-2">🎬</span>
                             <p className="text-[10px] font-black text-brand-navy uppercase tracking-widest">{newCourse.videoFile.name}</p>
                             <p className="text-[8px] text-gray-400 mt-1">{(newCourse.videoFile.size / (1024 * 1024)).toFixed(1)} MB</p>
                          </div>
                       ) : (
                          <>
                             <span className="text-4xl mb-4">🎥</span>
                             <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Pick MP4/MOV File</span>
                          </>
                       )}
                       <input ref={videoInputRef} type="file" className="hidden" accept="video/*" onChange={handleVideoSelect} />
                    </div>
                 </div>

                 <button onClick={handleUploadCourse} disabled={isUploading || !newCourse.title || !newCourse.videoFile} className="w-full bg-brand-navy text-white py-6 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all disabled:opacity-50">
                    {isUploading ? 'Securing Content...' : 'Verify & Launch Masterclass'}
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Topup Modal */}
      {showTopupModal && (
         <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-4xl rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row">
               <button onClick={() => { setShowTopupModal(false); setTopupProvider(null); setTxId(''); }} className="absolute top-8 right-8 z-10 text-gray-400 hover:text-red-500">✕</button>
               
               <div className="w-full md:w-1/2 bg-neutral-light p-12 flex flex-col justify-between">
                  <div>
                    <h2 className="text-3xl font-display font-black text-brand-navy mb-6">Top-up Credits</h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">Purchase Lead Credits to reveal professional identities in your pipeline. 1 Credit = K10.</p>
                  </div>
                  <div className="bg-brand-navy p-8 rounded-[2.5rem] text-white">
                     <p className="text-brand-teal text-[10px] font-black uppercase tracking-widest mb-4">Investment Amount</p>
                     <div className="flex items-center gap-4">
                        <span className="text-4xl font-black">K</span>
                        <input type="number" value={topupAmount} onChange={e => setTopupAmount(e.target.value)} className="w-full text-4xl font-black bg-transparent outline-none border-b-2 border-brand-teal/30 focus:border-brand-teal" />
                     </div>
                     <p className="text-[10px] font-bold text-gray-400 mt-6 uppercase tracking-widest">
                        Reveals {Math.floor(parseInt(topupAmount)/10) || 0} Professional Matches
                     </p>
                  </div>
               </div>

               <div className="w-full md:w-1/2 p-12">
                  <h4 className="text-[10px] font-black text-brand-navy uppercase tracking-widest mb-6 px-2">Choose Network Provider</h4>
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {Object.keys(PROVIDER_INSTRUCTIONS).map(m => (
                      <button 
                        key={m} 
                        onClick={() => setTopupProvider(m as any)}
                        className={`p-4 rounded-2xl border-2 transition-all font-black text-[10px] uppercase ${topupProvider === m ? 'border-brand-teal bg-brand-teal/5 text-brand-teal' : 'border-gray-100 text-gray-400'}`}
                      >
                         {m}
                      </button>
                    ))}
                  </div>

                  {topupProvider && (
                    <div className="animate-in slide-in-from-bottom-4 duration-500">
                       <div className="bg-neutral-light p-6 rounded-3xl mb-8 border border-gray-100">
                          <p className="text-sm font-bold text-brand-navy mb-4">Dial <span className="text-brand-teal">{(PROVIDER_INSTRUCTIONS as any)[topupProvider].ussd}</span></p>
                          <div className="space-y-2">
                             {(PROVIDER_INSTRUCTIONS as any)[topupProvider].steps.map((s: string, i: number) => (
                                <p key={i} className="text-[10px] text-gray-500 font-bold uppercase">{i+1}. {s}</p>
                             ))}
                             <p className="text-[10px] text-gray-500 font-bold uppercase">{ (PROVIDER_INSTRUCTIONS as any)[topupProvider].steps.length + 1 }. Enter Amount: K{topupAmount}</p>
                          </div>
                       </div>
                       <div className="space-y-4">
                          <input 
                            required
                            value={txId} 
                            onChange={(e) => setTxId(e.target.value)} 
                            type="text" 
                            placeholder="Transaction ID from SMS" 
                            className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 outline-none font-mono text-sm" 
                          />
                          <button onClick={handleTopupCredits} disabled={isProcessingAction || !txId} className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase shadow-xl hover:bg-brand-teal transition-all">
                             {isProcessingAction ? 'Verifying Transaction...' : 'Confirm Payment'}
                          </button>
                       </div>
                    </div>
                  )}
               </div>
            </div>
         </div>
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-xl">
          <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl">
            <button onClick={() => setShowWithdrawModal(false)} className="absolute top-8 right-8 text-gray-400">✕</button>
            <h2 className="text-2xl font-display font-black text-brand-navy mb-6">Withdraw Funds</h2>
            <input type="number" value={withdrawal.amount} onChange={e => setWithdrawal({...withdrawal, amount: e.target.value})} placeholder="Amount (ZMW)" className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 outline-none mb-6" />
            <div className="grid grid-cols-3 gap-2 mb-8">
              {['MTN', 'Airtel', 'Zamtel'].map(m => (
                <button key={m} onClick={() => setWithdrawal({...withdrawal, provider: m})} className={`py-3 rounded-xl border-2 ${withdrawal.provider === m ? 'border-brand-teal text-brand-teal' : 'border-gray-100 text-gray-400'}`}>{m}</button>
              ))}
            </div>
            <button onClick={handleWithdraw} disabled={isProcessingAction} className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase transition-all shadow-xl hover:bg-brand-teal">
                {isProcessingAction ? 'Processing...' : 'Confirm Withdrawal'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
