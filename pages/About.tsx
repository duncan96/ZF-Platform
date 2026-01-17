
import React from 'react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-emerald overflow-hidden pt-20 pb-24 md:pt-32 md:pb-40">
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full grid grid-cols-6 grid-rows-6 opacity-20">
             {[...Array(36)].map((_, i) => (
               <div key={i} className="border border-white/20"></div>
             ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-gold font-bold text-xs uppercase tracking-widest mb-6">
              Our Mission
            </span>
            <h1 className="text-4xl md:text-7xl font-display font-extrabold text-white leading-tight mb-8">
              Empowering Zambia's <br/>
              <span className="text-gold">Digital Future.</span>
            </h1>
            <p className="text-xl text-emerald-100 mb-10 leading-relaxed font-light">
              We started Zambia Freelancers with a simple observation: Zambia has world-class talent, but the barriers to global work were too high. We're here to tear those barriers down.
            </p>
          </div>
        </div>
        
        {/* Floating background element */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold/20 rounded-full blur-[100px]"></div>
      </section>

      {/* The ZF Difference Grid */}
      <section className="py-24 bg-white -mt-12 relative z-20 rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 mb-4">The <span className="text-emerald">ZF Difference</span></h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We've built a platform specifically tailored to the Zambian market, focusing on trust, speed, and local integration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 bg-neutral-light rounded-[3rem] border border-gray-100 hover:border-emerald/30 transition-all group">
              <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">
                🪪
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Strict Verification</h3>
              <p className="text-gray-500 leading-relaxed">
                Every freelancer undergoes a multi-stage vetting process. From NRC identity verification to manual portfolio reviews by our industry experts, we ensure only the top 3% represent Zambia.
              </p>
            </div>

            <div className="p-10 bg-neutral-light rounded-[3rem] border border-gray-100 hover:border-gold/30 transition-all group">
              <div className="w-16 h-16 bg-gold/10 text-gold-dark rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">
                🔐
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Escrow Protection</h3>
              <p className="text-gray-500 leading-relaxed">
                No more chasing payments. Our secure escrow system holds funds until milestones are met. Clients know their money is safe, and freelancers know they will get paid for their hard work.
              </p>
            </div>

            <div className="p-10 bg-neutral-light rounded-[3rem] border border-gray-100 hover:border-emerald/30 transition-all group">
              <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">
                💸
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Local Payouts</h3>
              <p className="text-gray-500 leading-relaxed">
                We've integrated directly with MTN Money, Airtel Money, and Zamtel. Withdraw your earnings in Kwacha instantly, bypassing the high fees and delays of international banks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-emerald-dark overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-8">More Than a <br/><span className="text-gold">Marketplace.</span></h2>
              <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
                We are building a community of excellence. Through local meetups in Lusaka and Kitwe, mentorship programs, and skills workshops, we're investing in the people behind the profiles.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-white font-bold">
                  <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center text-emerald text-[10px]">✓</div>
                  <span>Monthly Creative Meetups</span>
                </div>
                <div className="flex items-center space-x-4 text-white font-bold">
                  <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center text-emerald text-[10px]">✓</div>
                  <span>Peer-to-Peer Mentorship</span>
                </div>
                <div className="flex items-center space-x-4 text-white font-bold">
                  <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center text-emerald text-[10px]">✓</div>
                  <span>Global Market Strategy Webinars</span>
                </div>
              </div>
            </div>
            <div className="flex-1 relative">
               <div className="relative rounded-[3rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" alt="Zambian Community" className="w-full h-full object-cover" />
               </div>
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Commitment */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-display font-extrabold text-gray-900 mb-8">Zambia First, Always.</h2>
            <p className="text-gray-500 text-xl leading-relaxed mb-12">
              Our headquarters is in Lusaka, and our hearts are across all ten provinces. We believe that by providing the right infrastructure, Zambian freelancers can compete and win on the global stage.
            </p>
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="flex items-center space-x-3 text-emerald font-bold px-8 py-4 bg-emerald/5 rounded-2xl border border-emerald/10">
                <span>📍 Proudly Zambian Owned</span>
              </div>
              <div className="flex items-center space-x-3 text-emerald font-bold px-8 py-4 bg-emerald/5 rounded-2xl border border-emerald/10">
                <span>🐘 Supporting Local Growth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Vision Section */}
      <section className="py-24 bg-neutral-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1">
               <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800" alt="Global Vision" className="rounded-[4rem] shadow-xl" />
             </div>
             <div className="order-1 md:order-2">
               <h2 className="text-3xl font-display font-extrabold text-gray-900 mb-6">Our Global Vision</h2>
               <p className="text-gray-600 mb-6 leading-relaxed">
                 By 2030, we aim to have facilitated K1 Billion in payouts to Zambian creators. We're building the infrastructure that will allow any talented Zambian to work for a company in London, Singapore, or San Francisco without ever having to leave home.
               </p>
               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                 <p className="text-emerald font-bold italic">"We are not just a platform; we are the gateway to the global digital economy for the Zambian people."</p>
                 <p className="text-gray-400 text-xs mt-4 font-bold uppercase tracking-widest">— Duncan Munakabayo, Founder</p>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-gray-900 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-8">Join the Revolution</h2>
                <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">Whether you're a business looking for elite talent or a freelancer ready for the global stage, your journey starts here.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button 
                    onClick={() => onNavigate('register')}
                    className="bg-emerald text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-emerald-light transition-all shadow-xl active:scale-95"
                  >
                    Register as Freelancer
                  </button>
                  <button 
                    onClick={() => onNavigate('register')}
                    className="bg-white text-gray-900 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-gold transition-all shadow-xl active:scale-95"
                  >
                    Post a Project
                  </button>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-64 h-64 bg-emerald/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
