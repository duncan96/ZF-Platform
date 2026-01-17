
import React from 'react';
import { Logo } from '../components/Navbar';

interface CareersProps {
  onNavigate: (page: string) => void;
}

const CAREER_OPENINGS = [
  {
    id: 'c1',
    title: 'Community Lead (Zambia)',
    department: 'Growth & Ecosystem',
    location: 'Lusaka / Remote',
    type: 'Full-time',
    description: 'Lead our nationwide community initiatives, coordinate local meetups, and bridge the gap between our digital platform and physical creator hubs across all 10 provinces.',
    perks: ['Remote-first', 'Health Insurance', 'Creator Stipend']
  },
  {
    id: 'c2',
    title: 'Identity Verification Officer',
    department: 'Trust & Safety',
    location: 'Kitwe / Remote',
    type: 'Full-time',
    description: 'Ensure the integrity of our Elite marketplace by manually vetting NRC documents, conducting portfolio audits, and maintaining our world-class verification standards.',
    perks: ['Flexible Hours', 'Stock Options', 'Training Budget']
  },
  {
    id: 'c3',
    title: 'Lead UI/UX Designer',
    department: 'Product',
    location: 'Remote (Zambia)',
    type: 'Full-time',
    description: 'Shape the visual language of the Zambian creator economy. You will design the tools that thousands of local freelancers use daily to win global contracts.',
    perks: ['High-end Gear', 'Conference Travel', 'Performance Bonus']
  },
  {
    id: 'c4',
    title: 'Mobile App Developer (Flutter)',
    department: 'Engineering',
    location: 'Remote (Zambia)',
    type: 'Contract-to-Hire',
    description: 'Help us build the next version of our mobile application with a focus on low-bandwidth optimization and seamless Mobile Money integrations.',
    perks: ['Competitive Pay', 'Mentorship', 'Remote Work']
  }
];

const Careers: React.FC<CareersProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative bg-brand-navy pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-teal via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/20 text-brand-teal font-bold text-xs uppercase tracking-widest mb-6 border border-brand-teal/30">
            Work for the Future of Zambia
          </span>
          <h1 className="text-5xl md:text-8xl font-display font-extrabold text-white leading-tight mb-8">
            Join the <span className="text-brand-teal italic">Movement.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            We aren't just building a company; we are building an economic engine for our nation. Join a team of passionate Zambians redefining what's possible.
          </p>
        </div>
      </section>

      {/* Why ZF? Section */}
      <section className="py-24 bg-white -mt-16 relative z-20 rounded-t-[4rem] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 bg-neutral-light rounded-[3rem] border border-gray-100 group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-brand-teal transition-colors">🚀</div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Hyper Growth</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Be part of Zambia's fastest-growing tech platform. We provide an environment where your career trajectory is limited only by your ambition.
              </p>
            </div>
            <div className="p-10 bg-neutral-light rounded-[3rem] border border-gray-100 group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-brand-teal transition-colors">🏡</div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Remote First</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Work from Lusaka, Ndola, Livingstone, or your village. We believe great talent is everywhere in Zambia, and your location shouldn't limit your potential.
              </p>
            </div>
            <div className="p-10 bg-neutral-light rounded-[3rem] border border-gray-100 group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-brand-teal transition-colors">🇿🇲</div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Local Impact</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Every line of code and every customer support ticket helps put Kwacha into the pockets of local creators. Your work matters here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section className="py-24 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-display font-extrabold text-brand-navy mb-4">Current <span className="text-brand-teal">Openings</span></h2>
              <p className="text-gray-500">We are looking for creative problem-solvers who are obsessed with quality and Zambian success.</p>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-200">
              <span className="w-2 h-2 bg-emerald rounded-full"></span>
              <span className="text-[10px] font-bold text-brand-navy uppercase tracking-widest">4 Positions Open</span>
            </div>
          </div>

          <div className="space-y-6">
            {CAREER_OPENINGS.map((role) => (
              <div key={role.id} className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-teal/30 transition-all flex flex-col md:flex-row justify-between items-center group">
                <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                    <span className="px-3 py-1 bg-brand-teal/10 text-brand-teal text-[10px] font-bold uppercase tracking-widest rounded-full">{role.department}</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-full">{role.type}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-teal transition-colors">{role.title}</h3>
                  <p className="text-gray-500 text-sm max-w-2xl leading-relaxed mb-6">
                    {role.description}
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    {role.perks.map((perk, i) => (
                      <span key={i} className="text-[10px] font-bold text-gray-400 flex items-center">
                        <span className="w-1 h-1 bg-brand-teal rounded-full mr-2"></span>
                        {perk}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <button className="w-full md:w-auto bg-brand-navy text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-teal transition-all shadow-lg">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <div className="inline-block p-10 bg-white rounded-[3rem] shadow-sm border border-gray-100 max-w-2xl">
              <h4 className="text-2xl font-bold text-brand-navy mb-4">Don't see a role for you?</h4>
              <p className="text-gray-500 mb-8">We are always looking for world-class Zambian talent. Send us an open application and tell us how you can help us scale.</p>
              <button className="text-brand-teal font-black text-xs uppercase tracking-widest hover:underline">Send Open Application →</button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row items-center gap-20">
              <div className="flex-1">
                 <h2 className="text-4xl font-display font-extrabold text-brand-navy mb-8">The ZF <span className="text-brand-teal">Culture</span></h2>
                 <div className="space-y-10">
                   {[
                     { title: "Zikomo Spirit", text: "We are deeply grateful for our community and operate with radical transparency and respect." },
                     { title: "Standard of Excellence", text: "Good isn't enough. We are building for the global stage, so we demand world-class work from ourselves." },
                     { title: "Data Driven, Human Focused", text: "We love metrics, but we never forget that behind every data point is a Zambian trying to build a better life." }
                   ].map((v, i) => (
                     <div key={i} className="flex items-start space-x-6">
                       <div className="w-1 h-12 bg-brand-teal rounded-full"></div>
                       <div>
                         <h4 className="text-xl font-bold text-brand-navy mb-2">{v.title}</h4>
                         <p className="text-gray-500 text-sm leading-relaxed">{v.text}</p>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
              <div className="flex-1 relative">
                 <div className="relative rounded-[4rem] overflow-hidden shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-700 aspect-square">
                    <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800" alt="Team Work" className="w-full h-full object-cover" />
                 </div>
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-teal/10 rounded-full blur-3xl"></div>
              </div>
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-brand-navy rounded-[4rem] p-16 text-center relative overflow-hidden shadow-2xl group">
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8">Ready to Build <br/><span className="text-brand-teal">With Us?</span></h2>
                <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">Take the next step in your professional journey. Help us build the infrastructure of the Zambian digital economy.</p>
                <button 
                  onClick={() => onNavigate('register')}
                  className="bg-brand-teal text-brand-navy px-12 py-5 rounded-2xl font-bold text-xl hover:bg-white transition-all shadow-xl active:scale-95"
                >
                  Create an Account
                </button>
              </div>
              <div className="absolute top-0 left-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl -ml-20 -mt-20"></div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
