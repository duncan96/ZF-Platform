import React, { useState, useMemo } from 'react';
import { MOCK_FREELANCERS, MOCK_JOBS } from '../constants';
import { Freelancer, Job } from '../types';

interface AdminReviewProps {
  onNavigate: (page: string) => void;
}

const AdminReview: React.FC<AdminReviewProps> = ({ onNavigate }) => {
  const [freelancers, setFreelancers] = useState<Freelancer[]>(MOCK_FREELANCERS);
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [activeTab, setActiveTab] = useState<'Freelancers' | 'Jobs'>('Freelancers');
  const [filter, setFilter] = useState<'Pending' | 'Verified' | 'Approved' | 'Rejected'>('Pending');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [selectedNrc, setSelectedNrc] = useState<string | null>(null);

  const filteredFreelancerQueue = useMemo(() => {
    const fStatus = filter === 'Approved' ? 'Verified' : filter;
    return freelancers.filter(f => f.verificationStatus === fStatus);
  }, [freelancers, filter]);

  const filteredJobQueue = useMemo(() => {
    return jobs.filter(j => j.verificationStatus === filter);
  }, [jobs, filter]);

  const handleApproveFreelancer = (id: string) => {
    setProcessingId(id);
    setTimeout(() => {
      setFreelancers(prev => prev.map(f => 
        f.id === id ? { ...f, isVerified: true, verificationStatus: 'Verified' } : f
      ));
      setProcessingId(null);
      alert("Freelancer Elite Status Approved!");
    }, 1500);
  };

  const handleApproveJob = (id: string) => {
    setProcessingId(id);
    setTimeout(() => {
      setJobs(prev => prev.map(j => 
        j.id === id ? { ...j, verificationStatus: 'Approved' } : j
      ));
      setProcessingId(null);
      alert("Job posting approved and live!");
    }, 1500);
  };

  const handleReject = (id: string, type: 'Freelancer' | 'Job') => {
    const reason = prompt(`Reason for rejection (this will be emailed to the ${type}):`, "Content does not meet platform quality standards.");
    if (reason === null) return;

    setProcessingId(id);
    setTimeout(() => {
      if (type === 'Freelancer') {
        setFreelancers(prev => prev.map(f => f.id === id ? { ...f, isVerified: false, verificationStatus: 'Rejected' } : f));
      } else {
        setJobs(prev => prev.map(j => j.id === id ? { ...j, verificationStatus: 'Rejected' } : j));
      }
      setProcessingId(null);
      alert(`${type} rejected. Notification sent.`);
    }, 1500);
  };

  return (
    <div className="bg-neutral-light min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 bg-brand-navy/5 px-4 py-1.5 rounded-full border border-brand-navy/10 mb-4">
               <span className="w-2 h-2 bg-red-500 rounded-full"></span>
               <span className="text-[10px] font-black text-brand-navy uppercase tracking-widest">Trust & Safety Hub</span>
            </div>
            <h1 className="text-4xl font-display font-black text-brand-navy">Review <span className="text-brand-teal italic">Dashboard.</span></h1>
          </div>
          
          <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
            {['Freelancers', 'Jobs'].map((tab) => (
              <button 
                key={tab}
                onClick={() => {
                  setActiveTab(tab as any);
                  setFilter('Pending');
                }}
                className={`px-8 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === tab ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-400 hover:text-brand-navy'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-8">
           {['Pending', activeTab === 'Freelancers' ? 'Verified' : 'Approved', 'Rejected'].map((s) => (
             <button 
              key={s} 
              onClick={() => setFilter(s as any)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === s ? 'bg-brand-teal text-brand-navy shadow-md' : 'text-gray-400 hover:bg-white'}`}
             >
               {s}
             </button>
           ))}
        </div>

        <div className="grid grid-cols-1 gap-8">
          {activeTab === 'Freelancers' ? (
            filteredFreelancerQueue.map(f => (
              <div key={f.id} className="bg-white rounded-[3rem] p-8 md:p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-1/3 space-y-6">
                    <div className="flex items-center space-x-6">
                      <img src={f.avatar} alt={f.name} className="w-24 h-24 rounded-3xl object-cover border-4 border-gray-50 shadow-inner" />
                      <div>
                        <h3 className="text-2xl font-bold text-brand-navy">{f.name}</h3>
                        <p className="text-brand-teal font-bold text-sm">{f.title}</p>
                      </div>
                    </div>
                    <div className="bg-neutral-light p-6 rounded-[2rem] border border-gray-100">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Bio</p>
                       <p className="text-xs text-gray-600 leading-relaxed italic">"{f.bio}"</p>
                    </div>
                  </div>

                  <div className="lg:w-1/3 space-y-4">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">NRC Verification</p>
                     {f.nrcImage ? (
                       <div onClick={() => setSelectedNrc(f.nrcImage || null)} className="group relative h-64 rounded-3xl overflow-hidden border-2 border-dashed border-gray-200 cursor-zoom-in">
                         <img src={f.nrcImage} alt="NRC" className="w-full h-full object-cover" />
                       </div>
                     ) : (
                       <div className="h-64 rounded-3xl bg-neutral-light border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300">No Document</div>
                     )}
                  </div>

                  <div className="lg:w-1/3 flex flex-col justify-center space-y-4">
                    {filter === 'Pending' && (
                      <div className="flex gap-4">
                        <button onClick={() => handleReject(f.id, 'Freelancer')} className="flex-1 bg-white border border-red-200 text-red-500 py-4 rounded-2xl font-bold text-xs">Reject</button>
                        <button onClick={() => handleApproveFreelancer(f.id)} className="flex-1 bg-brand-navy text-white py-4 rounded-2xl font-bold text-xs uppercase shadow-lg">Approve</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            filteredJobQueue.map(j => (
              <div key={j.id} className="bg-white rounded-[3rem] p-8 md:p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <div className="flex flex-col lg:flex-row gap-12">
                   <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                         <span className="text-[10px] font-black text-brand-teal uppercase tracking-widest px-3 py-1 bg-brand-teal/10 rounded-lg">{j.category}</span>
                         <span className="text-[10px] font-bold text-gray-400 uppercase">{j.postedAt}</span>
                      </div>
                      <h3 className="text-3xl font-display font-black text-brand-navy mb-4 leading-tight">{j.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-6">{j.description}</p>
                      <div className="flex items-center gap-6 pt-6 border-t border-gray-50">
                         <div>
                            <p className="text-[8px] font-black text-gray-400 uppercase mb-1">Budget</p>
                            <p className="font-bold text-brand-navy">{j.budget}</p>
                         </div>
                         <div>
                            <p className="text-[8px] font-black text-gray-400 uppercase mb-1">Posted By</p>
                            <p className="font-bold text-brand-navy">{j.client}</p>
                         </div>
                      </div>
                   </div>
                   <div className="lg:w-1/3 flex flex-col justify-center space-y-4">
                      {filter === 'Pending' && (
                        <div className="flex flex-col gap-4">
                           <div className="bg-brand-teal/5 p-6 rounded-[2rem] border border-brand-teal/10 mb-2">
                              <p className="text-[10px] font-black text-brand-teal uppercase mb-2">Vetting Checklist</p>
                              <label className="flex items-center gap-2 text-[10px] font-bold text-brand-navy mb-2"><input type="checkbox" className="rounded" /> No third-party spam</label>
                              <label className="flex items-center gap-2 text-[10px] font-bold text-brand-navy"><input type="checkbox" className="rounded" /> Budget is realistic</label>
                           </div>
                           <div className="flex gap-4">
                              <button onClick={() => handleReject(j.id, 'Job')} className="flex-1 bg-white border border-red-200 text-red-500 py-4 rounded-2xl font-bold text-xs">Flag Job</button>
                              <button onClick={() => handleApproveJob(j.id)} className="flex-1 bg-brand-navy text-white py-4 rounded-2xl font-bold text-xs uppercase shadow-lg">Approve Live</button>
                           </div>
                        </div>
                      )}
                   </div>
                </div>
              </div>
            ))
          )}

          {(activeTab === 'Freelancers' ? filteredFreelancerQueue.length : filteredJobQueue.length) === 0 && (
            <div className="py-32 text-center bg-white rounded-[3rem] border border-gray-100 shadow-sm">
               <span className="text-6xl mb-6 block">✨</span>
               <h3 className="text-2xl font-display font-black text-brand-navy">The {filter.toLowerCase()} queue is empty.</h3>
            </div>
          )}
        </div>
      </div>

      {selectedNrc && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
           <div className="absolute inset-0 bg-brand-navy/95 backdrop-blur-md" onClick={() => setSelectedNrc(null)}></div>
           <div className="relative max-w-4xl w-full bg-white rounded-[3rem] overflow-hidden shadow-2xl">
              <div className="p-4 flex justify-end">
                 <button onClick={() => setSelectedNrc(null)}>✕</button>
              </div>
              <img src={selectedNrc} alt="NRC Scan" className="w-full h-auto" />
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminReview;