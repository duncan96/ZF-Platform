
import React, { useState, useMemo } from 'react';
import { MOCK_FREELANCERS, LOCATIONS } from '../constants';
import { Freelancer, AvailabilityStatus, UserRole, VettingStatus } from '../types';

interface FreelancersProps {
  user?: any;
  onNavigate: (page: string) => void;
}

const calculateVettingProgress = (vetting?: VettingStatus): number => {
  if (!vetting) return 0;
  const stages = [
    vetting.idVerified,
    vetting.portfolioReviewed,
    vetting.skillsAssessed,
    vetting.referencesChecked
  ];
  const completed = stages.filter(Boolean).length;
  return (completed / stages.length) * 100;
};

const Freelancers: React.FC<FreelancersProps> = ({ user, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All of Zambia');
  const [minRating, setMinRating] = useState(0);
  const [availability, setAvailability] = useState<AvailabilityStatus | 'All'>('All');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [selectedFreelancer, setSelectedFreelancer] = useState<Freelancer | null>(null);
  const [sortBy, setSortBy] = useState('Recommended');
  
  // Membership Gate State
  const [showAccessGate, setShowAccessGate] = useState(false);
  const [gateReason, setGateReason] = useState<'portfolio' | 'chat'>('portfolio');

  // Testimonials State
  const [localTestimonials, setLocalTestimonials] = useState<Record<string, string[]>>({});
  const [testimonialInput, setTestimonialInput] = useState<Record<string, string>>({});

  // Client Token Payment Modal
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [isPayingToken, setIsPayingToken] = useState(false);
  const [targetFreelancer, setTargetFreelancer] = useState<string | null>(null);
  const [tokenTxId, setTokenTxId] = useState('');

  const filteredFreelancers = useMemo(() => {
    let result = MOCK_FREELANCERS.filter(f => {
      const matchesSearch = 
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = filterCategory === 'All' || f.skills.some(s => s.toLowerCase().includes(filterCategory.toLowerCase())) || f.title.toLowerCase().includes(filterCategory.toLowerCase());
      const matchesLocation = selectedLocation === 'All of Zambia' || f.location === selectedLocation;
      const matchesRating = f.rating >= minRating;
      const matchesAvailability = availability === 'All' || f.availability === availability;
      const matchesPrice = f.hourlyRate >= priceRange.min && f.hourlyRate <= priceRange.max;
      const matchesVerification = !verifiedOnly || calculateVettingProgress(f.vetting) === 100;
      return matchesSearch && matchesCategory && matchesLocation && matchesRating && matchesAvailability && matchesPrice && matchesVerification;
    });

    if (sortBy === 'Highest Rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'Lowest Rate') {
      result = [...result].sort((a, b) => a.hourlyRate - b.hourlyRate);
    } else if (sortBy === 'Highest Rate') {
      result = [...result].sort((a, b) => b.hourlyRate - a.hourlyRate);
    }

    return result;
  }, [searchQuery, filterCategory, selectedLocation, minRating, availability, priceRange, verifiedOnly, sortBy]);

  const handleHireClick = (name: string) => {
    if (!user) {
      setGateReason('chat');
      setShowAccessGate(true);
      return;
    }

    if (user.role === UserRole.CLIENT && !user.hasPaidCommitment) {
      setTargetFreelancer(name);
      setShowTokenModal(true);
      return;
    }
    
    const phoneNumber = "260979367054";
    const text = encodeURIComponent(`Hi, I found ${name} on Zambia Freelancers and I'm interested in discussing a project.`);
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  const handleViewPortfolio = (f: Freelancer) => {
    if (!user) {
      setGateReason('portfolio');
      setShowAccessGate(true);
      return;
    }
    setSelectedFreelancer(f);
  };

  const handlePayToken = () => {
    if (tokenTxId.length < 5) {
        alert("Please enter the transaction ID from your Mobile Money SMS.");
        return;
    }
    setIsPayingToken(true);
    setTimeout(() => {
      setIsPayingToken(false);
      user.hasPaidCommitment = true; 
      setShowTokenModal(false);
      handleHireClick(targetFreelancer!);
    }, 2500);
  };

  const handleAddTestimonial = (projectId: string) => {
    const input = testimonialInput[projectId]?.trim();
    if (!input) return;

    setLocalTestimonials(prev => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), input]
    }));
    setTestimonialInput(prev => ({ ...prev, [projectId]: '' }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-display font-extrabold text-brand-navy mb-2">Find <span className="text-brand-teal">Top Talent</span></h1>
          <p className="text-gray-500">Connecting you with Zambia's most reliable and vetted independent professionals.</p>
        </div>
        <div className="w-full md:w-96">
          <div className="relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, skill, or title..." 
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-brand-teal outline-none transition-all shadow-sm"
            />
            <svg className="absolute left-4 top-4.5 h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-72 space-y-8 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm h-fit sticky top-24">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-brand-navy uppercase tracking-widest">Filters</h3>
            <button onClick={() => {setFilterCategory('All'); setSelectedLocation('All of Zambia'); setMinRating(0); setAvailability('All'); setPriceRange({ min: 0, max: 2000 }); setVerifiedOnly(false); setSearchQuery(''); setSortBy('Recommended');}} className="text-[10px] font-bold text-brand-teal uppercase hover:underline">Reset</button>
          </div>
          <div>
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Vetting Status</h4>
            <label className="flex items-center space-x-3 cursor-pointer group">
              <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="w-5 h-5 text-brand-teal focus:ring-brand-teal border-gray-300 rounded-lg cursor-pointer" />
              <span className={`text-sm font-bold ${verifiedOnly ? 'text-brand-teal' : 'text-gray-600'}`}>Top Tier (100% Vetted)</span>
            </label>
          </div>
          <div>
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Specialization</h4>
            <div className="space-y-2">
              {['All', 'Design', 'Web', 'Marketing', 'Writing', 'Video'].map(cat => (
                <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                  <input type="radio" name="category" checked={filterCategory === cat} onChange={() => setFilterCategory(cat)} className="w-4 h-4 text-brand-teal focus:ring-brand-teal" />
                  <span className={`text-sm font-medium ${filterCategory === cat ? 'text-brand-teal font-bold' : 'text-gray-600'}`}>{cat}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-xl font-display font-extrabold text-brand-navy">
              {filteredFreelancers.length} {filteredFreelancers.length === 1 ? 'Talent' : 'Talents'} Found
            </h2>
            <div className="flex items-center space-x-3 bg-white px-5 py-2.5 rounded-2xl border border-gray-100 shadow-sm">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm font-bold text-brand-teal outline-none cursor-pointer bg-transparent"
              >
                <option value="Recommended">Recommended</option>
                <option value="Highest Rating">Highest Rating</option>
                <option value="Lowest Rate">Lowest Rate</option>
                <option value="Highest Rate">Highest Rate</option>
              </select>
            </div>
          </div>

          {filteredFreelancers.map((f) => {
            const progress = calculateVettingProgress(f.vetting);
            const isTopTier = progress === 100;
            
            return (
              <div key={f.id} className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col md:flex-row gap-8 group">
                <div className="flex-shrink-0 text-center">
                  <div className="h-28 w-28 md:h-36 md:w-36 rounded-[2rem] overflow-hidden mb-4 mx-auto border-4 border-gray-50 shadow-inner group-hover:scale-105 transition-transform">
                    <img src={f.avatar} alt={f.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex items-center justify-center space-x-1 mb-2 bg-neutral-light py-1 rounded-full">
                    <span className="text-brand-navy font-black text-sm">{f.rating}</span>
                    <span className="text-brand-teal">★</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-3xl font-display font-extrabold text-brand-navy">{f.name}</h2>
                        {isTopTier && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-gold/10 text-gold-dark border border-gold/20 uppercase tracking-widest" title="Top Tier Specialist">
                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Top Tier Pro
                          </span>
                        )}
                      </div>
                      <p className="text-brand-teal font-bold text-lg">{f.title}</p>
                      
                      {/* Verified Skills Display */}
                      {f.verifiedSkills && f.verifiedSkills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                           {f.verifiedSkills.map(skill => (
                             <span key={skill} className="px-2 py-0.5 bg-brand-teal text-brand-navy text-[8px] font-black uppercase tracking-widest rounded shadow-sm border border-white/20 flex items-center">
                               <span className="mr-1">✓</span> {skill}
                             </span>
                           ))}
                        </div>
                      )}

                      <div className="mt-4 space-y-1">
                        <div className="flex justify-between items-center text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">
                          <span>Vetting Progress</span>
                          <span className={isTopTier ? 'text-gold-dark' : 'text-brand-teal'}>{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-1000 ${isTopTier ? 'bg-gold' : 'bg-brand-teal'}`} style={{ width: `${progress}%` }}></div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-4 font-medium">📍 {f.location}</p>
                    </div>
                    <div className="text-left md:text-right bg-neutral-light p-4 rounded-3xl border border-gray-100">
                      <p className="text-3xl font-black text-brand-navy tracking-tight">K{f.hourlyRate}<span className="text-xs font-bold text-gray-400 ml-1">/hr</span></p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2">{f.bio}</p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-50">
                    <button onClick={() => handleViewPortfolio(f)} className="flex-1 bg-brand-navy text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-teal transition-all shadow-lg active:scale-95">Explore Portfolio</button>
                    <button onClick={() => handleHireClick(f.name)} className="flex-1 bg-white border-2 border-brand-teal/30 text-brand-teal px-8 py-4 rounded-2xl font-bold hover:bg-brand-teal/5 transition-all">Instant Chat</button>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredFreelancers.length === 0 && (
            <div className="bg-white p-20 rounded-[3rem] text-center border border-gray-100">
              <span className="text-6xl mb-6 block">🔎</span>
              <h3 className="text-2xl font-bold text-brand-navy mb-2">No matching talent found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query.</p>
              <button onClick={() => {setFilterCategory('All'); setSelectedLocation('All of Zambia'); setMinRating(0); setSearchQuery(''); setSortBy('Recommended');}} className="mt-6 text-brand-teal font-bold hover:underline">Clear all filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Membership Access Gate Modal */}
      {showAccessGate && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-brand-navy/95 backdrop-blur-xl" onClick={() => setShowAccessGate(false)}></div>
           <div className="relative bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="p-10 md:p-14 text-center">
                 <div className="w-24 h-24 bg-brand-teal/10 text-brand-teal rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner relative">
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    <div className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold animate-bounce">!</div>
                 </div>
                 <h2 className="text-3xl font-display font-black text-brand-navy mb-4 leading-tight">
                    Join the <span className="text-brand-teal italic">Elite Network</span>
                 </h2>
                 <p className="text-gray-500 mb-10 text-sm leading-relaxed">
                    Full access to {gateReason === 'portfolio' ? 'detailed portfolios, project case studies, and client testimonials' : 'direct messaging and instant hiring features'} is reserved for registered members.
                 </p>
                 
                 <div className="space-y-4 mb-10">
                    <div className="flex items-center space-x-3 text-left bg-neutral-light p-4 rounded-2xl border border-gray-50">
                       <span className="text-xl">🛡️</span>
                       <div>
                          <p className="text-xs font-black text-brand-navy uppercase tracking-widest">Top-Tier Vetted Talent</p>
                          <p className="text-[10px] text-gray-400">Deal with authenticated professionals only.</p>
                       </div>
                    </div>
                    <div className="flex items-center space-x-3 text-left bg-neutral-light p-4 rounded-2xl border border-gray-50">
                       <span className="text-xl">💸</span>
                       <div>
                          <p className="text-xs font-black text-brand-navy uppercase tracking-widest">Secure Escrow Rails</p>
                          <p className="text-[10px] text-gray-400">Integrated MoMo payments protection.</p>
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 gap-4">
                    <button 
                      onClick={() => onNavigate('register')}
                      className="w-full bg-brand-navy text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-brand-teal transition-all active:scale-95"
                    >
                       Create Free Account
                    </button>
                    <button 
                      onClick={() => onNavigate('login')}
                      className="w-full bg-white border-2 border-gray-100 text-brand-navy py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all text-sm uppercase tracking-widest"
                    >
                       Log In
                    </button>
                 </div>
                 
                 <button 
                    onClick={() => setShowAccessGate(false)}
                    className="mt-8 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-navy transition-colors"
                 >
                    Maybe Later
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Freelancer Detail Modal */}
      {selectedFreelancer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-navy/90 backdrop-blur-md" onClick={() => setSelectedFreelancer(null)}></div>
          <div className="relative bg-white w-full max-w-5xl h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
            <button onClick={() => setSelectedFreelancer(null)} className="absolute top-8 right-8 z-10 bg-white p-3 rounded-full shadow-lg border border-gray-100 hover:text-brand-teal transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="flex-1 overflow-y-auto p-8 md:p-12">
               <div className="flex flex-col md:flex-row gap-12 items-center md:items-start mb-12">
                  <div className="relative">
                    <img src={selectedFreelancer.avatar} className="h-48 w-48 rounded-[3rem] border-[10px] border-white shadow-2xl object-cover" alt={selectedFreelancer.name} />
                    {calculateVettingProgress(selectedFreelancer.vetting) === 100 && <div className="absolute -bottom-2 -right-2 bg-gold text-brand-navy p-3 rounded-2xl shadow-lg font-black text-xs uppercase tracking-widest border-4 border-white">Top Tier</div>}
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-2">
                      <h2 className="text-5xl font-display font-black text-brand-navy">{selectedFreelancer.name}</h2>
                      {calculateVettingProgress(selectedFreelancer.vetting) === 100 && (
                        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-black bg-gold text-brand-navy uppercase tracking-widest shadow-lg">
                          <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Top Tier Specialist
                        </span>
                      )}
                    </div>
                    <p className="text-2xl text-brand-teal font-black mb-6">{selectedFreelancer.title}</p>
                    
                    {/* Verified Skills Display in Modal */}
                    {selectedFreelancer.verifiedSkills && selectedFreelancer.verifiedSkills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                         {selectedFreelancer.verifiedSkills.map(skill => (
                           <span key={skill} className="px-4 py-1.5 bg-brand-teal text-brand-navy text-xs font-black uppercase tracking-widest rounded-xl shadow-lg border border-white/20 flex items-center">
                             <span className="mr-2 text-lg">👑</span> {skill} Academy Certified
                           </span>
                         ))}
                      </div>
                    )}

                    {/* Vetting Progress Bar Detail */}
                    <div className="max-w-md mb-8">
                       <div className="flex justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                          <span>Vetting Stages (Completed: {calculateVettingProgress(selectedFreelancer.vetting)}%)</span>
                       </div>
                       <div className="grid grid-cols-4 gap-2 mb-4">
                          {[
                            { label: 'ID Verified', status: selectedFreelancer.vetting?.idVerified },
                            { label: 'Portfolio', status: selectedFreelancer.vetting?.portfolioReviewed },
                            { label: 'Skills', status: selectedFreelancer.vetting?.skillsAssessed },
                            { label: 'References', status: selectedFreelancer.vetting?.referencesChecked }
                          ].map((stage, i) => (
                            <div key={i} className="flex flex-col space-y-2">
                               <div className={`h-2 rounded-full ${stage.status ? 'bg-brand-teal' : 'bg-gray-100'}`}></div>
                               <span className={`text-[8px] font-bold text-center ${stage.status ? 'text-brand-navy' : 'text-gray-300'}`}>{stage.label}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <p className="text-gray-600 text-xl font-light italic max-w-2xl leading-relaxed">"{selectedFreelancer.bio}"</p>
                    
                    <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                        <button onClick={() => {setSelectedFreelancer(null); handleHireClick(selectedFreelancer.name);}} className="bg-brand-navy text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-brand-teal shadow-xl transition-all">Start Project Chat</button>
                        <div className="px-8 py-5 bg-neutral-light rounded-2xl border border-gray-100">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Current Rate</p>
                            <p className="text-2xl font-black text-brand-navy">K{selectedFreelancer.hourlyRate}/hr</p>
                        </div>
                    </div>
                  </div>
               </div>

               <div>
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8 flex items-center">
                    <span className="w-8 h-px bg-gray-200 mr-4"></span>
                    Showcased Work
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     {selectedFreelancer.portfolio.map(project => (
                        <div key={project.id} className="group bg-neutral-light rounded-[2.5rem] overflow-hidden border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-500">
                           <div className="aspect-video overflow-hidden relative">
                              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                              {project.videoLink && (
                                <div className="absolute inset-0 flex items-center justify-center bg-brand-navy/30 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <a href={project.videoLink} target="_blank" rel="noopener noreferrer" className="bg-brand-teal text-brand-navy p-4 rounded-full shadow-2xl hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                      <path d="M8 5v14l11-7z" />
                                    </svg>
                                  </a>
                                </div>
                              )}
                           </div>
                           <div className="p-8 flex-1 flex flex-col">
                              <span className="text-[10px] font-black text-brand-teal uppercase tracking-widest">{project.category}</span>
                              <div className="flex justify-between items-start mt-1 mb-4">
                                <h4 className="text-2xl font-bold text-brand-navy">{project.title}</h4>
                                {project.videoLink && (
                                  <a href={project.videoLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-brand-teal hover:underline text-[10px] font-black uppercase tracking-widest">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                      <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09s-.03 1.29-.1 2.09c-.06.8-.15 1.43-.28 1.9-.13.47-.4.87-.8 1.1-.4.23-1.07.4-2.02.5-.94.11-2.14.16-3.58.16s-2.64-.05-3.58-.16c-.95-.1-1.62-.27-2.02-.5-.4-.23-.67-.63-.8-1.1-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09s.03-1.29.1-2.09.06-.8.15-1.43.28-1.9.13-.47.4-.87.8-1.1.4-.23 1.07-.4 2.02-.5.94-.11 2.14-.16 3.58-.16s2.64.05 3.58.16c.95.1 1.62.27 2.02.5.4.23.67.63.8 1.1z" />
                                    </svg>
                                    <span>Watch Video</span>
                                  </a>
                                )}
                              </div>
                              <p className="text-gray-600 text-sm leading-relaxed mb-8">{project.description}</p>
                              
                              <div className="mt-auto space-y-4">
                                <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Client Testimonials</h5>
                                
                                <div className="space-y-3">
                                  {/* Existing Testimonial */}
                                  {project.testimonial && (
                                     <div className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm relative italic text-gray-500 text-xs">
                                        <span className="absolute -top-4 left-6 text-4xl text-brand-teal opacity-20">“</span>
                                        {project.testimonial}
                                     </div>
                                  )}
                                  
                                  {/* Local New Testimonials */}
                                  {(localTestimonials[project.id] || []).map((t, idx) => (
                                    <div key={idx} className="bg-brand-teal/5 p-6 rounded-3xl border border-brand-teal/10 relative italic text-brand-navy text-xs animate-in slide-in-from-bottom-2 duration-300">
                                      <span className="absolute -top-4 left-6 text-4xl text-brand-teal opacity-40">“</span>
                                      {t}
                                    </div>
                                  ))}
                                </div>

                                {/* Add Testimonial Form */}
                                <div className="pt-4 border-t border-gray-50">
                                  <textarea 
                                    value={testimonialInput[project.id] || ''}
                                    onChange={(e) => setTestimonialInput(prev => ({ ...prev, [project.id]: e.target.value }))}
                                    placeholder="Leave a client testimonial..."
                                    className="w-full p-4 bg-white rounded-2xl border border-gray-100 outline-none text-xs focus:ring-2 ring-brand-teal/20 transition-all resize-none"
                                    rows={2}
                                  />
                                  <button 
                                    onClick={() => handleAddTestimonial(project.id)}
                                    className="mt-2 w-full bg-brand-navy text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-teal transition-all"
                                  >
                                    Add Testimonial
                                  </button>
                                </div>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Freelancers;
