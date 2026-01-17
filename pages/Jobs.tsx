import React, { useState } from 'react';
import { MOCK_JOBS, CATEGORIES, LOCATIONS } from '../constants';
import { Job, UserRole } from '../types';
import { geminiService } from '../services/geminiService';

interface JobsProps {
  user: any;
  onNavigate: (page: string) => void;
}

const Jobs: React.FC<JobsProps> = ({ user, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [isEnhancing, setIsEnhancing] = useState<string | null>(null);
  
  // Application Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [proposedBid, setProposedBid] = useState('');
  const [isPitching, setIsPitching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Commitment Gate Modal
  const [showCommitmentGate, setShowCommitmentGate] = useState(false);
  const [isPayingCommitment, setIsPayingCommitment] = useState(false);
  const [commitmentTxId, setCommitmentTxId] = useState('');

  const isFreelancer = user?.role === UserRole.FREELANCER;
  const isClient = user?.role === UserRole.CLIENT;
  const isAdmin = user?.role === UserRole.ADMIN;

  const filteredJobs = MOCK_JOBS.filter(job => {
    // Only approved jobs are visible in the marketplace
    if (job.verificationStatus !== 'Approved' && !isAdmin) return false;
    
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const toggleExpand = (id: string) => {
    setExpandedJobId(expandedJobId === id ? null : id);
  };

  const handleEnhanceWithAI = async (job: Job) => {
    setIsEnhancing(job.id);
    const enhanced = await geminiService.enhanceJobDescription(job.title, job.category, job.description);
    job.scope = enhanced.scope || job.scope;
    job.requiredSkills = enhanced.skills.length > 0 ? enhanced.skills : job.requiredSkills;
    job.expectations = enhanced.expectations || job.expectations;
    setIsEnhancing(null);
    setExpandedJobId(job.id);
  };

  const handleApplyClick = (job: Job) => {
    if (!user) {
      onNavigate('login');
      return;
    }

    if (!isFreelancer && !isAdmin) {
      alert("Only registered freelancers can apply for jobs.");
      return;
    }
    
    // Freelancer commitment check
    if (user.role === UserRole.FREELANCER && !user.hasPaidCommitment) {
        setApplyingJob(job);
        setShowCommitmentGate(true);
        return;
    }

    setApplyingJob(job);
    setProposedBid(job.budget.replace(/[^0-9.]/g, ''));
    setCoverLetter('');
    setShowSuccess(false);
    setIsApplyModalOpen(true);
  };

  const handlePayCommitment = () => {
    if (commitmentTxId.length < 5) {
        alert("Please enter the transaction ID from your K50 payment SMS.");
        return;
    }
    setIsPayingCommitment(true);
    setTimeout(() => {
        setIsPayingCommitment(false);
        user.hasPaidCommitment = true;
        setShowCommitmentGate(false);
        handleApplyClick(applyingJob!);
    }, 2500);
  };

  const handleGeneratePitch = async () => {
    if (!applyingJob) return;
    setIsPitching(true);
    const pitch = await geminiService.generateJobPitch(applyingJob.title, applyingJob.description, user.bio || "");
    setCoverLetter(pitch);
    setIsPitching(false);
  };

  const handleSubmitApplication = () => {
    if (!coverLetter || !proposedBid) {
      alert("Please fill in all fields!");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setIsApplyModalOpen(false);
      }, 2000);
    }, 1500);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Software Development': return '💻';
      case 'Graphic Design': return '🎨';
      case 'Video & Animation': return '🎥';
      case 'Content Writing': return '✍️';
      case 'Digital Marketing': return '📈';
      case 'Data Science': return '📊';
      case 'Architecture': return '🏗️';
      case 'Legal Consulting': return '⚖️';
      default: return '💼';
    }
  };

  // If a client visits this page, nudge them to the dashboard to post
  if (isClient) {
    return (
      <div className="flex flex-col bg-neutral-light min-h-screen items-center justify-center p-8">
        <div className="max-w-xl w-full bg-white rounded-[4rem] p-12 text-center shadow-2xl border border-gray-100">
          <div className="w-24 h-24 bg-brand-teal/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-5xl">🏢</div>
          <h2 className="text-3xl font-display font-black text-brand-navy mb-4">Client Access</h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            The job board is exclusively for freelancers to discover opportunities. As a client, you can manage and post new jobs directly from your dashboard.
          </p>
          <button 
            onClick={() => onNavigate('dashboard')}
            className="w-full bg-brand-navy text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-brand-teal transition-all active:scale-95 uppercase tracking-widest text-sm"
          >
            Go to My Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-neutral-light min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-brand-navy overflow-hidden pt-16 pb-20 md:pt-24 md:pb-32">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full grid grid-cols-8 grid-rows-8 opacity-20">
             {[...Array(64)].map((_, i) => (
               <div key={i} className="border border-white/10"></div>
             ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-brand-teal/20 text-brand-teal px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest mb-6 border border-brand-teal/30">
            <span className="animate-pulse w-2 h-2 bg-brand-teal rounded-full"></span>
            <span>Discover Elite Opportunities</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-display font-extrabold text-white leading-tight mb-6">
            Your Next <span className="text-brand-teal italic">Masterpiece</span> <br/>
            Starts Today
          </h1>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Connect with forward-thinking Zambian enterprises and global innovators seeking your unique freelance expertise.
          </p>
          
          <div className="max-w-3xl mx-auto">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Try 'Agri-Tech', 'Architecture', or 'Remote'..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-6 rounded-3xl border-none text-brand-navy shadow-2xl focus:ring-4 ring-brand-teal/30 outline-none text-lg transition-all"
              />
              <div className="absolute left-5 top-6 h-7 w-7 text-brand-teal group-focus-within:scale-110 transition-transform">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Filters Sidebar */}
          <aside className="lg:w-72 space-y-10 flex-shrink-0">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-24">
              <div className="mb-8">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 flex items-center">
                  <span className="w-6 h-px bg-gray-200 mr-3"></span>
                  Specialization
                </h3>
                <div className="space-y-1.5">
                  <button 
                    onClick={() => setSelectedCategory('All')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all font-bold ${selectedCategory === 'All' ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-500 hover:bg-neutral-light hover:text-brand-teal'}`}
                  >
                    All Sectors
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all flex items-center gap-3 ${selectedCategory === cat ? 'bg-brand-navy text-white shadow-lg font-bold' : 'text-gray-500 hover:bg-neutral-light hover:text-brand-teal'}`}
                    >
                      <span className="text-base">{getCategoryIcon(cat)}</span>
                      <span className="truncate">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 flex items-center">
                  <span className="w-6 h-px bg-gray-200 mr-3"></span>
                  Work Environment
                </h3>
                <div className="space-y-1.5">
                  <button 
                    onClick={() => setSelectedLocation('All')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all font-bold ${selectedLocation === 'All' ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-500 hover:bg-neutral-light hover:text-brand-teal'}`}
                  >
                    Everywhere
                  </button>
                  <button 
                    onClick={() => setSelectedLocation('Remote')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all flex items-center gap-3 ${selectedLocation === 'Remote' ? 'bg-brand-navy text-white shadow-lg font-bold' : 'text-gray-500 hover:bg-neutral-light hover:text-brand-teal'}`}
                  >
                    <span>🌍</span>
                    <span>Remote First</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Job Listings Area */}
          <div className="flex-1 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
              <h2 className="text-2xl font-display font-extrabold text-brand-navy">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'Opportunity' : 'Opportunities'} <span className="text-brand-teal italic">Uncovered</span>
              </h2>
            </div>

            {filteredJobs.map((job, idx) => (
              <div key={job.id} className="bg-white rounded-[3rem] p-8 md:p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-brand-teal/30 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-10 flex space-x-2">
                  <div className="bg-gold text-brand-navy px-4 py-1.5 rounded-b-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-sm z-10 flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    Satisfaction Guarantee
                  </div>
                  {isAdmin && job.verificationStatus === 'Pending' && (
                    <div className="bg-red-500 text-white px-4 py-1.5 rounded-b-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-sm z-10">
                      Pending Vetting
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <div className="flex items-center space-x-2 bg-neutral-light px-3 py-1.5 rounded-full border border-gray-100">
                        <span className="text-base">{getCategoryIcon(job.category)}</span>
                        <span className="text-[10px] font-bold text-brand-navy uppercase tracking-widest">
                          {job.category}
                        </span>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border ${job.location === 'Remote' ? 'bg-emerald/10 border-emerald/20 text-emerald' : 'bg-gray-100 border-gray-200 text-gray-600'}`}>
                         <span className="text-xs">{job.location === 'Remote' ? '🌍' : '📍'}</span>
                         <span className="text-[10px] font-bold uppercase tracking-widest">{job.location}</span>
                      </div>
                    </div>

                    <h3 className="text-3xl font-display font-black text-brand-navy group-hover:text-brand-teal transition-colors mb-4 leading-tight">
                      {job.title}
                    </h3>
                    
                    <div className="flex items-center space-x-4 mb-6">
                       <div className="h-8 w-8 rounded-lg bg-neutral-light flex items-center justify-center font-bold text-brand-navy text-[10px] border border-gray-100">
                          {job.client.substring(0, 1)}
                       </div>
                       <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">
                         {job.client}
                       </p>
                    </div>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-2xl">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-gray-50">
                      <div className="flex items-center">
                        <div className="bg-gold/10 text-gold-dark p-3 rounded-2xl mr-4">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-1">Financial Budget</p>
                          <p className="font-display font-black text-xl text-brand-navy">{job.budget}</p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <div className="bg-brand-teal/10 text-brand-teal p-3 rounded-2xl mr-4">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-1">Agreement Type</p>
                          <p className="font-display font-black text-xl text-brand-navy">{job.type} Project</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center gap-4 md:min-w-[220px]">
                    <button 
                      onClick={() => handleApplyClick(job)}
                      className="w-full bg-brand-navy text-white py-5 rounded-2xl font-bold shadow-xl hover:bg-brand-teal transition-all active:scale-95 text-sm uppercase tracking-widest"
                    >
                      Apply for Project
                    </button>
                    <button 
                      onClick={() => toggleExpand(job.id)}
                      className="w-full bg-white border-2 border-gray-100 text-brand-navy py-5 rounded-2xl font-bold hover:border-brand-teal hover:text-brand-teal transition-all text-sm uppercase tracking-widest"
                    >
                      {expandedJobId === job.id ? 'Close Overview' : 'Project Insights'}
                    </button>
                    
                    <button 
                      onClick={() => handleEnhanceWithAI(job)}
                      disabled={isEnhancing === job.id}
                      className="w-full flex items-center justify-center space-x-2 text-[10px] font-black text-brand-teal hover:underline disabled:opacity-50 uppercase tracking-[0.2em]"
                    >
                       <span>{isEnhancing === job.id ? 'Analyzing...' : '✨ AI Project Deep-Dive'}</span>
                    </button>
                  </div>
                </div>

                {expandedJobId === job.id && (
                   <div className="mt-10 pt-10 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-12 animate-in slide-in-from-top-4 duration-500">
                      <div>
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Detailed Project Scope</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{job.scope || "Reviewing the full scope of requirements with the client..."}</p>
                        
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-8 mb-4">Expectations & Success Metrics</h4>
                        <p className="text-gray-600 text-sm leading-relaxed italic border-l-2 border-brand-teal pl-4">{job.expectations || "High-quality delivery and professional communication are expected."}</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Technological/Skill Arsenal</h4>
                        <div className="flex flex-wrap gap-2">
                           {job.requiredSkills.map(skill => (
                             <span key={skill} className="px-4 py-2 bg-neutral-light text-brand-navy rounded-xl text-xs font-bold border border-gray-100 hover:border-brand-teal transition-colors">
                               {skill}
                             </span>
                           ))}
                        </div>
                        <div className="mt-10 p-6 bg-brand-navy rounded-3xl text-white">
                           <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-2">Platform Protection</p>
                           <p className="text-xs text-gray-400 leading-relaxed">This project is fully protected by Zambia Freelancers Escrow. Payment is guaranteed upon milestone approval.</p>
                        </div>
                      </div>
                   </div>
                )}
              </div>
            ))}

            {filteredJobs.length === 0 && (
              <div className="bg-white p-24 rounded-[4rem] text-center border border-gray-100 shadow-sm">
                <span className="text-7xl mb-8 block grayscale">🔍</span>
                <h3 className="text-3xl font-display font-black text-brand-navy mb-4">No Matches in Sight</h3>
                <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">We couldn't find exactly what you're looking for. Try a broader category or search term.</p>
                <button 
                  onClick={() => {setSearchQuery(''); setSelectedCategory('All'); setSelectedLocation('All');}} 
                  className="mt-10 text-brand-teal font-black text-sm uppercase tracking-widest hover:underline"
                >
                  Clear all filters & try again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Commitment Gate for Freelancers */}
      {showCommitmentGate && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-navy/90 backdrop-blur-md" onClick={() => !isPayingCommitment && setShowCommitmentGate(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 text-center animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-brand-teal/10 text-brand-teal rounded-3xl flex items-center justify-center text-5xl mx-auto mb-8 shadow-inner">🇿🇲</div>
            <h2 className="text-3xl font-display font-black text-brand-navy mb-4">Elite Activation</h2>
            <p className="text-gray-500 mb-10 text-sm leading-relaxed">To maintain the standard of excellence on our platform, a one-time **K50 commitment fee** is required before applying for premium roles.</p>
            
            <div className="bg-brand-navy p-8 rounded-[2rem] text-white mb-8 relative overflow-hidden group">
                <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-4">Official Payment Line</p>
                <p className="text-3xl font-display font-black group-hover:scale-105 transition-transform">+260 979367054</p>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-brand-teal opacity-5 rounded-full blur-2xl"></div>
            </div>

            <div className="space-y-4 text-left">
                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 mb-2 block">Transaction Ref from SMS</label>
                    <input 
                        type="text" 
                        placeholder="e.g. TXN987654321"
                        value={commitmentTxId}
                        onChange={(e) => setCommitmentTxId(e.target.value)}
                        className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-teal outline-none transition-all font-mono text-sm bg-neutral-light"
                    />
                </div>

                <button 
                onClick={handlePayCommitment}
                disabled={isPayingCommitment || !commitmentTxId}
                className="w-full bg-brand-navy text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
                >
                {isPayingCommitment ? (
                    <>
                    <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span>
                    <span className="uppercase tracking-widest text-xs">Authenticating...</span>
                    </>
                ) : <span className="uppercase tracking-widest text-xs">Activate Pro Status</span>}
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Application Modal */}
      {isApplyModalOpen && applyingJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-navy/80 backdrop-blur-md" onClick={() => !isSubmitting && setIsApplyModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            {showSuccess ? (
              <div className="p-16 text-center py-32">
                <div className="w-24 h-24 bg-brand-teal text-brand-navy rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-5xl shadow-2xl animate-bounce">✓</div>
                <h2 className="text-4xl font-display font-black text-brand-navy mb-4">Application Dispatched</h2>
                <p className="text-gray-400 font-medium">The enterprise has been notified. We will update you via WhatsApp as soon as they respond.</p>
              </div>
            ) : (
              <div className="p-10 md:p-14 overflow-y-auto max-h-[90vh]">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2">Project Submission</h2>
                    <h3 className="text-3xl font-display font-black text-brand-navy leading-tight">{applyingJob.title}</h3>
                  </div>
                  <button onClick={() => setIsApplyModalOpen(false)} className="text-gray-400 hover:text-brand-navy p-3 bg-neutral-light rounded-2xl transition-colors">
                     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="bg-gold/5 p-6 rounded-3xl border border-gold/20 mb-4">
                    <div className="flex items-center space-x-3 mb-2">
                       <span className="text-xl">🛡️</span>
                       <h4 className="text-xs font-black text-brand-navy uppercase tracking-widest">Satisfaction Guarantee Protected</h4>
                    </div>
                    <p className="text-[10px] text-gray-600 leading-relaxed font-medium">
                      For this project, the first K200 will be held in our secure escrow. Funds are only released when the client is 100% satisfied.
                    </p>
                  </div>

                  <div className="bg-brand-teal/5 p-6 rounded-3xl border border-brand-teal/10">
                    <div className="flex justify-between items-center mb-4">
                      <label className="block text-[10px] font-black text-brand-teal uppercase tracking-widest">Professional Proposal</label>
                      <button 
                        onClick={handleGeneratePitch} 
                        disabled={isPitching} 
                        className="text-[10px] font-black text-brand-navy hover:underline disabled:opacity-50 flex items-center space-x-2"
                      >
                         <span>{isPitching ? 'Crafting...' : '✨ Use AI Proposal Assistant'}</span>
                      </button>
                    </div>
                    <textarea 
                      value={coverLetter} 
                      onChange={(e) => setCoverLetter(e.target.value)} 
                      rows={6} 
                      className="w-full px-6 py-4 rounded-2xl border-none focus:ring-4 ring-brand-teal/20 outline-none transition-all text-sm bg-white" 
                      placeholder="Why are you the perfect elite talent for this project?" 
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-2">Proposed Compensation</label>
                      <div className="relative">
                        <span className="absolute left-6 top-4 font-black text-brand-navy">K</span>
                        <input 
                          type="number" 
                          value={proposedBid} 
                          onChange={(e) => setProposedBid(e.target.value)} 
                          className="w-full pl-10 pr-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-teal outline-none transition-all font-black text-lg bg-neutral-light" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-2">Delivery Velocity</label>
                      <select className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-teal outline-none transition-all bg-neutral-light text-sm font-bold">
                        <option>Immediate (1 week)</option>
                        <option>Accelerated (2 weeks)</option>
                        <option>Standard (4 weeks)</option>
                        <option>Strategic (1 month+)</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    onClick={handleSubmitApplication} 
                    disabled={isSubmitting} 
                    className="w-full bg-brand-navy text-white py-6 rounded-2xl font-bold shadow-2xl hover:bg-brand-teal transition-all active:scale-95 disabled:opacity-50 text-sm uppercase tracking-widest mt-4"
                  >
                    {isSubmitting ? 'Authenticating submission...' : 'Send Elite Proposal'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;