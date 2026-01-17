import React, { useState } from 'react';
import { UserRole, PartnerType } from '../types';

interface PartnerSignUpProps {
  onRegister: (userData: any) => void;
  onNavigate: (page: string) => void;
}

const PartnerSignUp: React.FC<PartnerSignUpProps> = ({ onRegister, onNavigate }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    orgName: '',
    email: '',
    phone: '',
    location: 'Lusaka',
    partnerType: 'Training Hub' as PartnerType,
    website: '',
    description: '',
  });

  const [paymentStep, setPaymentStep] = useState(1);
  const [provider, setProvider] = useState<'MTN' | 'Airtel' | 'Zamtel' | null>(null);
  const [txId, setTxId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    if (!formData.orgName || !formData.email || !formData.phone) {
      alert("Please fill in the basic details.");
      return;
    }
    setStep(2);
  };

  const handleStartPayment = () => {
    setStep(3); // Redirect to Registration Fee Screen
  };

  const handleVerifyPayment = () => {
    if (!txId || txId.length < 5) {
      alert("Please enter a valid Transaction ID.");
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onRegister({
        id: 'p-' + Math.random().toString(36).substr(2, 5),
        name: formData.orgName,
        role: UserRole.PARTNER,
        avatar: `https://picsum.photos/seed/${formData.orgName}/200/200`,
        partnerType: formData.partnerType,
        isVerifiedPartner: true,
        bio: formData.description,
      });
    }, 2000);
  };

  const partnerTypes: PartnerType[] = ['Training Hub', 'Event Organizer', 'Tech Provider', 'Co-working Space'];

  return (
    <div className="min-h-screen bg-neutral-light py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="bg-brand-navy w-16 h-16 rounded-[1.5rem] flex items-center justify-center mx-auto shadow-2xl border border-brand-teal mb-6">
            <span className="text-brand-teal font-display text-3xl font-black italic">ZF</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black text-brand-navy mb-4 leading-tight">
            Partner with the <span className="text-brand-teal italic">Ecosystem.</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">Help us scale the Zambian creator economy while growing your brand presence.</p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
          {step === 1 && (
            <div className="p-10 md:p-14 animate-in fade-in duration-500">
              <h2 className="text-2xl font-display font-black text-brand-navy mb-8">Organization Details</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Organization Name</label>
                    <input name="orgName" value={formData.orgName} onChange={handleInputChange} type="text" placeholder="e.g. BongoHive" className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Email Address</label>
                    <input name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="partners@org.com" className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Phone (WhatsApp preferred)</label>
                    <input name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="+260..." className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Partner Type</label>
                    <select name="partnerType" value={formData.partnerType} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all">
                      {partnerTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={handleNextStep} className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl active:scale-95">Continue to Profile</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-10 md:p-14 animate-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-display font-black text-brand-navy mb-8">Strategic Profile</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Website/Social Link</label>
                  <input name="website" value={formData.website} onChange={handleInputChange} type="url" placeholder="https://..." className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">What value do you bring to Zambian Freelancers?</label>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} rows={5} placeholder="Describe your training programs, events, or tools..." className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all resize-none" />
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 border-2 border-gray-100 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all">Back</button>
                  <button onClick={handleStartPayment} className="flex-[2] bg-brand-navy text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl active:scale-95">Go to Registration Fee</button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="p-10 md:p-14 animate-in zoom-in-95 duration-500">
              <div className="text-center mb-10">
                <div className="inline-flex items-center space-x-2 bg-gold/10 px-4 py-2 rounded-full border border-gold/20 mb-4">
                  <span className="text-xl">🇿🇲</span>
                  <span className="text-[10px] font-black text-gold-dark uppercase tracking-widest">Partner Registration Fee</span>
                </div>
                <h2 className="text-3xl font-display font-black text-brand-navy mb-2">Platform Activation</h2>
                <p className="text-gray-400 text-sm">A one-time fee of <span className="font-black text-brand-navy">K250</span> is required to activate your Partner Dashboard and Verified Badge.</p>
              </div>

              <div className="bg-brand-navy p-8 rounded-[2.5rem] text-white text-center mb-10 relative overflow-hidden group">
                <p className="text-brand-teal text-[10px] font-black uppercase tracking-[0.2em] mb-4">Official Payment Merchant</p>
                <p className="text-5xl font-display font-black">K250</p>
                <p className="text-[10px] text-gray-400 mt-4 uppercase tracking-widest font-bold">Pay to: +260 979367054</p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full blur-3xl -mr-12 -mt-12"></div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {['MTN', 'Airtel', 'Zamtel'].map(m => (
                    <button key={m} onClick={() => setProvider(m as any)} className={`p-4 rounded-2xl border-2 transition-all font-black text-xs ${provider === m ? 'border-brand-teal bg-brand-teal/5 text-brand-teal' : 'border-gray-100 text-gray-400'}`}>{m} Money</button>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Transaction ID from SMS</label>
                  <input value={txId} onChange={(e) => setTxId(e.target.value)} type="text" placeholder="e.g. 29384756" className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-neutral-light focus:border-brand-teal outline-none transition-all font-mono text-sm" />
                </div>
                <button onClick={handleVerifyPayment} disabled={isVerifying || !provider || !txId} className="w-full bg-brand-navy text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-teal transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-3">
                  {isVerifying ? (
                    <>
                      <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                      <span>Verifying...</span>
                    </>
                  ) : 'Verify & Activate Partner Status'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PartnerSignUp;