
import React, { useState } from 'react';
import { CATEGORIES, LOCATIONS } from '../constants';
import { Job, UserRole } from '../types';
import { geminiService } from '../services/geminiService';

interface JobsProps {
  jobs: Job[];
  user: any;
  onNavigate: (page: string) => void;
}

const Jobs: React.FC<JobsProps> = ({ jobs, user, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [proposedBid, setProposedBid] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handleApplyClick = (job: Job) => {
    if (!user) { onNavigate('login'); return; }
    setApplyingJob(job);
    setProposedBid(job.budgetAmount?.toString() || '');
    setCoverLetter('');
    setShowSuccess(false);
    setIsApplyModalOpen(true);
  };

  const handleSubmitApplication = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setIsApplyModalOpen(false), 2000);
    }, 1500);
  };

  const formatBudget = (job: Job) => {
    if (job.budgetAmount && job.budgetUnit) {
        return `K${job.budgetAmount}${job.budgetUnit === 'Total' ? '' : ' / ' + job.budgetUnit}`;
    }
    return job.budget;
  };

  return (
    <div className="flex flex-col bg-neutral-light min-h-screen">
      <section className="bg-brand-navy pt-16 pb-20 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-6">Explore <span className="text-brand-teal italic">Opportunities.</span></h1>
          <div className="max-w-3xl mx-auto px-4">
            <input 
                type="text" 
                placeholder="Try 'Agri-Tech' or 'UI Design'..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-8 py-6 rounded-3xl text-brand-navy outline-none text-lg shadow-2xl"
            />
          </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
          <aside className="lg:w-72 space-y-10">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-24">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Sector</h3>
                  <div className="space-y-2">
                      <button onClick={() => setSelectedCategory('All')} className={`w-full text-left px-4 py-2 rounded-xl text-sm font-bold ${selectedCategory === 'All' ? 'bg-brand-navy text-white' : 'text-gray-500'}`}>All Sectors</button>
                      {CATEGORIES.map(cat => <button key={cat} onClick={() => setSelectedCategory(cat)} className={`w-full text-left px-4 py-2 rounded-xl text-sm font-bold ${selectedCategory === cat ? 'bg-brand-navy text-white' : 'text-gray-500'}`}>{cat}</button>)}
                  </div>
              </div>
          </aside>

          <div className="flex-1 space-y-8">
              {filteredJobs.map((job) => (
                <div key={job.id} className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                   <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-1">
                         <span className="text-brand-teal font-black text-[10px] uppercase tracking-widest bg-brand-teal/5 px-3 py-1 rounded-lg">{job.category}</span>
                         <h3 className="text-3xl font-display font-black text-brand-navy mt-4 mb-2">{job.title}</h3>
                         <p className="text-gray-500 text-sm mb-6 leading-relaxed">{job.description}</p>
                         <div className="flex gap-8">
                            <div><p className="text-[8px] font-black text-gray-400 uppercase mb-1">Budget</p><p className="text-xl font-black text-brand-navy">{formatBudget(job)}</p></div>
                            <div><p className="text-[8px] font-black text-gray-400 uppercase mb-1">Location</p><p className="text-xl font-black text-brand-navy">{job.location}</p></div>
                         </div>
                      </div>
                      <div className="flex flex-col justify-center gap-4">
                         <button onClick={() => handleApplyClick(job)} className="bg-brand-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-teal transition-all shadow-lg">Apply for Project</button>
                      </div>
                   </div>
                </div>
              ))}
          </div>
      </div>

      {isApplyModalOpen && applyingJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[3.5rem] p-10 md:p-14 shadow-2xl relative overflow-y-auto max-h-[90vh]">
            <button onClick={() => setIsApplyModalOpen(false)} className="absolute top-10 right-10 text-gray-400">✕</button>
            {showSuccess ? (
                <div className="text-center py-20 animate-in zoom-in-95"><div className="text-6xl mb-6">✓</div><h2 className="text-4xl font-display font-black">Proposal Sent</h2></div>
            ) : (
                <>
                    <h3 className="text-3xl font-display font-black mb-10">{applyingJob.title}</h3>
                    <div className="space-y-6">
                        <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)} rows={6} className="w-full p-6 rounded-2xl bg-neutral-light border-none outline-none" placeholder="Your professional proposal..." />
                        <div className="relative"><span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold">K</span><input type="number" value={proposedBid} onChange={e => setProposedBid(e.target.value)} className="w-full pl-10 pr-6 py-4 rounded-2xl bg-neutral-light" placeholder="Your Bid" /></div>
                        <button onClick={handleSubmitApplication} disabled={isSubmitting} className="w-full bg-brand-navy text-white py-6 rounded-2xl font-black uppercase shadow-xl hover:bg-brand-teal transition-all">
                            {isSubmitting ? 'Sending...' : 'Submit Elite Proposal'}
                        </button>
                    </div>
                </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
