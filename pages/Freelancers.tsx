
import React, { useState, useMemo } from 'react';
import { LOCATIONS } from '../constants';
import { Freelancer, AvailabilityStatus, UserRole, VettingStatus, Rate } from '../types';

interface FreelancersProps {
  freelancers: Freelancer[];
  user?: any;
  onNavigate: (page: string) => void;
  onStartChat: (id: string, name: string, avatar: string) => void;
}

const calculateVettingProgress = (vetting?: VettingStatus): number => {
  if (!vetting) return 0;
  const stages = [vetting.idVerified, vetting.portfolioReviewed, vetting.skillsAssessed, vetting.referencesChecked];
  return (stages.filter(Boolean).length / stages.length) * 100;
};

const Freelancers: React.FC<FreelancersProps> = ({ freelancers, user, onNavigate, onStartChat }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All of Zambia');
  const [sortBy, setSortBy] = useState('Recommended');
  const [selectedFreelancer, setSelectedFreelancer] = useState<Freelancer | null>(null);

  const filteredFreelancers = useMemo(() => {
    let result = freelancers.filter(f => {
      const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            f.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || f.title.toLowerCase().includes(filterCategory.toLowerCase());
      const matchesLocation = selectedLocation === 'All of Zambia' || f.location === selectedLocation;
      return matchesSearch && matchesCategory && matchesLocation;
    });
    return result;
  }, [freelancers, searchQuery, filterCategory, selectedLocation]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h1 className="text-4xl font-display font-extrabold text-brand-navy">Find <span className="text-brand-teal">Top Talent</span></h1>
        <div className="w-full md:w-96 relative">
          <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} type="text" placeholder="Search professionals..." className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 outline-none" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-72 space-y-8 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm h-fit">
           <h3 className="text-sm font-black text-brand-navy uppercase tracking-widest">Filters</h3>
           <div className="space-y-2">
             {['All', 'Design', 'Web', 'Marketing', 'Writing'].map(cat => (
               <label key={cat} className="flex items-center space-x-3 cursor-pointer"><input type="radio" name="category" checked={filterCategory === cat} onChange={() => setFilterCategory(cat)} className="w-4 h-4" /><span>{cat}</span></label>
             ))}
           </div>
        </aside>

        <div className="flex-1 space-y-6">
          {filteredFreelancers.map((f) => (
            <div key={f.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 group">
              <img src={f.avatar} className="h-32 w-32 rounded-[2rem] object-cover" alt={f.name} />
              <div className="flex-1">
                <h2 className="text-3xl font-display font-extrabold text-brand-navy">{f.name}</h2>
                <p className="text-brand-teal font-bold text-lg">{f.title}</p>
                <p className="text-gray-500 text-sm mt-4 line-clamp-2">{f.bio}</p>
                <div className="mt-8 flex gap-4">
                  <button onClick={() => setSelectedFreelancer(f)} className="px-8 py-3 bg-brand-navy text-white rounded-xl font-bold">Portfolio</button>
                  <button onClick={() => onStartChat(f.id, f.name, f.avatar)} className="px-8 py-3 border-2 border-brand-teal text-brand-teal rounded-xl font-bold">Message</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedFreelancer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-md">
          <div className="bg-white w-full max-w-5xl h-[90vh] rounded-[3rem] p-12 overflow-y-auto relative">
             <button onClick={() => setSelectedFreelancer(null)} className="absolute top-8 right-8 text-3xl">✕</button>
             <div className="flex flex-col md:flex-row gap-12">
                <img src={selectedFreelancer.avatar} className="h-48 w-48 rounded-[3rem] object-cover" alt={selectedFreelancer.name} />
                <div>
                   <h2 className="text-5xl font-display font-black text-brand-navy">{selectedFreelancer.name}</h2>
                   <p className="text-2xl text-brand-teal font-black mb-6">{selectedFreelancer.title}</p>
                   <p className="text-gray-600 text-xl font-light italic leading-relaxed">{selectedFreelancer.bio}</p>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Freelancers;
