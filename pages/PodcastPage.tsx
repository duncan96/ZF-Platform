import React, { useState, useEffect } from 'react';

interface YoutubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
}

interface PodcastPageProps {
  onNavigate: (page: string) => void;
  scrollToApply?: boolean;
}

const PodcastPage: React.FC<PodcastPageProps> = ({ onNavigate, scrollToApply }) => {
  const youtubeChannelUrl = "https://www.youtube.com/@ZambiaFreelancers";
  // Placeholder Channel ID - in production this would be the actual ID for @ZambiaFreelancers
  const channelId = "UC_x5XG1OV2P6uZZ5FSM9Ttw"; 

  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [inquiryType, setInquiryType] = useState<'Guest' | 'Sponsor' | null>(null);
  
  // YouTube State
  const [youtubeVideos, setYoutubeVideos] = useState<YoutubeVideo[]>([]);
  const [isLoadingVideos, setIsLoadingVideos] = useState(true);
  const [activePlayerVideoId, setActivePlayerVideoId] = useState<string | null>(null);

  // Payment Gateway State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [txId, setTxId] = useState('');
  const [provider, setProvider] = useState<'MTN' | 'Airtel' | 'Zamtel' | null>(null);

  useEffect(() => {
    const fetchYoutubeVideos = async () => {
      setIsLoadingVideos(true);
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${process.env.API_KEY}&channelId=${channelId}&part=snippet,id&order=date&maxResults=3&type=video`
        );
        const data = await response.json();
        
        if (data.items && data.items.length > 0) {
          const formatted = data.items.map((item: any) => ({
            id: item.id.videoId,
            title: item.snippet.title,
            thumbnail: item.snippet.thumbnails.high.url,
            publishedAt: new Date(item.snippet.publishedAt).toLocaleDateString('en-ZM', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            })
          }));
          setYoutubeVideos(formatted);
        } else {
          // Fallback if API key has no YouTube permissions or channel not found
          setYoutubeVideos([
            { id: 'dQw4w9WgXcQ', title: 'Scaling Your Agency from Lusaka', thumbnail: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800', publishedAt: 'Jan 20, 2025' },
            { id: 'dQw4w9WgXcQ', title: 'Digital Nomad Life in Livingstone', thumbnail: 'https://images.unsplash.com/photo-1471623432079-b009d30b6729?auto=format&fit=crop&q=80&w=800', publishedAt: 'Jan 12, 2025' },
            { id: 'dQw4w9WgXcQ', title: 'Tax & Compliance for ZRA/PACRA', thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800', publishedAt: 'Jan 05, 2025' }
          ]);
        }
      } catch (error) {
        console.error("YouTube Fetch Error:", error);
      } finally {
        setIsLoadingVideos(false);
      }
    };

    fetchYoutubeVideos();
  }, [channelId]);

  useEffect(() => {
    if (scrollToApply) {
      setTimeout(() => {
        const element = document.getElementById('apply-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }
  }, [scrollToApply]);

  const scrollToSponsorship = () => {
    const element = document.getElementById('sponsorship-tiers');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquiry = (type: 'Guest' | 'Sponsor') => {
    if (type === 'Guest') {
      onNavigate('podcast-apply');
    } else {
      setInquiryType(type);
      setShowInquiryModal(true);
    }
  };

  const handleDownloadMediaKit = () => {
    alert("Downloading Zambia Freelancers Podcast 2026 Media Kit (PDF)...");
  };

  const handleProcessPayment = () => {
    if (!txId) {
      alert("Please enter the Transaction ID from your SMS.");
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setShowPaymentModal(false);
      setTxId('');
      alert("Payment Logged! Our production lead will WhatsApp you within 15 minutes to confirm your Shoutout details.");
    }, 2500);
  };

  const featuredEpisodes = [
    {
      id: 'feat-1',
      title: 'Maluba Magai: Digital Marketing Success',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '2.4k',
      takeaway: 'How to build a high-converting digital marketing strategy with a local Zambian budget.'
    },
    {
      id: 'feat-2',
      title: 'Lisa Sitali: Sales & Economics',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '1.8k',
      takeaway: 'Mastering the psychology of sales and understanding local economic shifts in 2025.'
    },
    {
      id: 'feat-3',
      title: 'Mwaka Suza: Getting Noticed',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '1.5k',
      takeaway: 'Practical tactics for building visibility and standing out in a crowded freelance marketplace.'
    }
  ];

  const sponsorTiers = [
    {
      name: 'The Shoutout',
      price: 'K500',
      desc: 'A dedicated 30-second live read at the start and end of one episode.',
      features: ['Host-read script', 'Link in show notes', 'Permanent archive'],
      isPopular: false,
      cta: 'Buy Now'
    },
    {
      name: 'The Feature',
      price: 'K1,500',
      desc: 'A 15-minute interview segment discussing your brand or project mission.',
      features: ['Deep-dive segment', 'Lead generation link', 'Dedicated social clip'],
      isPopular: true,
      cta: 'Book Segment'
    },
    {
      name: 'The Takeover',
      price: 'K3,500',
      desc: 'Full episode title sponsorship + logo on thumbnail + newsletter blast.',
      features: ['Main Title Branding', '4x Live Shoutouts', 'Email blast to 5k+'],
      isPopular: false,
      cta: 'Contact Sales'
    }
  ];

  return (
    <div className="bg-neutral-light min-h-screen pb-24 relative overflow-x-hidden">
      {/* High-Energy Hero Section */}
      <section className="relative bg-brand-navy pt-24 pb-32 md:pt-40 md:pb-56 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-brand-teal/20 via-transparent to-transparent opacity-60"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,_var(--tw-gradient-stops))] from-brand-teal/10 via-transparent to-transparent opacity-40"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
            <div className="grid grid-cols-12 grid-rows-12 h-full">
              {[...Array(144)].map((_, i) => <div key={i} className="border border-white/20"></div>)}
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-3 bg-brand-teal text-brand-navy px-6 py-2 rounded-full font-black text-[12px] uppercase tracking-[0.4em] mb-10 shadow-[0_0_40px_rgba(136,201,185,0.4)] animate-bounce">
            <span className="w-2 h-2 bg-brand-navy rounded-full animate-ping"></span>
            <span>Now Streaming</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-display font-black text-white leading-tight mb-8 tracking-tighter">
            The Voice of the <br/>
            <span className="text-brand-teal italic drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">Zambian Hustle.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light mb-16 px-4">
            Untold stories of the pioneers, the hackers, and the creative disruptors defining the new era of Zambian excellence.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a 
              href={youtubeChannelUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center space-x-4 bg-red-600 text-white px-12 py-6 rounded-[2rem] font-black text-xl hover:bg-red-700 transition-all shadow-[0_25px_60px_rgba(220,38,38,0.4)] active:scale-95 group"
            >
              <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
              <span>Subscribe on YouTube</span>
            </a>
            <button 
              onClick={() => handleInquiry('Guest')}
              className="w-full md:w-auto px-12 py-6 rounded-[2rem] border-2 border-white/20 text-white font-black text-xl hover:bg-white hover:text-brand-navy transition-all"
            >
              Apply to Guest
            </button>
          </div>
        </div>
      </section>

      {/* About the Podcast Section */}
      <section className="bg-white py-24 relative z-20 overflow-hidden border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center space-x-3 bg-brand-navy text-brand-teal px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                 <span>Digital Town Square</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-brand-navy leading-tight">
                The platform for Zambia's <span className="text-brand-teal italic">most ambitious talent.</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed font-light">
                The Zambia Freelancers Podcast is the digital town square for the country’s most ambitious talent. We don't just talk; we bridge the gap between skill and success. By partnering with us, you aren't just buying an ad—you are positioning your brand at the heart of the Zambian Gig Economy, reaching thousands of entrepreneurs, consultants, and creators who are ready to invest in growth.
              </p>
              <button 
                onClick={scrollToSponsorship}
                className="bg-brand-navy text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-2xl active:scale-95 flex items-center gap-3"
              >
                 <span>Become a Partner</span>
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7-7-7" /></svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { label: 'Direct Reach', val: '5,000+', sub: 'Zambian Professionals', icon: '🎯' },
                { label: 'High Engagement', val: 'Top 10%', sub: 'Local Business Podcasts', icon: '🎧' },
                { label: 'Growth', val: '100% Focused', sub: 'on the ZMW 20B+ gig economy', icon: '📈' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-neutral-light p-8 rounded-[2.5rem] border border-gray-100 flex items-center gap-8 group hover:border-brand-teal/30 transition-all">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-brand-teal uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                    <p className="text-3xl font-display font-black text-brand-navy">{stat.val}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase mt-1">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Episodes - Top Viewed Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 relative z-20 mb-24">
        <div className="bg-white p-12 md:p-20 rounded-[5rem] shadow-2xl border border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
             <div>
                <h2 className="text-[12px] font-black text-gold uppercase tracking-[0.5em] mb-4 flex items-center">
                  <span className="w-12 h-px bg-gold mr-4"></span>
                  Must-Watch Episodes
                </h2>
                <h3 className="text-4xl md:text-6xl font-display font-black text-brand-navy">Top Viewed <span className="text-brand-teal italic">Picks.</span></h3>
             </div>
             <div className="flex items-center space-x-4 bg-gold/5 px-6 py-3 rounded-2xl border border-gold/10">
                <span className="text-2xl">🔥</span>
                <p className="text-gold-dark font-black text-sm uppercase tracking-widest">Audience Favorites</p>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
             {featuredEpisodes.map((ep) => (
               <div key={ep.id} className="flex flex-col group transition-all duration-500">
                  <div className="aspect-video bg-black rounded-[2.5rem] overflow-hidden relative shadow-xl mb-8 group-hover:shadow-gold/20 transition-all group-hover:-translate-y-2">
                     <iframe 
                        className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" 
                        src={ep.embedUrl} 
                        title={ep.title} 
                        frameBorder="0" 
                        allowFullScreen
                     ></iframe>
                     <div className="absolute top-4 left-4">
                        <span className="bg-gold text-brand-navy text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                          <span className="w-2 h-2 bg-brand-navy rounded-full"></span>
                          {ep.views} Views
                        </span>
                     </div>
                  </div>
                  <div className="px-4">
                     <h4 className="text-2xl font-display font-black text-brand-navy mb-4 leading-tight group-hover:text-brand-teal transition-colors">
                        {ep.title}
                     </h4>
                     <div className="bg-neutral-light p-6 rounded-3xl border border-gray-100 group-hover:border-brand-teal/30 transition-colors">
                        <p className="text-[10px] font-black text-brand-teal uppercase tracking-widest mb-2 flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                          Key Takeaway
                        </p>
                        <p className="text-sm text-gray-600 leading-relaxed font-medium">
                          {ep.takeaway}
                        </p>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Latest from YouTube Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div>
              <h2 className="text-[12px] font-black text-brand-teal uppercase tracking-[0.5em] mb-4 flex items-center">
                 <span className="w-12 h-px bg-brand-teal mr-4"></span>
                 Fresh from the Studio
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-black text-brand-navy">Latest from <span className="text-red-600">YouTube.</span></h3>
           </div>
           <a 
             href={youtubeChannelUrl} 
             target="_blank" 
             rel="noopener noreferrer" 
             className="bg-neutral-light text-brand-navy px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-all shadow-sm flex items-center gap-2"
           >
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
             View Channel
           </a>
        </div>

        {isLoadingVideos ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse space-y-6">
                <div className="aspect-video bg-gray-200 rounded-[2.5rem]"></div>
                <div className="h-6 bg-gray-100 rounded-full w-3/4 mx-auto"></div>
                <div className="h-12 bg-gray-100 rounded-2xl w-1/2 mx-auto"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {youtubeVideos.map((video) => (
              <div key={video.id} className="flex flex-col group">
                <div className="aspect-video rounded-[2.5rem] overflow-hidden relative shadow-xl mb-8 group-hover:shadow-brand-teal/20 transition-all group-hover:-translate-y-2 border border-gray-100">
                  <img src={video.thumbnail} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={video.title} />
                  <div className="absolute inset-0 bg-brand-navy/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => setActivePlayerVideoId(video.id)}
                      className="bg-white text-brand-navy w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-all duration-300"
                    >
                      <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-brand-navy/90 backdrop-blur-md text-white text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full">New Content</span>
                  </div>
                </div>
                <div className="px-4 text-center flex flex-col items-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">{video.publishedAt}</p>
                  <h4 className="text-xl font-display font-black text-brand-navy mb-8 leading-tight group-hover:text-brand-teal transition-colors line-clamp-2 h-14">
                    {video.title}
                  </h4>
                  <button 
                    onClick={() => setActivePlayerVideoId(video.id)}
                    className="bg-brand-navy text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-teal transition-all shadow-lg active:scale-95 flex items-center gap-2"
                  >
                    <span>Listen on the Go</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Collaborate & Sponsor Section */}
      <section id="sponsorship-tiers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-b border-gray-100">
        <div className="text-center mb-20">
           <h2 className="text-[12px] font-black text-brand-teal uppercase tracking-[0.5em] mb-4">Partner with Us</h2>
           <h3 className="text-4xl md:text-6xl font-display font-black text-brand-navy mb-6">Collaborate & <span className="text-brand-teal italic">Sponsor.</span></h3>
           <p className="text-gray-500 text-xl max-w-3xl mx-auto leading-relaxed font-light">
              Reach the most ambitious minds in Zambia. With 1000+ monthly listeners and a dedicated YouTube audience, we offer brand integration that converts.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
           {sponsorTiers.map((tier) => (
             <div key={tier.name} className={`relative bg-white rounded-[3.5rem] p-10 md:p-12 border transition-all duration-500 hover:shadow-2xl flex flex-col h-full ${tier.isPopular ? 'border-brand-teal shadow-xl scale-105 z-10' : 'border-gray-100'}`}>
                {tier.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-teal text-brand-navy px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                    Highly Recommended
                  </div>
                )}
                <div className="mb-8">
                   <h4 className="text-2xl font-display font-black text-brand-navy mb-2">{tier.name}</h4>
                   <p className="text-5xl font-display font-black text-brand-teal mb-6">{tier.price}</p>
                   <p className="text-gray-500 text-sm leading-relaxed">{tier.desc}</p>
                </div>
                
                <ul className="space-y-4 mb-12 flex-1">
                   {tier.features.map(f => (
                     <li key={f} className="flex items-center text-xs font-bold text-gray-700">
                        <span className="w-5 h-5 bg-brand-teal/20 text-brand-teal rounded-full flex items-center justify-center mr-3 text-[10px]">✓</span>
                        {f}
                     </li>
                   ))}
                </ul>

                <button 
                  onClick={() => {
                    if (tier.name === 'The Shoutout') {
                      setShowPaymentModal(true);
                    } else if (tier.name === 'The Takeover') {
                      handleInquiry('Sponsor');
                    } else {
                      window.open("https://wa.me/260979367054?text=" + encodeURIComponent(`Hi, I'm interested in ${tier.name} for the podcast.`), "_blank");
                    }
                  }}
                  className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl active:scale-95 ${tier.name === 'The Shoutout' ? 'bg-brand-navy text-white hover:bg-brand-teal' : 'bg-brand-teal text-brand-navy hover:bg-brand-navy hover:text-white'}`}
                >
                   {tier.cta}
                </button>
             </div>
           ))}
        </div>

        <div className="text-center">
           <button 
             onClick={handleDownloadMediaKit}
             className="inline-flex items-center bg-white border-2 border-brand-teal text-brand-navy px-12 py-6 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-lg active:scale-95 gap-4"
           >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Download 2026 Media Kit (PDF)
           </button>
           
           <div className="mt-16 max-w-2xl mx-auto p-10 bg-brand-navy rounded-[3rem] text-white relative overflow-hidden group">
              <div className="relative z-10">
                 <p className="text-xl md:text-2xl font-light italic leading-relaxed text-gray-300">
                   "Partnering with the Zambia Freelancers Podcast grew our event attendance by <span className="text-brand-teal font-black">40%</span>."
                 </p>
                 <p className="mt-6 text-[10px] font-black uppercase tracking-widest text-brand-teal">
                   — Mulenga Banda, Operations Lead @ BongoHive
                 </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
           </div>
        </div>
      </section>

      {/* Latest Episodes List Section (Retained for completeness, though YouTube fetches new ones) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mb-24 hidden md:block">
         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
               <h2 className="text-[12px] font-black text-brand-teal uppercase tracking-[0.5em] mb-4 flex items-center">
                  <span className="w-12 h-px bg-brand-teal mr-4"></span>
                  Archived Content
               </h2>
               <h3 className="text-4xl md:text-5xl font-display font-black text-brand-navy">Previous <span className="text-brand-teal italic">Insights.</span></h3>
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {[
              { id: 'ep-1', title: 'Scaling Tech in Lusaka: Agency Secrets', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', date: 'Jan 15, 2025', duration: '52 mins', tags: ['Technology'] },
              { id: 'ep-2', title: 'Building a Brand from the Copperbelt', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', date: 'Jan 08, 2025', duration: '41 mins', tags: ['Branding'] },
              { id: 'ep-3', title: 'The Future of Remote Work in Zambia', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', date: 'Jan 01, 2025', duration: '35 mins', tags: ['Future'] }
            ].map((ep) => (
               <div key={ep.id} className="flex flex-col group transition-all duration-500">
                  <div className="aspect-video bg-black rounded-[2.5rem] overflow-hidden relative shadow-xl mb-8 group-hover:shadow-brand-teal/20 transition-all group-hover:-translate-y-2">
                     <iframe 
                        className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" 
                        src={ep.embedUrl} 
                        title={ep.title} 
                        frameBorder="0" 
                        allowFullScreen
                     ></iframe>
                  </div>
                  <div className="px-4">
                     <h4 className="text-2xl font-display font-black text-brand-navy mb-6 leading-tight group-hover:text-brand-teal transition-colors">
                        {ep.title}
                     </h4>
                     <div className="flex items-center justify-between pt-6 border-t border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        <span>{ep.date}</span>
                        <span>{ep.duration}</span>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* Collaborator Section */}
      <section id="apply-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
         <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
               <h2 className="text-4xl md:text-6xl font-display font-black text-brand-navy mb-8">Feature on the <br/><span className="text-brand-teal italic">Podcast.</span></h2>
               <p className="text-gray-500 text-xl leading-relaxed font-light mb-12">
                  We are building the definitive record of the Zambian digital revolution. If you have a story that challenges the status quo or a brand that empowers creators, we want to hear from you.
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => handleInquiry('Guest')}
                    className="bg-brand-navy text-white px-8 py-6 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95"
                  >
                    <span className="text-xl">🎤</span>
                    Guest Application
                  </button>
                  <button 
                    onClick={() => handleInquiry('Sponsor')}
                    className="bg-white border-2 border-gray-100 text-brand-navy px-8 py-6 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-brand-teal transition-all shadow-sm flex items-center justify-center gap-3 active:scale-95"
                  >
                    <span className="text-xl">🤝</span>
                    Sponsorship Inquiry
                  </button>
               </div>
            </div>
            
            <div className="flex-1 w-full">
               <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl group border-[16px] border-white">
                  <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:scale-110 group-hover:grayscale-0" alt="Podcast Studio" />
                  <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-all"></div>
                  <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl flex items-center gap-6">
                     <div className="w-16 h-16 bg-brand-teal rounded-2xl flex items-center justify-center text-3xl">🎙️</div>
                     <div>
                        <p className="text-brand-navy font-black text-lg">Broadcast Hub</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Lusaka, Main Studio</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Partner Call-out */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 pt-24">
         <div className="bg-brand-navy rounded-[4rem] p-10 md:p-24 relative overflow-hidden shadow-[0_40px_100px_rgba(11,21,33,0.3)] group border border-brand-teal/20">
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
               <div className="max-w-3xl text-center lg:text-left">
                  <div className="inline-flex items-center space-x-3 bg-brand-teal text-brand-navy px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-10 shadow-2xl">
                    <span>⚡ GROWTH ENGINE</span>
                  </div>
                  <h3 className="text-4xl md:text-7xl font-display font-black text-white mb-8 leading-tight">
                    Want to reach <br/>
                    <span className="text-brand-teal italic">5,000+ local creators?</span>
                  </h3>
                  <p className="text-gray-400 text-xl md:text-2xl leading-relaxed mb-12 font-light">
                    Partner with our podcast for exclusive brand placement, high-intent live features, and direct engagement with Zambia's most productive digital talent.
                  </p>
                  <a 
                     href={youtubeChannelUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center bg-brand-teal text-brand-navy px-14 py-6 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-2xl active:scale-95 gap-4"
                  >
                     <span>Explore Sponsorship Packages</span>
                     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </a>
               </div>
               <div className="hidden lg:block relative">
                  <div className="w-80 h-80 border-[40px] border-brand-teal/5 rounded-full animate-pulse-slow"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-[10rem] group-hover:scale-110 transition-transform drop-shadow-2xl">🇿🇲</div>
               </div>
            </div>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-teal/5 rounded-full -mr-64 -mt-64 blur-[120px]"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-teal/5 rounded-full -ml-64 -mb-64 blur-[120px]"></div>
         </div>
      </section>

      {/* Popup Player Modal */}
      {activePlayerVideoId && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-2xl animate-in fade-in duration-300">
           <div className="max-w-4xl w-full aspect-video bg-black rounded-[3rem] shadow-2xl relative overflow-hidden border border-white/10">
              <button 
                onClick={() => setActivePlayerVideoId(null)}
                className="absolute top-6 right-6 z-10 bg-white/10 hover:bg-red-600 text-white p-4 rounded-full transition-all duration-300 backdrop-blur-md"
              >
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <iframe 
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activePlayerVideoId}?autoplay=1&rel=0`}
                title="YouTube Video Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-brand-teal text-brand-navy px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl animate-pulse">
                Listening Mode Active
              </div>
           </div>
        </div>
      )}

      {/* Payment Gateway Modal (for The Shoutout) */}
      {showPaymentModal && (
         <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="max-w-md w-full bg-white rounded-[4rem] p-12 shadow-2xl relative overflow-hidden">
               <button onClick={() => setShowPaymentModal(false)} className="absolute top-8 right-8 text-gray-400 hover:text-red-500 transition-colors">✕</button>
               
               <div className="text-center mb-10">
                  <div className="w-20 h-20 bg-brand-teal/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-4xl">🎙️</div>
                  <h3 className="text-2xl font-display font-black text-brand-navy uppercase tracking-tight">The Shoutout</h3>
                  <p className="text-gray-500 text-sm mt-2">Brand integration for 1 Episode</p>
               </div>

               <div className="bg-brand-navy p-8 rounded-[2.5rem] text-white text-center mb-10 relative overflow-hidden">
                  <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-4">Total Amount Due</p>
                  <p className="text-6xl font-display font-black">K500</p>
                  <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-[0.3em] font-black">Pay to: +260 979367054</p>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full -mr-12 -mt-12 blur-2xl"></div>
               </div>

               <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                     {['MTN', 'Airtel', 'Zamtel'].map(m => (
                       <button key={m} onClick={() => setProvider(m as any)} className={`p-4 rounded-2xl border-2 transition-all font-black text-[10px] uppercase tracking-widest ${provider === m ? 'border-brand-teal bg-brand-teal/5 text-brand-teal' : 'border-gray-100 text-gray-400'}`}>{m}</button>
                     ))}
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Transaction ID from SMS</label>
                     <input value={txId} onChange={(e) => setTxId(e.target.value)} type="text" placeholder="e.g. 102938475" className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all font-mono text-sm" />
                  </div>
                  <button 
                    onClick={handleProcessPayment} 
                    disabled={isVerifying || !provider || !txId}
                    className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
                  >
                     {isVerifying ? (
                        <>
                           <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span>
                           <span>Authenticating...</span>
                        </>
                     ) : 'Confirm Payment & Log Shoutout'}
                  </button>
                  <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest">A production coordinator will follow up for your script</p>
               </div>
            </div>
         </div>
      )}

      {/* Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-brand-navy/95 backdrop-blur-xl animate-in fade-in duration-300">
           <div className="max-w-md w-full bg-white rounded-[4rem] p-12 shadow-2xl relative overflow-hidden">
              <button 
                onClick={() => setShowInquiryModal(false)}
                className="absolute top-8 right-8 text-gray-400 hover:text-red-500 transition-colors"
              >
                 <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              
              <div className="text-center mb-10">
                 <div className="w-20 h-20 bg-brand-teal/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-4xl">🎙️</div>
                 <h3 className="text-3xl font-display font-black text-brand-navy">Podcast {inquiryType}</h3>
                 <p className="text-gray-500 mt-2">Connecting with the Zambian Hustle</p>
              </div>

              <div className="space-y-6">
                 <p className="text-center text-sm text-gray-600 leading-relaxed">
                   Please message our production lead on WhatsApp to initiate your {inquiryType?.toLowerCase()} inquiry. We review applications every Tuesday.
                 </p>
                 <a 
                   href="https://wa.me/260979367054"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all flex items-center justify-center gap-3"
                 >
                    <span>Start Chat via WhatsApp</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                 </a>
                 <button 
                  onClick={() => setShowInquiryModal(false)}
                  className="w-full py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-navy transition-colors"
                 >
                    Close
                 </button>
              </div>
              
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-brand-teal/10 rounded-full blur-2xl"></div>
           </div>
        </div>
      )}
      
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s infinite ease-in-out;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default PodcastPage;