
import React from 'react';
import { MOCK_FREELANCERS } from '../constants';
import { Freelancer } from '../types';

interface IndustryLandingProps {
  industry: string;
  onNavigate: (page: string) => void;
}

const INDUSTRY_CONFIGS: Record<string, {
  title: string;
  subtitle: string;
  heroImg: string;
  howItWorks: { step: string; desc: string }[];
  searchTerms: string[];
}> = {
  'Agriculture': {
    title: 'Top-Tier Agro-Consultants',
    subtitle: 'Maximize your yields with Zambia\'s leading soil scientists and irrigation experts.',
    heroImg: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200',
    howItWorks: [
      { step: 'Submit Your Project', desc: 'Detail your land size, crop type, and current challenges.' },
      { step: 'Soil & Climate Analysis', desc: 'Your expert reviews local data and satellite imagery.' },
      { step: 'Strategic Agro-Plan', desc: 'Receive a tailored roadmap for irrigation, fertilizers, and pest control.' }
    ],
    searchTerms: ['Agriculture', 'Agro', 'Soil']
  },
  'Legal': {
    title: 'Elite Legal Consultants',
    subtitle: 'Expert Zambian legal guidance for businesses, startups, and private matters.',
    heroImg: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200',
    howItWorks: [
      { step: 'Confidential Briefing', desc: 'Provide details about your legal requirements under strict NDAs.' },
      { step: 'Document Review', desc: 'An Advocate reviews contracts, local compliance, or case law.' },
      { step: 'Legal Opinion', desc: 'Receive a formal written opinion or representation strategy.' }
    ],
    searchTerms: ['Legal', 'Advocate', 'Corporate Law']
  },
  'Events': {
    title: 'Master Event Planners',
    subtitle: 'Unforgettable experiences delivered by Zambia\'s most organized logistical experts.',
    heroImg: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    howItWorks: [
      { step: 'Concept Design', desc: 'Define your theme, guest count, and desired atmosphere.' },
      { step: 'Vendor Coordination', desc: 'Your planner manages catering, decor, and security.' },
      { step: 'On-Site Execution', desc: 'Breathe easy while experts handle every minute of the event.' }
    ],
    searchTerms: ['Events', 'Planner', 'Logistics']
  },
  'Photography': {
    title: 'Visual Storytellers',
    subtitle: 'Capturing commercial, portrait, and landscape beauty across the 10 provinces.',
    heroImg: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&q=80&w=1200',
    howItWorks: [
      { step: 'Style Selection', desc: 'Choose between editorial, cinematic, or documentary styles.' },
      { step: 'Professional Shoot', desc: 'High-end lighting and equipment utilized on location.' },
      { step: 'Mastered Gallery', desc: 'Receive high-resolution, color-graded digital files.' }
    ],
    searchTerms: ['Photography', 'Photographer', 'Portrait']
  },
  'Videography': {
    title: 'Cinematic Motion Experts',
    subtitle: 'From corporate ads to high-production documentaries, built for Zambian screens.',
    heroImg: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=1200',
    howItWorks: [
      { step: 'Storyboarding', desc: 'Script and visual planning to ensure your message is clear.' },
      { step: 'Production Day', desc: 'Professional filming with high-fidelity audio capture.' },
      { step: 'Post-Production', desc: 'Expert editing, sound design, and motion graphics.' }
    ],
    searchTerms: ['Videography', 'Cinematographer', 'Editor']
  },
  'Drone Operator': {
    title: 'Licensed Drone Pilots',
    subtitle: 'Precision aerial data and breathtaking 4K views for mining, construction, and film.',
    heroImg: 'https://images.unsplash.com/photo-1473968512647-3e44a224fe8f?auto=format&fit=crop&q=80&w=1200',
    howItWorks: [
      { step: 'Permit Verification', desc: 'Ensuring flight compliance with local aviation authorities.' },
      { step: 'Mission Flight', desc: 'Autonomous or manual flight paths for mapping or cinematography.' },
      { step: 'Data Processing', desc: 'Receive 3D models, orthomosaics, or raw 4K footage.' }
    ],
    searchTerms: ['Drone Operator', 'UAV', 'Aerial']
  }
};

