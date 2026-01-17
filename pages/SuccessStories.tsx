
import React, { useState, useEffect } from 'react';
import { MOCK_SUCCESS_STORIES } from '../constants';
import { geminiService } from '../services/geminiService';

interface SuccessStoriesProps {
  onNavigate: (page: string) => void;
}

const PROVINCIAL_DATA: Record<string, { freelancers: number, growth: string, topSkill: string }> = {
  'Lusaka': { freelancers: 1240, growth: '+22%', topSkill: 'UI/UX Design' },
  'Copperbelt': { freelancers: 850, growth: '+15%', topSkill: 'Software Dev' },
  'Southern': { freelancers: 420, growth: '+30%', topSkill: 'Photography' },
  'Central': { freelancers: 310, growth: '+12%', topSkill: 'Content Writing' },
  'Eastern': { freelancers: 280, growth: '+8%', topSkill: 'Digital Marketing' },
  'North-Western': { freelancers: 150, growth: '+40%', topSkill: 'Data Science' },
  'Northern': { freelancers: 120, growth: '+5%', topSkill: 'Agriculture Tech' },
  'Muchinga': { freelancers: 95, growth: '+18%', topSkill: 'Legal Research' },
  'Luapula': { freelancers: 88, growth: '+10%', topSkill: 'Translation' },
  'Western': { freelancers: 75, growth: '+12%', topSkill: 'Video Editing' },
};

const CATEGORY_IMPACT = [
  { name: 'Software Dev', share: '35%', revenue: 'K1.2M' },
  { name: 'Creative Design', share: '28%', revenue: 'K850k' },
  { name: 'Digital Marketing', share: '15%', revenue: 'K420k' },
  { name: 'Writing/Legal', share: '12%', revenue: 'K310k' },
  { name: 'Others', share: '10%', revenue: 'K250k' },
];

