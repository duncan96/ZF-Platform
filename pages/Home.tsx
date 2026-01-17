
import React, { useState, useEffect } from 'react';
import { MOCK_FREELANCERS, MOCK_BLOG_POSTS, CATEGORIES, MOCK_LEADERBOARD } from '../constants';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Filter for 'Elite' talent (Rating > 4.7 and Verified)
  const eliteTalent = MOCK_FREELANCERS.filter(f => f.rating >= 4.7 && f.isVerified);
  const topLearner = MOCK_LEADERBOARD[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % eliteTalent.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [eliteTalent.length]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand-navy overflow-hidden pt-20 pb-24 md:pt-32 md:pb-40">
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full grid grid-cols-6 grid-rows-6 opacity-20">
             {[...Array(36)].map((_, i) => (
               <div key={i} className="border border-white/20"></div>
             ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-24">
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/20 text-brand-teal font-bold text-xs uppercase tracking-widest mb-6 border border-brand-teal/30 animate-in fade-in slide-in-from-left-4 duration-700">
                Leading Platform in Zambia
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white leading-tight mb-8">
                Empowering Zambia’s <br/>
                <span className="text-brand-teal">Creator Economy</span>
              </h1>
              <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed font-light mx-auto lg:mx-0">
                Connect with the top 3% of Zambian talent. From software engineers to content creators, find the quality your project deserves.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <button 
                  onClick={() => onNavigate('freelancers')}
                  className="bg-brand-teal text-brand-navy px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all shadow-lg active:scale-95"
                >
                  Find Talent
                </button>
                <button 
                  onClick={() => onNavigate('jobs')}
                  className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                >
                  Apply for Jobs
                </button>
              </div>
              
              {/* Academy Top Learner Badge */}
              <div 
                onClick={() => onNavigate('academy')}
                className="inline-flex items-center space-x-4 bg-brand-teal/10 border border-brand-teal/20 p-4 rounded-[2rem] cursor-pointer hover:bg-brand-teal/20 transition-all animate-in slide-in-from-bottom-4 duration-1000"
              >
                 <div className="relative">
                    <img src={topLearner.avatar} className="w-12 h-12 rounded-full border-2 border-brand-teal object-cover" alt="Top Learner" />
                    <span className="absolute -top-1 -right-1 bg-gold text-brand-navy w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black border border-brand-navy">🏆</span>
                 </div>
                 <div className="text-left">
                    <p className="text-brand-teal font-black text-[10px] uppercase tracking-widest">Weekly Top Learner</p>
                    <p className="text-white font-bold text-sm">{topLearner.name}</p>
                 </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="text-center mb-6">
                 <h2 className="text-xs font-black text-brand-teal uppercase tracking-[0.3em] mb-2">Top Rated Local Talent</h2>
                 <div className="flex justify-center space-x-1">
                    {eliteTalent.map((_, i) => (
                      <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${activeSlide === i ? 'w-8 bg-brand-teal' : 'w-2 bg-white/20'}`}></div>
                    ))}
                 </div>
              </div>

              <div className="relative h-[550px] w-full max-w-md mx-auto">
                 {eliteTalent.map((f, idx) => (
                   <div 
                    key={f.id} 
                    className={`absolute inset-0 transition-all duration-1000 transform ${idx === activeSlide ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-95 translate-x-12 pointer-events-none'}`}
                   >
                     <div className="bg-white rounded-[3rem] p-8 shadow-2xl h-full flex flex-col border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 -mr-16 -mt-16 rounded-full blur-3xl"></div>
                        
                        <div className="relative h-64 mb-8 rounded-[2rem] overflow-hidden shadow-inner border-4 border-neutral-light">
                           <img src={f.avatar} alt={f.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                           <div className="absolute top-4 right-4 bg-brand-navy text-white px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center">
                              <span className="w-2 h-2 bg-emerald rounded-full mr-2 animate-pulse"></span>
                              Verified Expert
                           </div>
                        </div>

                        <div className="flex-1 space-y-4">
                           <div>
                              <div className="flex justify-between items-start mb-1">
                                <h3 className="text-2xl font-display font-black text-brand-navy">{f.name}</h3>
                                <div className="flex text-gold">
                                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                                </div>
                              </div>
                              <p className="text-brand-teal font-bold text-sm">{f.title}</p>
                           </div>

                           <div className="grid grid-cols-1 gap-3">
                              <div className="bg-neutral-light p-4 rounded-2xl flex items-center justify-between border border-gray-50">
                                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">NRC Verification</span>
                                 <span className="text-xs font-bold text-brand-navy">{f.nrcStatus}</span>
                              </div>
                              <div className="bg-neutral-light p-4 rounded-2xl flex items-center justify-between border border-gray-50">
                                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Worked At</span>
                                 <span className="text-xs font-bold text-brand-teal">{f.previousCompany}</span>
                              </div>
                           </div>

                           <button 
                            onClick={() => onNavigate('freelancers')}
                            className="w-full py-4 rounded-2xl bg-brand-navy text-white font-bold text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl active:scale-95"
                           >
                             View Full Portfolio
                           </button>
                        </div>
                     </div>
                   </div>
                 ))}
              </div>

              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-teal/20 rounded-full blur-[80px] -z-10"></div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-gold/10 rounded-full blur-[80px] -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Categories Section */}
      <section className="bg-white py-24 mx-4 sm:mx-0 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-xl rounded-3xl p-8 md:p-12 border border-gray-100">
             <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
               <div>
                 <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.3em] mb-2 text-center md:text-left">Marketplace Hub</h2>
                 <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-navy text-center md:text-left">Explore Niche Expertise</h3>
                 <p className="text-gray-500 text-center md:text-left mt-2">Specialized services tailored for the Zambian economy.</p>
               </div>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
               {[
                 { name: 'Agriculture', icon: '🚜', path: 'Agriculture' },
                 { name: 'Legal', icon: '⚖️', path: 'Legal' },
                 { name: 'Events', icon: '🎊', path: 'Events' },
                 { name: 'Photography', icon: '📸', path: 'Photography' },
                 { name: 'Videography', icon: '🎬', path: 'Videography' },
                 { name: 'Drone Operator', icon: '🚁', path: 'Drone Operator' },
                 { name: 'Software Dev', icon: '💻', path: 'freelancers' },
                 { name: 'Graphic Design', icon: '🎨', path: 'freelancers' }
               ].map((cat, idx) => (
                 <div 
                  key={idx} 
                  onClick={() => onNavigate(cat.path === 'freelancers' ? 'freelancers' : `industry/${cat.path}`)}
                  className="group p-8 bg-neutral-light rounded-[2.5rem] text-center hover:bg-brand-navy transition-all cursor-pointer border border-gray-50 hover:shadow-2xl"
                 >
                   <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform group-hover:bg-brand-teal/20">
                     <span className="text-3xl">{cat.icon}</span>
                   </div>
                   <span className="block text-sm font-black text-gray-700 group-hover:text-white uppercase tracking-widest transition-colors">{cat.name}</span>
                   <p className="text-[10px] text-gray-400 mt-2 group-hover:text-brand-teal font-bold uppercase">View Top 5 →</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* Unique Value Proposition Section */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black text-brand-teal uppercase tracking-[0.3em] mb-4">The Zambia Freelancers Edge</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-brand-navy">Why we are <span className="text-brand-teal">Different</span></h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 rounded-[3rem] bg-neutral-light border border-gray-100 hover:shadow-2xl transition-all group">
              <div className="w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-lg group-hover:bg-brand-teal transition-colors">🆔</div>
              <h4 className="text-2xl font-bold text-brand-navy mb-4">NRC-Identity Vault</h4>
              <p className="text-gray-500 leading-relaxed mb-6">Every professional on our platform is manually verified using their National Registration Card. We eliminate anonymous fraud, ensuring you only deal with real, vetted Zambian citizens.</p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm font-bold text-brand-navy"><span className="text-brand-teal mr-2">✓</span> Bio-Face Matching</li>
                <li className="flex items-center text-sm font-bold text-brand-navy"><span className="text-brand-teal mr-2">✓</span> Portfolio Quality Audit</li>
                <li className="flex items-center text-sm font-bold text-brand-navy"><span className="text-brand-teal mr-2">✓</span> Zero-Spam Guarantee</li>
              </ul>
            </div>

            <div className="p-10 rounded-[3rem] bg-brand-navy text-white shadow-2xl transform md:-translate-y-8 group">
              <div className="w-16 h-16 bg-brand-teal rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-lg">🔐</div>
              <h4 className="text-2xl font-bold text-white mb-4">Secure Zambian Escrow</h4>
              <p className="text-gray-400 leading-relaxed mb-6">Our proprietary "Milestone Vault" holds project funds in ZMW, releasing them only when the client is 100% satisfied. No more chasing payments across borders.</p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm font-bold text-white"><span className="text-brand-teal mr-2">✓</span> Instant MoMo Payouts</li>
                <li className="flex items-center text-sm font-bold text-white"><span className="text-brand-teal mr-2">✓</span> Zero International Bank Fees</li>
                <li className="flex items-center text-sm font-bold text-white"><span className="text-brand-teal mr-2">✓</span> Payment Protection Policy</li>
              </ul>
            </div>

            <div className="p-10 rounded-[3rem] bg-neutral-light border border-gray-100 hover:shadow-2xl transition-all group">
              <div className="w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-lg group-hover:bg-brand-teal transition-colors">🤝</div>
              <h4 className="text-2xl font-bold text-brand-navy mb-4">Community Ecosystem</h4>
              <p className="text-gray-500 leading-relaxed mb-6">We don't just host profiles; we build careers. Through local meetups, peer mentorship, and AI-powered skill coaching, we elevate the entire Zambian workforce.</p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm font-bold text-brand-navy"><span className="text-brand-teal mr-2">✓</span> Monthly Creator Meetups</li>
                <li className="flex items-center text-sm font-bold text-brand-navy"><span className="text-brand-teal mr-2">✓</span> Peer Portfolio Reviews</li>
                <li className="flex items-center text-sm font-bold text-brand-navy"><span className="text-brand-teal mr-2">✓</span> Industry Mentorship</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Elite Talent Highlight Section */}
      <section className="py-24 bg-brand-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-teal/5 -skew-x-12 translate-x-24"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-black text-brand-teal uppercase tracking-[0.4em] mb-4">The Elite Circle</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold mb-6 leading-tight">Zambia's Most <span className="text-brand-teal italic">Distinguished</span> Talent.</h3>
              <p className="text-gray-400 text-lg font-light leading-relaxed">
                Meet the top-rated professionals who consistently set the benchmark for quality and reliability across the nation.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('freelancers')}
              className="bg-brand-teal text-brand-navy px-8 py-4 rounded-xl font-bold hover:bg-white transition-all shadow-xl active:scale-95 flex items-center"
            >
              Browse All Elite Pro's
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_FREELANCERS.filter(f => f.rating >= 4.8).slice(0, 3).map((f) => (
              <div key={f.id} className="bg-white/5 border border-white/10 p-8 rounded-[3.5rem] backdrop-blur-sm hover:bg-white/10 transition-all group">
                <div className="relative mb-8 flex justify-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-brand-teal shadow-2xl relative z-10">
                    <img src={f.avatar} alt={f.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="absolute -bottom-2 right-1/2 translate-x-16 bg-brand-teal text-brand-navy text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg z-20">
                    Elite
                  </div>
                </div>

                <div className="text-center">
                  <h4 className="text-2xl font-display font-bold mb-2">{f.name}</h4>
                  <p className="text-brand-teal font-bold text-sm mb-4">{f.title}</p>
                  
                  <div className="flex items-center justify-center space-x-1 mb-6">
                    <span className="text-gold text-lg">★★★★★</span>
                    <span className="text-xs font-bold text-gray-400 ml-2">({f.reviewCount} Reviews)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-left">
                      <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Success Rate</p>
                      <p className="text-lg font-black">99%</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-left">
                      <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Location</p>
                      <p className="text-lg font-black truncate">{f.location}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => onNavigate('freelancers')}
                    className="w-full py-4 rounded-2xl border border-brand-teal text-brand-teal font-bold text-sm uppercase tracking-widest hover:bg-brand-teal hover:text-brand-navy transition-all"
                  >
                    View Portfolio
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blog / Knowledge Hub Section */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-[10px] font-black text-brand-teal uppercase tracking-[0.3em] mb-2">Knowledge Hub</h2>
              <h3 className="text-3xl md:text-5xl font-display font-extrabold text-brand-navy">Insights for <span className="text-brand-teal">Creators.</span></h3>
            </div>
            <button 
              onClick={() => onNavigate('blog')}
              className="bg-neutral-light text-brand-navy px-8 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-brand-teal hover:text-white transition-all border border-gray-100"
            >
              Read All Articles
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_BLOG_POSTS.slice(0, 3).map((post) => (
              <div 
                key={post.id} 
                onClick={() => onNavigate('blog')}
                className="group cursor-pointer bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <span className="text-brand-teal font-black text-[10px] uppercase tracking-widest mb-3">{post.category}</span>
                  <h4 className="text-xl font-display font-black text-brand-navy mb-4 leading-tight group-hover:text-brand-teal transition-colors">{post.title}</h4>
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{post.date}</p>
                    <p className="text-[10px] font-black text-brand-navy uppercase tracking-widest group-hover:translate-x-1 transition-transform">Read Story →</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Academy Promo Card */}
          <div className="mt-16 bg-brand-navy rounded-[3rem] p-10 md:p-16 relative overflow-hidden group shadow-2xl">
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="max-w-xl text-center md:text-left">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/20 text-brand-teal font-bold text-[10px] uppercase tracking-widest mb-6">Free Education</span>
                  <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-6 leading-tight">Master your craft at the <span className="text-brand-teal italic">Freelancer Academy.</span></h2>
                  <p className="text-gray-400 text-lg mb-8">Get the blueprint for scaling from a local talent to a global professional. Vetting guides, tax basics, and more.</p>
                  <button 
                    onClick={() => onNavigate('academy')}
                    className="bg-brand-teal text-brand-navy px-12 py-5 rounded-2xl font-bold text-xl hover:bg-white transition-all shadow-2xl active:scale-95"
                  >
                    Enter the Academy
                  </button>
               </div>
               <div className="hidden lg:block relative">
                  <div className="w-64 h-64 border-[20px] border-brand-teal/10 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-7xl group-hover:rotate-12 transition-transform">🎓</div>
               </div>
             </div>
             <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-teal/5 -skew-x-12 translate-x-24"></div>
          </div>
        </div>
      </section>

      {/* Why ZF Icons Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-neutral-light p-8 rounded-[2rem] border border-gray-100 group hover:border-brand-teal transition-all">
                  <p className="text-4xl mb-4 group-hover:scale-110 transition-transform">🛡️</p>
                  <h4 className="font-bold text-brand-navy mb-2">Vetted Talent</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">Only verified pros with proven portfolios can join ZF.</p>
                </div>
                <div className="bg-neutral-light p-8 rounded-[2rem] border border-gray-100 mt-8 group hover:border-brand-teal transition-all">
                  <p className="text-4xl mb-4 group-hover:scale-110 transition-transform">💰</p>
                  <h4 className="font-bold text-brand-navy mb-2">Secure Payouts</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">Integrated MTN & Airtel money for instant local withdrawals.</p>
                </div>
                <div className="bg-neutral-light p-8 rounded-[2rem] border border-gray-100 group hover:border-brand-teal transition-all">
                  <p className="text-4xl mb-4 group-hover:scale-110 transition-transform">🤝</p>
                  <h4 className="font-bold text-brand-navy mb-2">Escrow Protection</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">We hold the funds until the project is successfully completed.</p>
                </div>
                <div className="bg-neutral-light p-8 rounded-[2rem] border border-gray-100 mt-8 group hover:border-brand-teal transition-all">
                  <p className="text-4xl mb-4 group-hover:scale-110 transition-transform">🌍</p>
                  <h4 className="font-bold text-brand-navy mb-2">Global Reach</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">Connect with international clients without leaving Zambia.</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-display font-extrabold text-brand-navy mb-6">Why Hundreds of Zambian Businesses <span className="text-brand-teal">Trust Us</span></h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                We've built an ecosystem that prioritizes security and local context. From identity verification using the NRC to direct mobile money payouts, ZF is the most reliable way to find and work with talent in Zambia.
              </p>
              <button onClick={() => onNavigate('about')} className="bg-brand-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-teal transition-all shadow-md">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Money Payouts Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-navy rounded-[3rem] p-12 overflow-hidden relative border border-brand-teal/20">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="max-w-xl text-center md:text-left">
                 <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">Local Payments, <span className="text-brand-teal">Global Freedom</span></h2>
                 <p className="text-gray-400 text-lg mb-8">Get paid instantly via Airtel Money, MTN Money, or Zamtel. We handle the escrow so you can focus on creating.</p>
                 <div className="flex items-center justify-center md:justify-start space-x-6 grayscale opacity-70">
                    <div className="h-12 w-24 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">AIRTEL</div>
                    <div className="h-12 w-24 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-black text-xs">MTN</div>
                    <div className="h-12 w-24 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">ZAMTEL</div>
                 </div>
               </div>
               <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                 <div className="space-y-4">
                   <div className="flex items-center space-x-4 bg-white/10 p-4 rounded-2xl">
                     <div className="h-10 w-10 bg-brand-teal rounded-full flex items-center justify-center text-brand-navy font-bold">✓</div>
                     <div>
                       <p className="text-white font-bold text-sm">Escrow Protection</p>
                       <p className="text-gray-400 text-xs">Secure funds before work starts</p>
                     </div>
                   </div>
                   <div className="flex items-center space-x-4 bg-white/10 p-4 rounded-2xl">
                     <div className="h-10 w-10 bg-brand-teal/20 text-brand-teal rounded-full flex items-center justify-center text-lg font-bold">K</div>
                     <div>
                       <p className="text-white font-bold text-sm">Instant Withdrawals</p>
                       <p className="text-gray-400 text-xs">Direct to your mobile wallet</p>
                     </div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