const IndustryLanding: React.FC<IndustryLandingProps> = ({ industry, onNavigate }) => {
  const config = INDUSTRY_CONFIGS[industry] || INDUSTRY_CONFIGS['Agriculture'];

  // Filter top 5 freelancers for this industry
  const topFreelancers = MOCK_FREELANCERS.filter(f => 
    config.searchTerms.some(term => 
      f.skills.some(s => s.toLowerCase().includes(term.toLowerCase())) || 
      f.title.toLowerCase().includes(term.toLowerCase())
    )
  ).sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-brand-navy">
        <img src={config.heroImg} className="absolute inset-0 w-full h-full object-cover opacity-40" alt={industry} />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/60 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal text-brand-navy font-black text-[10px] uppercase tracking-widest mb-6">
              Exclusive {industry} Talent
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white leading-tight mb-6">
              {config.title}
            </h1>
            <p className="text-xl text-gray-300 mb-10 font-light leading-relaxed">
              {config.subtitle}
            </p>
            <button 
              onClick={() => onNavigate('freelancers')}
              className="bg-brand-teal text-brand-navy px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all shadow-xl"
            >
              Browse All Professionals
            </button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-neutral-light border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.3em] mb-4">The Process</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-navy">How to hire a {industry} Specialist</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {config.howItWorks.map((step, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-brand-navy text-brand-teal rounded-2xl flex items-center justify-center text-2xl font-black mb-8 group-hover:bg-brand-teal group-hover:text-brand-navy transition-colors">
                  0{idx + 1}
                </div>
                <h4 className="text-xl font-bold text-brand-navy mb-4">{step.step}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top 5 Talent Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.3em] mb-4">Elite Circle</h2>
              <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-navy">Top 5 {industry} Experts</h3>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">Manually vetted against strict Zambian quality benchmarks.</p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {topFreelancers.map((f, idx) => (
              <div key={f.id} className="bg-neutral-light rounded-[3rem] p-8 md:p-12 border border-gray-100 flex flex-col md:flex-row gap-10 items-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="relative">
                   <img src={f.avatar} alt={f.name} className="w-32 h-32 md:w-48 md:h-48 rounded-[3rem] object-cover border-4 border-white shadow-xl" />
                   <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-navy text-white rounded-full flex items-center justify-center font-black text-xl shadow-lg">#{idx + 1}</div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                    <h4 className="text-3xl font-display font-black text-brand-navy">{f.name}</h4>
                    <span className="bg-brand-teal/20 text-brand-teal px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Verified Expert</span>
                  </div>
                  <p className="text-brand-teal font-bold text-lg mb-4">{f.title}</p>
                  <p className="text-gray-500 text-sm max-w-xl mb-6 italic leading-relaxed">"{f.bio}"</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
                    {f.skills.map(s => <span key={s} className="px-4 py-1.5 bg-white border border-gray-100 rounded-xl text-[10px] font-bold text-gray-500">{s}</span>)}
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <button 
                      onClick={() => onNavigate('freelancers')}
                      className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-lg active:scale-95"
                    >
                      View Portfolio
                    </button>
                    <div className="flex items-center space-x-2">
                       <span className="text-brand-navy font-black text-xl">{f.rating}</span>
                       <span className="text-brand-teal text-xl">★★★★★</span>
                       <span className="text-[10px] font-bold text-gray-400">({f.reviewCount} Reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block bg-white p-8 rounded-[2rem] border border-gray-50 shadow-inner">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Previous Experience</p>
                   <p className="text-lg font-black text-brand-navy">{f.previousCompany}</p>
                   <p className="text-[10px] text-brand-teal font-bold mt-4 uppercase tracking-widest">Hourly Rate</p>
                   <p className="text-2xl font-black text-brand-navy">K{f.hourlyRate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Niche Specific CTA */}
      <section className="py-32 bg-brand-navy overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="grid grid-cols-6 grid-rows-6 h-full">
            {[...Array(36)].map((_, i) => <div key={i} className="border border-white/20"></div>)}
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 leading-tight">Ready to hire your next <span className="text-brand-teal italic">{industry} Specialist?</span></h2>
           <p className="text-gray-400 text-lg mb-12 font-light">Join thousands of Zambian enterprises finding quality through ZF.</p>
           <button 
            onClick={() => onNavigate('register')}
            className="bg-brand-teal text-brand-navy px-12 py-5 rounded-2xl font-bold text-xl hover:bg-white transition-all shadow-2xl"
           >
            Start Your Project Now
           </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryLanding;
