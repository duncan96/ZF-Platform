import React, { useState, useRef } from 'react';

interface PodcastGuestApplicationProps {
  onNavigate: (page: string) => void;
  user?: any;
}

const PodcastGuestApplication: React.FC<PodcastGuestApplicationProps> = ({ onNavigate, user }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    linkedinProfile: '',
    website: '',
    pronunciation: '',
    expertise: 'Tech',
    uniqueStory: '',
    previousPodcasts: '',
    paidSponsorship: false,
    shareEpisode: false,
    headshot: null as string | null
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, headshot: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      window.scrollTo(0, 0);
    }, 2000);
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-neutral-light flex flex-col items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-[4rem] p-12 md:p-20 text-center shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-brand-teal text-brand-navy rounded-[2rem] flex items-center justify-center mx-auto mb-10 text-5xl shadow-xl animate-bounce">✓</div>
          <h2 className="text-4xl font-display font-black text-brand-navy mb-6">Application Dispatched</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-12 max-w-md mx-auto">
            Success! Our production team will review your story. If it’s a fit for the Zambia Freelancers mission, we’ll reach out via WhatsApp to schedule your session.
          </p>
          <button 
            onClick={() => onNavigate('podcast')}
            className="bg-brand-navy text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl active:scale-95"
          >
            Back to Podcast Hub
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-light py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 flex items-center justify-between">
          <button 
            onClick={() => onNavigate('podcast')} 
            className="text-brand-teal font-black text-xs uppercase tracking-widest flex items-center hover:translate-x-[-4px] transition-transform"
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            Cancel Application
          </button>
          <div className="px-6 py-2 bg-brand-navy text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full border border-brand-teal/30">
            Guest Portal v1.0
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-16">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
            <div 
              className="absolute top-1/2 left-0 h-0.5 bg-brand-teal transition-all duration-500 -z-10 -translate-y-1/2" 
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
            
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex flex-col items-center">
                <div 
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-xl transition-all duration-300 ${
                    step >= s ? 'bg-brand-teal text-brand-navy scale-110' : 'bg-white text-gray-300'
                  }`}
                >
                  {step > s ? '✓' : s}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest mt-4 ${step >= s ? 'text-brand-teal' : 'text-gray-300'}`}>
                  {s === 1 ? 'Persona' : s === 2 ? 'Expertise' : s === 3 ? 'Proof' : 'Collaboration'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-[4rem] shadow-2xl border border-gray-100 overflow-hidden">
          <div className="p-10 md:p-16">
            
            {/* Step 1: The Persona */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="mb-12">
                   <h2 className="text-3xl md:text-4xl font-display font-black text-brand-navy mb-4">The Persona</h2>
                   <p className="text-gray-400">Tell us who you are and how to introduce you correctly.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Full Legal Name</label>
                    <input 
                      required
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      type="text" 
                      placeholder="e.g. Mwamba Kapesa" 
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Pronunciation Guide</label>
                    <input 
                      name="pronunciation"
                      value={formData.pronunciation}
                      onChange={handleInputChange}
                      type="text" 
                      placeholder="e.g. M-wah-m-bah Ka-peh-sah" 
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all" 
                    />
                    <p className="text-[9px] text-gray-400 px-2 italic">How should our host pronounce your name for the audio intro?</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">LinkedIn Profile URL</label>
                    <input 
                      required
                      name="linkedinProfile"
                      value={formData.linkedinProfile}
                      onChange={handleInputChange}
                      type="url" 
                      placeholder="https://linkedin.com/in/..." 
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Portfolio or Website</label>
                    <input 
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      type="url" 
                      placeholder="https://yourportfolio.zm" 
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all" 
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: The Expertise */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="mb-12">
                   <h2 className="text-3xl md:text-4xl font-display font-black text-brand-navy mb-4">The Expertise</h2>
                   <p className="text-gray-400">Define your niche and the unique value you bring to our listeners.</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Area of Expertise</label>
                    <select 
                      name="expertise"
                      value={formData.expertise}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all font-bold"
                    >
                      <option value="Tech">Software & Technology</option>
                      <option value="Agri-biz">Agricultural Business</option>
                      <option value="Marketing">Digital Marketing & Growth</option>
                      <option value="Legal">Legal & Compliance</option>
                      <option value="Creative">Design & Arts</option>
                      <option value="Finance">Fintech & Banking</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Your Unique Hook</label>
                    <textarea 
                      required
                      name="uniqueStory"
                      value={formData.uniqueStory}
                      onChange={handleInputChange}
                      rows={6} 
                      placeholder="What is the ONE unique story or lesson you can share that our audience hasn't heard before?" 
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all resize-none leading-relaxed" 
                    />
                    <p className="text-[9px] text-brand-teal px-2 font-black uppercase tracking-widest">Pro Tip: We love stories about failure leading to major pivots.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Social Proof */}
            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="mb-12">
                   <h2 className="text-3xl md:text-4xl font-display font-black text-brand-navy mb-4">Social Proof</h2>
                   <p className="text-gray-400">Show us your media presence and professional image.</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Previous Media Appearances</label>
                    <input 
                      name="previousPodcasts"
                      value={formData.previousPodcasts}
                      onChange={handleInputChange}
                      type="text" 
                      placeholder="Have you been on a podcast before? (If yes, provide a link)" 
                      className="w-full px-6 py-4 rounded-2xl bg-neutral-light border border-gray-100 focus:border-brand-teal outline-none transition-all" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">High-Res Headshot</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative aspect-video rounded-[2.5rem] border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden group ${formData.headshot ? 'border-brand-teal bg-brand-teal/5' : 'border-gray-200 bg-neutral-light hover:border-brand-teal'}`}
                    >
                      {formData.headshot ? (
                        <div className="relative w-full h-full">
                           <img src={formData.headshot} className="w-full h-full object-cover" alt="Headshot Preview" />
                           <div className="absolute inset-0 bg-brand-navy/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="bg-white text-brand-navy px-6 py-2 rounded-xl text-[10px] font-black uppercase">Change Photo</span>
                           </div>
                        </div>
                      ) : (
                        <>
                          <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">📸</div>
                          <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Click to upload photo</p>
                          <p className="text-[9px] text-gray-300 mt-2">Required for episode cover art (Min 1200px wide)</p>
                        </>
                      )}
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileUpload} 
                        className="hidden" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Collaboration */}
            {step === 4 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="mb-12">
                   <h2 className="text-3xl md:text-4xl font-display font-black text-brand-navy mb-4">Collaboration</h2>
                   <p className="text-gray-400">Let's maximize the reach of your story.</p>
                </div>

                <div className="space-y-6">
                  <label className="flex items-center space-x-4 p-8 bg-neutral-light rounded-[2.5rem] border border-gray-100 cursor-pointer hover:border-brand-teal transition-all group">
                    <div className="relative flex items-center">
                      <input 
                        type="checkbox" 
                        name="paidSponsorship"
                        checked={formData.paidSponsorship}
                        onChange={handleInputChange}
                        className="w-8 h-8 rounded-xl text-brand-teal border-gray-300 focus:ring-brand-teal cursor-pointer" 
                      />
                    </div>
                    <div>
                      <p className="font-bold text-brand-navy text-lg">Strategic Partnership</p>
                      <p className="text-xs text-gray-500">Are you interested in a Paid Sponsorship or Brand Placement during your feature?</p>
                    </div>
                  </label>

                  <label className="flex items-center space-x-4 p-8 bg-neutral-light rounded-[2.5rem] border border-gray-100 cursor-pointer hover:border-brand-teal transition-all group">
                    <div className="relative flex items-center">
                      <input 
                        type="checkbox" 
                        name="shareEpisode"
                        checked={formData.shareEpisode}
                        onChange={handleInputChange}
                        className="w-8 h-8 rounded-xl text-brand-teal border-gray-300 focus:ring-brand-teal cursor-pointer" 
                      />
                    </div>
                    <div>
                      <p className="font-bold text-brand-navy text-lg">Audience Sharing</p>
                      <p className="text-xs text-gray-500">Would you be willing to share the episode with your own followers once live?</p>
                    </div>
                  </label>

                  <div className="bg-brand-navy p-10 rounded-[3rem] text-white mt-12 relative overflow-hidden group">
                     <div className="relative z-10">
                        <div className="flex items-center space-x-3 mb-6">
                           <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-brand-navy text-xl">💡</div>
                           <h4 className="font-black text-brand-teal uppercase tracking-widest text-xs">What Happens Next?</h4>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed max-w-lg">
                           Once you submit, our editorial board reviews your "Unique Hook". If selected, we'll send a WhatsApp invite for a pre-interview technical check.
                        </p>
                     </div>
                     <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-teal/5 rounded-full blur-3xl"></div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-16 flex items-center justify-between pt-10 border-t border-gray-50">
              <button 
                type="button"
                onClick={prevStep} 
                disabled={step === 1 || isSubmitting} 
                className={`px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${step === 1 ? 'opacity-0' : 'text-gray-400 hover:text-brand-navy'}`}
              >
                ← Previous
              </button>
              
              {step < 4 ? (
                <button 
                  type="button"
                  onClick={nextStep} 
                  className="bg-brand-navy text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-teal transition-all active:scale-95"
                >
                  Continue →
                </button>
              ) : (
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand-teal text-brand-navy px-16 py-6 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-white transition-all active:scale-95 flex items-center justify-center space-x-4 min-w-[240px]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-brand-navy border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <span>Submit Story Application</span>
                  )}
                </button>
              )}
            </div>
          </div>
        </form>

        <div className="mt-12 text-center">
           <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
              Secured Application Channel • Zambia Freelancers © 2024
           </p>
        </div>
      </div>
    </div>
  );
};

export default PodcastGuestApplication;