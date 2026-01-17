import React from 'react';

interface CommunityPageProps {
  onNavigate: (page: string) => void;
}

const CommunityPage: React.FC<CommunityPageProps> = ({ onNavigate }) => {
  const channelUrl = "https://whatsapp.com/channel/0029VaOujv53LdQPUM1FpI10";
  const groupUrl = "https://chat.whatsapp.com/IeuwpsoWiYv43PG6VaTwB1";

  return (
    <div className="min-h-screen bg-neutral-light pb-24">
      {/* Hero Section */}
      <section className="relative bg-brand-navy pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-brand-teal/20 via-transparent to-transparent opacity-60"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,_var(--tw-gradient-stops))] from-brand-teal/10 via-transparent to-transparent opacity-40"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center space-x-3 bg-brand-teal text-brand-navy px-6 py-2 rounded-full font-black text-[12px] uppercase tracking-[0.4em] mb-10 shadow-xl">
            <span>The Tribe is Calling</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-display font-black text-white leading-tight mb-8">
            Join the <span className="text-brand-teal italic">ZF Community.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light mb-12">
            The most powerful tool in your freelance arsenal isn't your laptop—it's your network. Connect with thousands of Zambian professionals today.
          </p>
        </div>
      </section>

      {/* Community Cards */}
      <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* WhatsApp Channel Card */}
          <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-gray-100 flex flex-col group hover:-translate-y-2 transition-all duration-500">
            <div className="w-20 h-20 bg-brand-teal/10 rounded-3xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">📢</div>
            <h3 className="text-3xl font-display font-black text-brand-navy mb-4">Follow the Channel</h3>
            <p className="text-gray-500 mb-10 leading-relaxed flex-1">
              Get the latest news, job alerts, and platform updates directly from the Zambia Freelancers team. Zero spam, high value.
            </p>
            <a 
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-navy text-white py-6 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl text-center active:scale-95"
            >
              Follow ZF Channel
            </a>
          </div>

          {/* WhatsApp Group Card */}
          <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-gray-100 flex flex-col group hover:-translate-y-2 transition-all duration-500">
            <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">💬</div>
            <h3 className="text-3xl font-display font-black text-brand-navy mb-4">Join the Group</h3>
            <p className="text-gray-500 mb-10 leading-relaxed flex-1">
              Interact with fellow Zambian creatives, ask questions, share portfolios, and find collaborators for your next big project.
            </p>
            <a 
              href={groupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] text-white py-6 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-navy transition-all shadow-xl text-center active:scale-95"
            >
              Enter WhatsApp Group
            </a>
          </div>
        </div>

        {/* Community Values / Nudge */}
        <div className="mt-20 bg-brand-navy rounded-[3.5rem] p-10 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-6 leading-tight">
                Built for <span className="text-brand-teal">Local Success.</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-brand-teal rounded-full flex items-center justify-center text-brand-navy font-bold text-[10px] mt-1 flex-shrink-0">✓</div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <span className="font-bold text-white">Market Insights:</span> Stay ahead of the curve with local pricing trends and demand shifts.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-brand-teal rounded-full flex items-center justify-center text-brand-navy font-bold text-[10px] mt-1 flex-shrink-0">✓</div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <span className="font-bold text-white">Peer Review:</span> Get honest feedback on your work from the best designers and devs in the country.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-brand-teal rounded-full flex items-center justify-center text-brand-navy font-bold text-[10px] mt-1 flex-shrink-0">✓</div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <span className="font-bold text-white">Safe Space:</span> A verified community where professional integrity is the standard.
                  </p>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="w-64 h-64 border-[30px] border-brand-teal/5 rounded-full animate-pulse-slow"></div>
              <div className="absolute inset-0 flex items-center justify-center text-8xl">🇿🇲</div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default CommunityPage;