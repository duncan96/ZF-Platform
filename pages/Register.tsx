
import React, { useState, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { UserRole, AccountType } from '../types';
import { LOCATIONS } from '../constants';

interface RegisterProps {
  onRegister: (userData: any) => void;
  onNavigate: (page: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onNavigate }) => {
  const [roleSelected, setRoleSelected] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    location: 'Lusaka',
    nrcNumber: '',
    title: '', // For Freelancer: Professional Title | For Client: Company Name
    bio: '',
    hourlyRate: '150',
    skills: '',
    role: UserRole.FREELANCER,
    accountType: 'Individual' as AccountType,
    companyRegNumber: '',
    teamMembers: [] as string[],
  });

  const [newTeamMember, setNewTeamMember] = useState('');
  const [isImprovingBio, setIsImprovingBio] = useState(false);
  const [selfie, setSelfie] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'MTN' | 'Airtel' | 'Zamtel' | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const steps = [
    { id: 1, title: 'Basics', icon: '👤' },
    { id: 2, title: 'Security', icon: '🛡️' },
    { id: 3, title: 'Identity', icon: '💼' },
    { id: 4, title: 'Commitment', icon: '🇿🇲' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addTeamMember = () => {
    if (newTeamMember.trim()) {
      setFormData({
        ...formData,
        teamMembers: [...formData.teamMembers, newTeamMember.trim()]
      });
      setNewTeamMember('');
    }
  };

  const removeTeamMember = (index: number) => {
    const updatedMembers = [...formData.teamMembers];
    updatedMembers.splice(index, 1);
    setFormData({ ...formData, teamMembers: updatedMembers });
  };

  const handleImproveBio = async () => {
    if (!formData.bio) return;
    setIsImprovingBio(true);
    const improved = await geminiService.improveBio(formData.bio);
    setFormData({ ...formData, bio: improved });
    setIsImprovingBio(false);
  };

  const selectRole = (role: UserRole) => {
    setFormData({ ...formData, role });
    setRoleSelected(true);
  };

  const handleGoogleSignup = () => {
    setIsGoogleLoading(true);
    setTimeout(() => {
      setFormData({
        ...formData,
        fullName: 'Duncan Munakabayo',
        email: 'duncan.m@example.com',
      });
      setIsGoogleLoading(false);
      setStep(2);
    }, 1500);
  };

  const startCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setSelfie(dataUrl);
        
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        setIsCameraOpen(false);
      }
    }
  };

  const handleSimulatePayment = () => {
    if (!paymentMethod) {
        alert("Please select a Mobile Money provider.");
        return;
    }
    if (transactionId.length < 5) {
        alert("Please enter the Transaction ID from your confirmation SMS.");
        return;
    }
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
    }, 2500);
  };

  const handleComplete = () => {
    if (!paymentSuccess) {
      alert(`Please complete the ${formData.role === UserRole.CLIENT ? 'K100' : 'K50'} fee to activate your account.`);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      onRegister({
        id: 'u-' + Math.random().toString(36).substr(2, 9),
        name: formData.fullName || 'New User',
        role: formData.role,
        avatar: selfie || `https://picsum.photos/seed/${formData.fullName}/200/200`,
        bio: formData.bio || (formData.role === UserRole.FREELANCER ? 'Professional freelancer based in ' : 'Client based in ') + formData.location,
        hasPaidCommitment: true,
        accountType: formData.accountType,
        companyRegNumber: formData.companyRegNumber,
        teamMembers: formData.teamMembers
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const currentFee = formData.role === UserRole.CLIENT ? 'K100' : 'K50';

  if (!roleSelected) {
    return (
      <div className="min-h-screen bg-neutral-light py-20 px-4 flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full text-center">
          <div className="inline-block mb-12">
            <div className="bg-brand-navy w-16 h-16 rounded-[1.5rem] flex items-center justify-center mx-auto shadow-2xl border border-brand-teal mb-4">
              <span className="text-brand-teal font-display text-3xl font-black italic">ZF</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-black text-brand-navy">Join the <span className="text-brand-teal italic">Movement</span></h1>
            <p className="text-gray-500 mt-4 text-xl">How would you like to use Zambia Freelancers?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <button 
              onClick={() => selectRole(UserRole.CLIENT)}
              className="bg-white p-10 rounded-[3.5rem] border-4 border-transparent hover:border-brand-teal transition-all shadow-xl group text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform"></div>
              <div className="text-5xl mb-6">🏢</div>
              <h3 className="text-2xl font-display font-black text-brand-navy mb-3">I'm a Client</h3>
              <p className="text-gray-500 text-sm leading-relaxed">I want to discover elite Zambian talent, browse portfolios, and hire professionals for my projects.</p>
              <div className="mt-8 flex items-center text-brand-teal font-bold text-sm uppercase tracking-widest">
                Start Hiring 
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </button>

            <button 
              onClick={() => selectRole(UserRole.FREELANCER)}
              className="bg-brand-navy p-10 rounded-[3.5rem] border-4 border-transparent hover:border-brand-teal transition-all shadow-xl group text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/10 -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform"></div>
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-2xl font-display font-black text-white mb-3">I'm a Freelancer</h3>
              <p className="text-gray-400 text-sm leading-relaxed">I want to showcase my work, build my brand, and connect with local and global enterprises.</p>
              <div className="mt-8 flex items-center text-brand-teal font-bold text-sm uppercase tracking-widest">
                Start Working
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </button>
          </div>

          <button onClick={() => onNavigate('login')} className="mt-12 text-gray-400 font-bold text-sm hover:text-brand-teal transition-colors">Already have an account? Log in instead</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-light py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <button onClick={() => setRoleSelected(false)} className="text-brand-teal font-bold flex items-center hover:underline">
            ← Change Account Type
          </button>
          <div className="px-4 py-1 bg-brand-navy text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-teal">
            Joining as {formData.role}
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
            <div 
              className="absolute top-1/2 left-0 h-0.5 bg-brand-teal transition-all duration-500 -z-10 -translate-y-1/2" 
              style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
            
            {steps.map((s) => (
              <div key={s.id} className="flex flex-col items-center">
                <div 
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-lg transition-all duration-300 ${
                    step >= s.id ? 'bg-brand-teal text-brand-navy scale-110' : 'bg-white text-gray-400'
                  }`}
                >
                  {step > s.id ? '✓' : s.icon}
                </div>
                <span className={`text-[8px] md:text-[10px] font-bold uppercase tracking-widest mt-3 ${step >= s.id ? 'text-brand-teal' : 'text-gray-400'}`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
          <div className="p-8 md:p-12">
            
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-3xl font-display font-extrabold text-gray-900 mb-2">Create {formData.role.toLowerCase()} Account</h2>
                <p className="text-gray-500 mb-8">Access the premier Zambian talent marketplace.</p>
                <div className="mb-8">
                  <button onClick={handleGoogleSignup} disabled={isGoogleLoading} className="w-full bg-white border border-gray-200 text-gray-700 py-4 rounded-2xl font-bold shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center space-x-3 disabled:opacity-50">
                    {isGoogleLoading ? <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span> : "Sign up with Google"}
                  </button>
                  <div className="relative flex items-center justify-center py-2">
                    <div className="flex-grow border-t border-gray-100"></div>
                    <span className="flex-shrink mx-4 text-gray-300 text-[10px] font-bold uppercase tracking-widest">or manually</span>
                    <div className="flex-grow border-t border-gray-100"></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Full Name" className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" />
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" />
                  <select name="location" value={formData.location} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none bg-neutral-light">
                    {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                  <input type="password" name="password" value={formData.password} onChange={handleInputChange} placeholder="Password" className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none md:col-span-2 focus:border-brand-teal transition-colors bg-neutral-light" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300 text-center">
                <h2 className="text-3xl font-display font-extrabold text-gray-900 mb-2">Security & Identity</h2>
                <p className="text-gray-500 mb-8">Verification maintains our elite marketplace status.</p>
                <input type="text" name="nrcNumber" value={formData.nrcNumber} onChange={handleInputChange} placeholder="NRC Number (123456/78/1)" className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none mb-8 focus:border-brand-teal transition-colors bg-neutral-light" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-2 border-dashed border-gray-200 rounded-3xl h-40 flex items-center justify-center bg-gray-50">Upload NRC Front</div>
                  <div className="relative">
                    {selfie ? <img src={selfie} className="w-full h-40 object-cover rounded-3xl border-2 border-brand-teal" alt="Selfie" /> : 
                    <div onClick={startCamera} className="border-2 border-dashed border-gray-200 rounded-3xl h-40 flex items-center justify-center bg-gray-50 cursor-pointer hover:bg-neutral-light transition-all">
                      {isCameraOpen ? <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover rounded-3xl" /> : "Open Camera for Selfie"}
                    </div>}
                    {isCameraOpen && <button onClick={capturePhoto} className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white text-brand-navy p-2 rounded-full shadow-lg border border-brand-teal">Capture</button>}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-3xl font-display font-extrabold text-gray-900 mb-2">
                  {formData.role === UserRole.FREELANCER ? 'Professional Profile' : 'Enterprise Profile'}
                </h2>
                
                {/* Account Type Toggle */}
                <div className="mb-8 p-1 bg-neutral-light rounded-2xl border border-gray-100 inline-flex">
                  <button 
                    onClick={() => setFormData({...formData, accountType: 'Individual'})}
                    className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${formData.accountType === 'Individual' ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-400'}`}
                  >
                    Individual
                  </button>
                  <button 
                    onClick={() => setFormData({...formData, accountType: 'Agency'})}
                    className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${formData.accountType === 'Agency' ? 'bg-brand-navy text-white shadow-lg' : 'text-gray-400'}`}
                  >
                    Agency/Firm
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <input 
                    type="text" 
                    name="title" 
                    value={formData.title} 
                    onChange={handleInputChange} 
                    placeholder={formData.accountType === 'Agency' ? "Company/Agency Name" : "Professional Title (e.g. Lead Designer)"} 
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" 
                  />
                  
                  {formData.accountType === 'Agency' && (
                    <input 
                      type="text" 
                      name="companyRegNumber" 
                      value={formData.companyRegNumber} 
                      onChange={handleInputChange} 
                      placeholder="PACRA Reg Number (e.g. 1202...)" 
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" 
                    />
                  )}
                </div>

                <div className="flex justify-between mb-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">About {formData.accountType === 'Agency' ? 'Your Agency' : 'You'}</label>
                  {formData.role === UserRole.FREELANCER && (
                    <button onClick={handleImproveBio} className="text-xs text-brand-teal font-bold uppercase tracking-widest hover:underline">✨ AI Improve</button>
                  )}
                </div>
                <textarea 
                  name="bio" 
                  value={formData.bio} 
                  onChange={handleInputChange} 
                  rows={4} 
                  className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none mb-6 focus:border-brand-teal transition-colors bg-neutral-light" 
                  placeholder={formData.role === UserRole.FREELANCER ? "Describe your professional experience..." : "What kind of talent are you looking to hire?"} 
                />
                
                {formData.accountType === 'Agency' && (
                  <div className="mb-8 animate-in slide-in-from-bottom-2 duration-300">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-2">Team Members</label>
                    <div className="flex gap-2 mb-4">
                      <input 
                        type="text" 
                        value={newTeamMember}
                        onChange={(e) => setNewTeamMember(e.target.value)}
                        placeholder="Team member name..."
                        className="flex-1 px-6 py-3 rounded-xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light text-sm"
                      />
                      <button 
                        onClick={addTeamMember}
                        className="bg-brand-navy text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-teal transition-all"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.teamMembers.map((member, idx) => (
                        <span key={idx} className="bg-brand-teal/10 text-brand-teal px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-brand-teal/20">
                          {member}
                          <button onClick={() => removeTeamMember(idx)} className="hover:text-red-500">×</button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {formData.role === UserRole.FREELANCER && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <span className="absolute left-6 top-4.5 font-bold text-gray-400">K</span>
                      <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleInputChange} placeholder="Hourly Rate (ZMW)" className="w-full pl-10 pr-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" />
                    </div>
                    <input type="text" name="skills" value={formData.skills} onChange={handleInputChange} placeholder="Skills (React, Figma, Python...)" className="w-full px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-brand-teal transition-colors bg-neutral-light" />
                  </div>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-3xl font-display font-extrabold text-gray-900 mb-2">Platform Activation</h2>
                <div className="bg-brand-teal/5 p-6 rounded-3xl border border-brand-teal/20 mb-8">
                    <p className="text-gray-700 font-medium leading-relaxed">
                      To activate your {formData.role.toLowerCase()} status, a one-time **{currentFee} commitment fee** is required. This maintains the elite, vetted standard of our community.
                    </p>
                </div>
                
                {paymentSuccess ? (
                  <div className="bg-brand-teal text-brand-navy p-10 rounded-[2.5rem] text-center shadow-xl animate-in zoom-in-95 duration-500">
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="text-2xl font-display font-black">Commitment Confirmed</h3>
                    <p className="opacity-90 mt-2 font-medium">Your identity is being locked in our secure vault.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-brand-navy p-8 rounded-[2.5rem] text-white relative overflow-hidden">
                       <div className="relative z-10">
                          <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-4">Official Payment Line</p>
                          <div className="flex items-center justify-between">
                             <div>
                                <p className="text-xs text-gray-400 mb-1">Send {currentFee} to:</p>
                                <p className="text-3xl font-display font-black">+260 979367054</p>
                             </div>
                             <div className="text-right">
                                <p className="text-xs text-gray-400 mb-1">Amount</p>
                                <p className="text-3xl font-display font-black text-brand-teal">{currentFee}</p>
                             </div>
                          </div>
                       </div>
                       <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {['MTN', 'Airtel', 'Zamtel'].map(method => (
                        <button 
                          key={method} 
                          onClick={() => setPaymentMethod(method as any)}
                          className={`p-4 rounded-2xl border-2 transition-all font-bold ${paymentMethod === method ? 'border-brand-teal bg-brand-teal/5 text-brand-teal' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Transaction ID from SMS</label>
                        <input 
                            type="text" 
                            placeholder="e.g. 129384756"
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-teal outline-none transition-all font-mono bg-neutral-light"
                        />
                    </div>

                    <button 
                      onClick={handleSimulatePayment}
                      disabled={isPaying || !paymentMethod || !transactionId}
                      className="w-full bg-brand-navy text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:bg-brand-teal transition-all disabled:opacity-50 flex items-center justify-center space-x-3"
                    >
                      {isPaying ? (
                        <>
                          <span className="animate-spin h-5 w-5 border-2 border-brand-teal border-t-transparent rounded-full"></span>
                          <span>Verifying Payment...</span>
                        </>
                      ) : <span>Confirm Payment of {currentFee}</span>}
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="mt-12 flex items-center justify-between border-t border-gray-50 pt-8">
              <button onClick={() => setStep(step - 1)} disabled={step === 1 || isSubmitting} className={`px-8 py-4 rounded-2xl font-bold ${step === 1 ? 'opacity-0' : 'text-gray-500 hover:bg-gray-50'}`}>Back</button>
              <button 
                onClick={() => step === steps.length ? handleComplete() : setStep(step + 1)} 
                disabled={isSubmitting || (step === 4 && !paymentSuccess)}
                className="bg-brand-navy text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-brand-teal transition-all active:scale-95 disabled:opacity-50 uppercase tracking-widest text-xs"
              >
                {isSubmitting ? 'Syncing Profile...' : step === steps.length ? 'Finalize Registration' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
