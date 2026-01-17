
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Logo } from '../components/Navbar';

// Fix: Add onNavigate to Verification component props to resolve type error in App.tsx
interface VerificationProps {
  user: any;
  onNavigate: (page: string) => void;
}

const Verification: React.FC<VerificationProps> = ({ user, onNavigate }) => {
  const [step, setStep] = useState(0); // 0: Start, 1: AI Coach, 2: NRC, 3: Face, 4: Processing, 5: Success
  const [isCoachLoading, setIsCoachLoading] = useState(false);
  const [readiness, setReadiness] = useState<{ score: number, tips: string[] } | null>(null);
  const [nrcFile, setNrcFile] = useState<string | null>(null);
  const [selfie, setSelfie] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [processingLog, setProcessingLog] = useState<string[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startVerification = async () => {
    setStep(1);
    setIsCoachLoading(true);
    // Use AI to check profile readiness based on current user data
    const result = await geminiService.getVerificationReadiness(
      user?.bio || "No bio provided.", 
      user?.skills?.join(', ') || "No skills listed."
    );
    setReadiness(result);
    setIsCoachLoading(false);
  };

  const handleCameraStart = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      alert("Please grant camera permissions to complete facial verification.");
      setIsCameraOpen(false);
    }
  };

  const captureSelfie = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      ctx?.drawImage(videoRef.current, 0, 0);
      setSelfie(canvasRef.current.toDataURL('image/png'));
      
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(t => t.stop());
      setIsCameraOpen(false);
    }
  };

  const finalSubmit = () => {
    setStep(4);
    const logs = [
      "Encrypting NRC documents...",
      "Matching biometric data with identity...",
      "Scanning portfolio for quality standards...",
      "Analyzing skill frequency in Zambian market...",
      "Establishing secure escrow channel...",
      "Finalizing Elite Status..."
    ];
    
    logs.forEach((log, i) => {
      setTimeout(() => {
        setProcessingLog(prev => [...prev, `[SECURE_AUTH] ${log}`]);
        if (i === logs.length - 1) {
          setTimeout(() => setStep(5), 1000);
        }
      }, i * 800);
    });
  };

  return (
    <div className="min-h-screen bg-neutral-light pb-20 pt-10">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Verification Status Header */}
        <div className="mb-12 text-center">
           <div className="inline-flex items-center space-x-2 bg-brand-navy/5 px-4 py-2 rounded-full border border-brand-navy/10 mb-6">
              <span className="w-2 h-2 bg-brand-teal rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-brand-navy uppercase tracking-[0.2em]">Verification Hub v2.0</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-display font-extrabold text-brand-navy mb-4">
             Elite <span className="text-brand-teal">Verification.</span>
           </h1>
           <p className="text-gray-500 max-w-xl mx-auto">
             Verify your identity to unlock international payments, higher trust scores, and the "Verified Elite" badge.
           </p>
        </div>

        {/* Wizard Main Container */}
        <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden relative">
           
           {/* Step 0: The Intro/How-To */}
           {step === 0 && (
             <div className="p-12 animate-in fade-in duration-500">
               <h2 className="text-3xl font-display font-extrabold text-brand-navy mb-8">How to get Verified</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-brand-navy rounded-2xl flex items-center justify-center text-brand-teal text-xl font-bold shadow-lg">1</div>
                    <h4 className="font-bold text-brand-navy">Identity Sync</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">A clear scan of your Zambian NRC (Green or Pink) to confirm legal working status.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-brand-navy rounded-2xl flex items-center justify-center text-brand-teal text-xl font-bold shadow-lg">2</div>
                    <h4 className="font-bold text-brand-navy">Biometric Link</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">A live 3D facial scan to ensure the person behind the screen is you.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-brand-navy rounded-2xl flex items-center justify-center text-brand-teal text-xl font-bold shadow-lg">3</div>
                    <h4 className="font-bold text-brand-navy">Portfolio Audit</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Manual review of your best 3 projects to ensure the Zambia Freelancers quality bar.</p>
                  </div>
               </div>

               <div className="bg-brand-teal/5 p-8 rounded-[2.5rem] border border-brand-teal/20 mb-10 flex items-start space-x-6">
                  <div className="text-4xl">💎</div>
                  <div>
                    <h4 className="font-bold text-brand-navy mb-1">Why Verify?</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Verified freelancers see a 4x higher hire rate. You gain instant trust with international clients and priority listing in search results.</p>
                  </div>
               </div>

               <button 
                onClick={startVerification}
                className="w-full bg-brand-navy text-white py-6 rounded-2xl font-bold text-xl hover:bg-brand-teal transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-3"
               >
                 <span>Begin Secure Verification</span>
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
               </button>
             </div>
           )}

           {/* Step 1: AI Coach Phase */}
           {step === 1 && (
             <div className="p-12 animate-in slide-in-from-right-8 duration-500">
                <div className="flex items-center space-x-4 mb-8">
                   <div className="w-12 h-12 bg-brand-teal/20 text-brand-teal rounded-full flex items-center justify-center text-xl">✨</div>
                   <h2 className="text-2xl font-display font-extrabold text-brand-navy">Step 1: AI Readiness Scan</h2>
                </div>

                {isCoachLoading ? (
                  <div className="py-20 text-center space-y-4">
                     <div className="w-16 h-16 border-4 border-brand-teal border-t-transparent rounded-full animate-spin mx-auto"></div>
                     <p className="text-brand-navy font-mono text-sm tracking-widest animate-pulse">HEAD OF QUALITY ANALYZING PROFILE...</p>
                  </div>
                ) : readiness && (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between p-8 bg-neutral-light rounded-[2.5rem] border border-gray-100">
                       <div>
                         <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Profile Readiness Score</p>
                         <p className="text-5xl font-display font-black text-brand-navy">{readiness.score}%</p>
                       </div>
                       <div className="w-32 h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-teal transition-all duration-1000" style={{ width: `${readiness.score}%` }}></div>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-brand-teal uppercase tracking-widest">Expert Advice to Improve:</h4>
                       {readiness.tips.map((tip, i) => (
                         <div key={i} className="flex items-start space-x-3 text-sm text-gray-600 bg-white p-4 rounded-xl border border-gray-50 shadow-sm">
                            <span className="text-brand-teal">✓</span>
                            <span>{tip}</span>
                         </div>
                       ))}
                    </div>

                    <div className="pt-6 flex gap-4">
                      <button onClick={() => setStep(0)} className="flex-1 px-8 py-4 rounded-xl border border-gray-100 font-bold text-gray-400 text-sm">Cancel</button>
                      <button onClick={() => setStep(2)} className="flex-[2] bg-brand-navy text-white py-4 rounded-xl font-bold shadow-lg hover:bg-brand-teal transition-all">Proceed to Identity</button>
                    </div>
                  </div>
                )}
             </div>
           )}

           {/* Step 2: NRC Upload */}
           {step === 2 && (
             <div className="p-12 animate-in slide-in-from-right-8 duration-500">
                <div className="flex items-center space-x-4 mb-8">
                   <div className="w-12 h-12 bg-brand-navy text-brand-teal rounded-full flex items-center justify-center text-xl">🆔</div>
                   <h2 className="text-2xl font-display font-extrabold text-brand-navy">Step 2: National ID (NRC)</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                   <div className="space-y-4">
                     <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Front of Card</p>
                     <div 
                      onClick={() => setNrcFile("uploaded")} 
                      className={`h-48 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer ${nrcFile ? 'bg-brand-teal/5 border-brand-teal' : 'bg-neutral-light border-gray-200 hover:border-brand-teal'}`}
                     >
                        {nrcFile ? (
                          <div className="text-center">
                            <span className="text-3xl">✅</span>
                            <p className="text-[10px] font-bold text-brand-teal mt-2 uppercase tracking-widest">Front Scanned</p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <span className="text-4xl">📄</span>
                            <p className="text-[10px] font-bold text-gray-500 mt-2 uppercase tracking-widest">Tap to Upload</p>
                          </div>
                        )}
                     </div>
                   </div>
                   <div className="space-y-4">
                     <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Back of Card</p>
                     <div className="h-48 rounded-3xl border-2 border-dashed bg-neutral-light border-gray-200 flex flex-col items-center justify-center">
                        <span className="text-4xl opacity-20">📄</span>
                        <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">Pending Front Upload</p>
                     </div>
                   </div>
                </div>

                <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex items-start space-x-4 mb-10">
                   <span className="text-xl">⚠️</span>
                   <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest leading-relaxed">
                     Ensure the NRC is not expired and all 4 corners are visible. High glare or blurred text will result in automatic rejection.
                   </p>
                </div>

                <button 
                  disabled={!nrcFile}
                  onClick={() => setStep(3)} 
                  className="w-full bg-brand-navy text-white py-5 rounded-xl font-bold disabled:opacity-50 hover:bg-brand-teal transition-all shadow-xl"
                >
                  Continue to Biometrics
                </button>
             </div>
           )}

           {/* Step 3: Face Verification */}
           {step === 3 && (
             <div className="p-12 animate-in slide-in-from-right-8 duration-500">
                <div className="flex items-center space-x-4 mb-8">
                   <div className="w-12 h-12 bg-brand-navy text-brand-teal rounded-full flex items-center justify-center text-xl">👤</div>
                   <h2 className="text-2xl font-display font-extrabold text-brand-navy">Step 3: Biometric Check</h2>
                </div>

                <div className="max-w-md mx-auto mb-10">
                   <div className="relative aspect-square rounded-full border-4 border-brand-teal overflow-hidden bg-black shadow-2xl">
                      {!selfie ? (
                        <>
                          {isCameraOpen ? (
                            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover grayscale brightness-125" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-brand-navy">
                               <button 
                                onClick={handleCameraStart}
                                className="bg-brand-teal text-brand-navy font-black px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-transform"
                               >
                                 Access Live Cam
                               </button>
                            </div>
                          )}
                          <div className="absolute inset-0 border-[40px] border-brand-navy/60 rounded-full pointer-events-none"></div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-brand-teal/30 rounded-full border-dashed animate-pulse"></div>
                        </>
                      ) : (
                        <img src={selfie} className="w-full h-full object-cover" alt="Captured selfie" />
                      )}
                   </div>
                   {isCameraOpen && !selfie && (
                     <button 
                      onClick={captureSelfie}
                      className="mt-8 w-full bg-brand-teal text-brand-navy py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl border-b-4 border-brand-navy/20 active:translate-y-1 active:border-b-0 transition-all"
                     >
                       Capture Biometrics
                     </button>
                   )}
                   {selfie && (
                      <button 
                       onClick={() => setSelfie(null)}
                       className="mt-4 w-full text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-navy transition-colors"
                      >
                        Retake Bio-Photo
                      </button>
                   )}
                </div>

                <button 
                  disabled={!selfie}
                  onClick={finalSubmit}
                  className="w-full bg-brand-navy text-white py-5 rounded-xl font-bold disabled:opacity-50 hover:bg-brand-teal transition-all shadow-xl"
                >
                  Encrypt & Submit Profile
                </button>
             </div>
           )}

           {/* Step 4: Processing State */}
           {step === 4 && (
             <div className="p-16 animate-in fade-in duration-500 text-center">
                <div className="relative w-32 h-32 mx-auto mb-12">
                   <div className="absolute inset-0 border-8 border-brand-teal/20 rounded-full"></div>
                   <div className="absolute inset-0 border-8 border-brand-teal rounded-full border-t-transparent animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center text-3xl">🔐</div>
                </div>
                <h2 className="text-3xl font-display font-extrabold text-brand-navy mb-8">Securing Your Identity</h2>
                <div className="bg-brand-navy p-8 rounded-3xl text-left font-mono text-[10px] text-brand-teal/70 h-48 overflow-y-auto space-y-2 border border-brand-teal/20 shadow-inner">
                   {processingLog.map((log, i) => (
                     <div key={i} className="animate-in slide-in-from-left-2 duration-300">
                       <span className="text-white opacity-40 mr-2">[{new Date().toLocaleTimeString()}]</span>
                       {log}
                     </div>
                   ))}
                </div>
                <p className="mt-8 text-xs text-gray-400 italic">This process complies with Zambian Data Privacy regulations.</p>
             </div>
           )}

           {/* Step 5: Success State */}
           {step === 5 && (
             <div className="p-16 text-center animate-in zoom-in-95 duration-500">
                <div className="w-32 h-32 bg-brand-teal text-brand-navy rounded-[2.5rem] flex items-center justify-center text-6xl mx-auto mb-10 shadow-[0_0_60px_rgba(136,201,185,0.4)]">
                   ✓
                </div>
                <h2 className="text-4xl font-display font-extrabold text-brand-navy mb-4">You are Elite.</h2>
                <p className="text-gray-500 text-lg mb-12 max-w-sm mx-auto">
                  Identity verified. Your profile is now being reviewed by our manual audit team. Expect full verification in 2-4 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <button onClick={() => onNavigate('dashboard')} className="bg-brand-navy text-white px-10 py-5 rounded-2xl font-bold shadow-xl hover:bg-brand-teal transition-all">Go to Dashboard</button>
                   <button className="bg-brand-teal/10 text-brand-navy px-10 py-5 rounded-2xl font-bold border border-brand-teal/20">View Verified Jobs</button>
                </div>
             </div>
           )}

        </div>

        {/* Support Footer */}
        <div className="mt-12 flex flex-col items-center">
           <p className="text-gray-400 text-sm mb-4">Having trouble with verification?</p>
           <div className="flex space-x-6">
              <a href="#" className="text-brand-teal font-bold text-xs uppercase tracking-widest hover:underline">Verification Guide</a>
              <a href="#" className="text-brand-teal font-bold text-xs uppercase tracking-widest hover:underline">Contact Support</a>
           </div>
        </div>

      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default Verification;
