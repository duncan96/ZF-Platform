
import React from 'react';

interface DataProtectionProps {
  onNavigate: (page: string) => void;
}

const DataProtection: React.FC<DataProtectionProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-brand-navy py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/10 text-brand-teal font-black text-[10px] uppercase tracking-[0.4em] mb-6 border border-brand-teal/20">
                Legal & Compliance
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-tight">
                Data <span className="text-brand-teal italic">Protection.</span>
              </h1>
              <p className="text-xl text-gray-400 mt-6 max-w-2xl font-light">
                Committed to the highest standards of privacy under the Laws of the Republic of Zambia.
              </p>
            </div>
            <div className="hidden md:block">
               <div className="w-32 h-32 border-4 border-brand-teal/20 rounded-full flex items-center justify-center">
                  <span className="text-6xl">🛡️</span>
               </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
           <div className="grid grid-cols-12 grid-rows-12 h-full">
              {[...Array(144)].map((_, i) => <div key={i} className="border border-white"></div>)}
           </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-24">
        <div className="prose prose-lg max-w-none text-gray-600">
          <div className="bg-neutral-light p-8 rounded-3xl border border-gray-100 mb-12">
            <h2 className="text-brand-navy font-display font-black text-2xl mb-4">Statutory Framework</h2>
            <p className="text-sm leading-relaxed">
              Zambia Freelancers operates as a Data Controller and Processor in strict accordance with the 
              <strong> Data Protection Act No. 4 of 2021</strong> of the Laws of Zambia. We are registered with the 
              <strong> Office of the Data Protection Commissioner</strong> and adhere to all guidelines regarding the collection, 
              storage, and processing of personal and sensitive data.
            </p>
          </div>

          <section className="mb-16">
            <h3 className="text-2xl font-display font-black text-brand-navy mb-6 flex items-center">
              <span className="w-8 h-8 bg-brand-teal/20 text-brand-teal rounded-lg flex items-center justify-center text-sm mr-4">01</span>
              Personal Data We Collect
            </h3>
            <p className="mb-6">To maintain the "Elite" status of our marketplace, we collect specific data points including but not limited to:</p>
            <ul className="space-y-4 list-none pl-0">
              <li className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                <span className="text-xl">🆔</span>
                <div>
                  <p className="font-bold text-brand-navy">Identity Information</p>
                  <p className="text-sm">National Registration Card (NRC) numbers and digital scans for statutory identity verification.</p>
                </div>
              </li>
              <li className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                <span className="text-xl">🤳</span>
                <div>
                  <p className="font-bold text-brand-navy">Biometric Data</p>
                  <p className="text-sm">Facial recognition patterns collected via live selfie during our verification "liveness" check.</p>
                </div>
              </li>
              <li className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                <span className="text-xl">💰</span>
                <div>
                  <p className="font-bold text-brand-navy">Financial Data</p>
                  <p className="text-sm">Mobile Money numbers (MTN, Airtel, Zamtel) and transaction history related to platform payouts and escrow.</p>
                </div>
              </li>
            </ul>
          </section>

          <section className="mb-16">
            <h3 className="text-2xl font-display font-black text-brand-navy mb-6 flex items-center">
              <span className="w-8 h-8 bg-brand-teal/20 text-brand-teal rounded-lg flex items-center justify-center text-sm mr-4">02</span>
              Principles of Processing
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "Lawfulness", d: "Data is processed based on user consent or statutory requirement." },
                { t: "Purpose Limitation", d: "We only use NRC data for verification, never for marketing." },
                { t: "Data Minimization", d: "We only collect what is strictly necessary for platform safety." },
                { t: "Storage Limitation", d: "Sensitive data is purged 7 years after account closure per Zambian Law." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-neutral-light rounded-2xl border border-gray-50">
                  <p className="font-black text-brand-navy uppercase text-[10px] tracking-widest mb-2">{item.t}</p>
                  <p className="text-sm">{item.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h3 className="text-2xl font-display font-black text-brand-navy mb-6 flex items-center">
              <span className="w-8 h-8 bg-brand-teal/20 text-brand-teal rounded-lg flex items-center justify-center text-sm mr-4">03</span>
              Security Infrastructure
            </h3>
            <p className="mb-8">
              Under Section 42 of the Data Protection Act, we implement appropriate technical and organizational measures:
            </p>
            <div className="bg-brand-navy p-10 rounded-[3rem] text-white relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 bg-brand-teal rounded-full animate-pulse"></div>
                  <p className="text-sm font-bold uppercase tracking-widest">AES-256 Bit Encryption for NRC Vault</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 bg-brand-teal rounded-full animate-pulse"></div>
                  <p className="text-sm font-bold uppercase tracking-widest">Multi-Factor Authentication for Admin Access</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 bg-brand-teal rounded-full animate-pulse"></div>
                  <p className="text-sm font-bold uppercase tracking-widest">Regular Audits by Certified Information Security Officers</p>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            </div>
          </section>

          <section className="mb-16">
            <h3 className="text-2xl font-display font-black text-brand-navy mb-6 flex items-center">
              <span className="w-8 h-8 bg-brand-teal/20 text-brand-teal rounded-lg flex items-center justify-center text-sm mr-4">04</span>
              Your Rights as a Zambian Citizen
            </h3>
            <p className="mb-6">You have the right to:</p>
            <div className="space-y-4">
               {[
                 "Access a copy of your personal data held by us.",
                 "Object to processing for direct marketing purposes.",
                 "Request the rectification of inaccurate NRC or contact data.",
                 "Request erasure of data where it is no longer necessary for legal compliance.",
                 "Withdraw consent at any time without affecting the lawfulness of prior processing."
               ].map((right, i) => (
                 <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-100">
                    <span className="text-brand-teal font-black">✓</span>
                    <p className="text-sm font-medium">{right}</p>
                 </div>
               ))}
            </div>
          </section>

          <div className="mt-20 pt-12 border-t border-gray-100 text-center">
            <h4 className="text-brand-navy font-display font-black text-xl mb-4">Questions or Data Requests?</h4>
            <p className="text-sm mb-8">Contact our Data Protection Officer based in Lusaka:</p>
            <div className="inline-flex flex-col md:flex-row gap-6">
               <a href="mailto:privacy@zambiafreelancers.com" className="px-8 py-3 bg-brand-navy text-white rounded-xl font-bold text-sm hover:bg-brand-teal transition-all">privacy@zambiafreelancers.com</a>
               <button onClick={() => window.open('https://wa.me/260979367054', '_blank')} className="px-8 py-3 bg-brand-teal/10 text-brand-navy border border-brand-teal/20 rounded-xl font-bold text-sm hover:bg-brand-teal transition-all">WhatsApp Data Inquiry</button>
            </div>
            <p className="text-[10px] text-gray-400 mt-12 font-bold uppercase tracking-widest">Last Updated: February 2026 • Lusaka, Zambia</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataProtection;