const SuccessStories: React.FC<SuccessStoriesProps> = ({ onNavigate }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiStory, setAiStory] = useState<{name: string, content: string} | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string | null>('Lusaka');
  const [isDownloading, setIsDownloading] = useState(false);
  const [counter, setCounter] = useState(2500000); // K2.5M starting

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => prev + Math.floor(Math.random() * 150));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleInspireMe = async () => {
    setIsGenerating(true);
    const names = ['Kondwani', 'Mutale', 'Taonga', 'Chanda', 'Zila'];
    const niches = ['Cloud Architecture', 'Digital Art', 'Agricultural Tech', 'Fintech', 'Legal Research'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomNiche = niches[Math.floor(Math.random() * niches.length)];
    
    const story = await geminiService.generateSuccessStory(randomName, randomNiche);
    setAiStory({ name: randomName, content: story });
    setIsGenerating(false);
  };

  const downloadReport = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const headers = ['Metric', 'Value', 'Growth Rate', 'Notes'];
      const data = [
        ['Total Payouts', `K${(counter/1000000).toFixed(2)}M`, '+18%', 'Mobile Money Integrated'],
        ['Active Elite Creators', '420', '+25%', 'Verified via NRC/Biometrics'],
        ['Corporate Partners', '85', '+12%', 'Local & International'],
        ['Dispute Rate', '0.2%', '-5%', 'Escrow Safety Mechanism']
      ];
      const csvContent = [headers.join(','), ...data.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `ZF_Impact_Report_Q2_2024.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col bg-white">
      {/* 1. Impact Report Hero */}
      <section className="relative bg-brand-navy min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-teal/5 -skew-x-12 transform translate-x-24"></div>
        <div className="absolute inset-0 opacity-20">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-brand-teal/20 via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-4xl">
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-px w-12 bg-brand-teal"></div>
                <span className="text-brand-teal font-black text-xs uppercase tracking-[0.4em]">Impact Report 2024</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-display font-extrabold text-white leading-tight mb-8">
                The Economy of <br/>
                <span className="text-brand-teal italic">Excellence.</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 max-w-xl leading-relaxed font-light mb-12">
                We track the redistribution of global capital into local Zambian communities. Real people, real growth, real impact.
              </p>
              <div className="flex flex-wrap gap-12 mb-12">
                <div className="flex flex-col">
                  <span className="text-white font-bold text-5xl tabular-nums tracking-tighter">K{(counter / 1000000).toFixed(2)}M</span>
                  <span className="text-brand-teal text-[10px] font-black uppercase tracking-widest mt-2">Total GMW Processed</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-5xl">99.8%</span>
                  <span className="text-brand-teal text-[10px] font-black uppercase tracking-widest mt-2">Payout Success Rate</span>
                </div>
              </div>
              <button 
                onClick={downloadReport}
                disabled={isDownloading}
                className="bg-brand-teal text-brand-navy px-10 py-5 rounded-2xl font-bold hover:bg-white transition-all shadow-[0_20px_40px_rgba(136,201,185,0.2)] flex items-center space-x-4 group"
              >
                <span>{isDownloading ? 'Generating Analysis...' : 'Download Full Impact Data'}</span>
                {!isDownloading && <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>}
              </button>
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-6">
               <div className="p-8 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 flex flex-col justify-between h-64 hover:border-brand-teal/30 transition-all">
                  <span className="text-4xl">🇿🇲</span>
                  <div>
                    <p className="text-4xl font-black text-white">10/10</p>
                    <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mt-1">Provinces Covered</p>
                  </div>
               </div>
               <div className="p-8 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 flex flex-col justify-between h-64 mt-12 hover:border-brand-teal/30 transition-all">
                  <span className="text-4xl">📱</span>
                  <div>
                    <p className="text-4xl font-black text-white">MTN/Airtel</p>
                    <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mt-1">Instant Payout Rails</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Message from our Founder - Duncan Munakabayo (Monogram Aesthetic) */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
              <div className="flex-1 relative group w-full">
                 <div className="absolute -inset-4 bg-brand-navy/5 rounded-[4rem] -rotate-3 transition-transform group-hover:rotate-0 duration-700"></div>
                 <div className="relative rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] border-[12px] border-white aspect-[4/5] bg-brand-navy flex items-center justify-center">
                    {/* Replaced incorrect image with a stylized brand monogram for Duncan Munakabayo */}
                    <div className="text-center">
                       <p className="text-brand-teal font-display font-black text-9xl tracking-tighter opacity-20">DM</p>
                       <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 border-2 border-brand-teal/30 rounded-full animate-ping opacity-20"></div>
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent opacity-40"></div>
                 </div>
                 <div className="absolute -bottom-8 -right-8 bg-brand-navy text-white p-10 rounded-[2.5rem] shadow-2xl border border-brand-teal/30 transform transition-transform group-hover:scale-105">
                    <p className="text-3xl font-display font-black leading-none">Duncan</p>
                    <p className="text-brand-teal font-black text-xs tracking-[0.3em] uppercase mt-2">Munakabayo</p>
                    <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-1">Founder & CEO</p>
                 </div>
              </div>
              <div className="flex-1 space-y-12">
                 <div className="space-y-4">
                    <span className="text-brand-teal font-black text-xs uppercase tracking-[0.4em]">The Visionary</span>
                    <h2 className="text-4xl md:text-6xl font-display font-extrabold text-brand-navy leading-tight">
                      Empowerment through <br/><span className="text-brand-teal italic">Local Innovation.</span>
                    </h2>
                 </div>
                 <div className="space-y-8 text-gray-600 text-lg leading-relaxed font-light">
                    <p className="first-letter:text-5xl first-letter:font-black first-letter:text-brand-teal first-letter:mr-3 first-letter:float-left">
                      "When we founded Zambia Freelancers, the goal was simple: to ensure that a world-class developer in Kitwe or a brilliant designer in Lusaka didn't have to leave home to find world-class opportunities."
                    </p>
                    <p>
                      "We aren't just a website; we are the financial and legal rails for the new Zambian economy. By integrating Mobile Money and NRC verification, we've built a trust-layer that allows local creators to compete globally while keeping the capital flowing through our own communities."
                    </p>
                    <div className="p-8 bg-neutral-light rounded-3xl border-l-4 border-brand-teal italic font-medium text-brand-navy">
                      "Zambia isn't a 'developing' market in my eyes; it's a global talent hub that just needed the right infrastructure to be unleashed. We are that infrastructure."
                    </div>
                 </div>
                 <div className="pt-8 border-t border-gray-100 flex items-center space-x-6">
                    <div className="h-14 w-14 rounded-full bg-brand-navy flex items-center justify-center border-2 border-brand-teal">
                        <span className="text-brand-teal font-display font-black">DM</span>
                    </div>
                    <div>
                       <p className="font-bold text-xl text-brand-navy">Duncan Munakabayo</p>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Chief Executive Officer</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 3. Detailed Sector Analysis */}
      <section className="py-32 bg-neutral-light relative z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-[120px] -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <h2 className="text-4xl font-display font-extrabold text-brand-navy mb-4">Category <br/><span className="text-brand-teal">Revenue Share</span></h2>
              <p className="text-gray-500 mb-12 max-w-sm">A breakdown of project volume across our primary sectors in Zambia.</p>
              <div className="space-y-8">
                 {CATEGORY_IMPACT.map((item, idx) => (
                   <div key={idx} className="space-y-3">
                      <div className="flex justify-between items-end">
                         <span className="font-black text-brand-navy uppercase text-xs tracking-widest">{item.name}</span>
                         <span className="text-sm font-black text-brand-teal">{item.revenue} • {item.share}</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                         <div className="h-full bg-brand-navy rounded-full transition-all duration-1000" style={{ width: item.share }}></div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
            
            <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-2xl relative">
               <div className="absolute top-8 right-12 text-brand-teal opacity-20 text-6xl font-black italic">DATA</div>
               <h3 className="text-2xl font-display font-extrabold text-brand-navy mb-10">Platform Vitality</h3>
               <div className="grid grid-cols-2 gap-8">
                  <div className="p-8 bg-neutral-light rounded-[2.5rem] border border-gray-50 group hover:border-brand-teal transition-all">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Avg. Payout Time</p>
                     <p className="text-4xl font-black text-brand-navy group-hover:text-brand-teal transition-colors">12m</p>
                     <p className="text-[10px] text-brand-teal font-bold mt-2">Via MTN/Airtel MoMo</p>
                  </div>
                  <div className="p-8 bg-neutral-light rounded-[2.5rem] border border-gray-50 group hover:border-brand-teal transition-all">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Identity Proof</p>
                     <p className="text-4xl font-black text-brand-navy group-hover:text-brand-teal transition-colors">NRC</p>
                     <p className="text-[10px] text-brand-teal font-bold mt-2">Biometric Matched</p>
                  </div>
                  <div className="p-8 bg-neutral-light rounded-[2.5rem] border border-gray-50 group hover:border-brand-teal transition-all">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Fee Savings</p>
                     <p className="text-4xl font-black text-brand-navy group-hover:text-brand-teal transition-colors">K180k</p>
                     <p className="text-[10px] text-brand-teal font-bold mt-2">vs Int. Competitors</p>
                  </div>
                  <div className="p-8 bg-neutral-light rounded-[2.5rem] border border-gray-50 group hover:border-brand-teal transition-all">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Verification Bar</p>
                     <p className="text-4xl font-black text-brand-navy group-hover:text-brand-teal transition-colors">14%</p>
                     <p className="text-[10px] text-brand-teal font-bold mt-2">Elite Selection Rate</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Provincial Heatmap Navigation */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-navy mb-4">Provincial <span className="text-brand-teal italic">Growth.</span></h2>
              <p className="text-gray-500 text-lg leading-relaxed">We map digital opportunity across every province. Tap a region to see the local impact.</p>
            </div>
            <div className="flex items-center space-x-2 bg-neutral-light px-4 py-2 rounded-full border border-gray-100">
               <span className="w-2 h-2 bg-emerald rounded-full"></span>
               <span className="text-[10px] font-black text-brand-navy uppercase tracking-widest">Live Updates</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-2 gap-4">
              {Object.keys(PROVINCIAL_DATA).map(loc => (
                <button 
                  key={loc} 
                  onClick={() => setSelectedProvince(loc)}
                  className={`p-6 rounded-[2rem] border transition-all duration-300 text-center relative overflow-hidden group ${selectedProvince === loc ? 'bg-brand-navy border-brand-teal shadow-2xl scale-105' : 'bg-white border-gray-100 hover:border-brand-teal'}`}
                >
                  <h4 className={`text-sm font-black uppercase tracking-widest ${selectedProvince === loc ? 'text-white' : 'text-brand-navy group-hover:text-brand-teal'}`}>{loc}</h4>
                  {selectedProvince === loc && <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-teal"></div>}
                </button>
              ))}
            </div>

            <div className="w-full lg:w-[450px] sticky top-32">
               {selectedProvince && (
                 <div className="bg-brand-navy rounded-[3.5rem] p-12 text-white shadow-[0_50px_100px_rgba(11,21,33,0.3)] animate-in zoom-in-95 duration-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-brand-teal/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
                    <div className="relative z-10">
                       <div className="flex items-center space-x-3 mb-8">
                          <span className="text-3xl">📍</span>
                          <h3 className="text-3xl font-display font-black text-brand-teal">{selectedProvince}</h3>
                       </div>
                       <div className="space-y-10">
                          <div>
                             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Verified Professional Network</p>
                             <p className="text-5xl font-black">{PROVINCIAL_DATA[selectedProvince].freelancers}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-6 pt-10 border-t border-white/10">
                             <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Growth Rate</p>
                                <p className="text-2xl font-bold text-emerald">{PROVINCIAL_DATA[selectedProvince].growth}</p>
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Top Industry</p>
                                <p className="text-xl font-bold text-brand-teal leading-tight">{PROVINCIAL_DATA[selectedProvince].topSkill}</p>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Success Stories Grid */}
      <section className="py-40 bg-neutral-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-32">
            <h2 className="text-5xl md:text-7xl font-display font-extrabold text-brand-navy mb-8">The <span className="text-brand-teal italic">Pioneers.</span></h2>
            <div className="w-32 h-2 bg-brand-teal mx-auto rounded-full"></div>
          </div>

          <div className="space-y-48">
            {MOCK_SUCCESS_STORIES.map((story, index) => (
              <div key={story.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-24 group`}>
                <div className="flex-1 relative">
                  <div className={`absolute -inset-16 ${index % 2 === 0 ? 'bg-brand-teal/10' : 'bg-brand-navy/10'} rounded-full blur-[120px] -z-10 animate-pulse`}></div>
                  <div className="relative aspect-[4/5] md:aspect-[4/3] rounded-[4rem] overflow-hidden shadow-[0_60px_120px_rgba(0,0,0,0.18)] border-[16px] border-white transition-all duration-1000 group-hover:scale-[1.02]">
                    <img src={story.image} alt={story.freelancerName} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
                    <div className="absolute bottom-10 left-10 right-10">
                       <div className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl flex items-center justify-between border border-white">
                          <div>
                            <p className="text-brand-navy font-black text-4xl leading-none">{story.impactMetric}</p>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">{story.impactLabel}</p>
                          </div>
                          <div className="h-14 w-14 rounded-2xl bg-brand-navy flex items-center justify-center text-brand-teal text-xl">✓</div>
                       </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-10">
                  <div className="space-y-4">
                    <span className="text-brand-teal font-black text-xs uppercase tracking-[0.5em]">{story.niche} Specialist</span>
                    <h3 className="text-5xl md:text-6xl font-display font-extrabold text-brand-navy leading-tight">
                      {story.storyTitle}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-xl leading-relaxed font-light italic">
                    "{story.content}"
                  </p>
                  <div className="pt-10 flex items-center space-x-8 border-t border-gray-200">
                     <div className="h-20 w-20 rounded-3xl overflow-hidden bg-brand-navy border-4 border-white shadow-xl">
                        <img src={`https://picsum.photos/seed/${story.id}/200/200`} alt={story.freelancerName} className="h-full w-full object-cover grayscale" />
                     </div>
                     <div>
                       <p className="font-bold text-2xl text-brand-navy">{story.freelancerName}</p>
                       <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mt-1">Verified Elite Professional</p>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-40 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="w-full h-full bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-brand-teal via-transparent to-transparent"></div>
        </div>
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
           <h2 className="text-5xl md:text-8xl font-display font-extrabold text-white mb-10">Your Story <br/><span className="text-brand-teal italic">Starts Here.</span></h2>
           <p className="text-gray-400 text-xl mb-16 max-w-xl mx-auto font-light leading-relaxed">Join the platform that honors your skill and protects your effort. Built by Zambians, for the world.</p>
           <div className="flex flex-col sm:flex-row justify-center gap-8">
             <button 
                onClick={() => onNavigate('register')}
                className="bg-brand-teal text-brand-navy px-16 py-6 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-[0_20px_50px_rgba(136,201,185,0.3)] active:scale-95"
             >
                Apply for Elite Status
             </button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
