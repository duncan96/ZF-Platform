
import React, { useState, useMemo } from 'react';
import { Freelancer, Job, UserRole, AdminSubRole } from '../types';

interface AdminReviewProps {
  user: any;
  onNavigate: (page: string) => void;
  freelancers: Freelancer[];
  jobs: Job[];
  onUpdateFreelancers?: (list: Freelancer[]) => void;
  onUpdateJobs?: (list: Job[]) => void;
}

const AdminReview: React.FC<AdminReviewProps> = ({ user, onNavigate, freelancers, jobs, onUpdateFreelancers, onUpdateJobs }) => {
  const isSuper = user?.adminSubRole === 'SUPER';
  const isStaff = user?.adminSubRole === 'STAFF';
  
  const [activeMenu, setActiveMenu] = useState<'Overview' | 'Verifications' | 'Job Moderation' | 'Financials' | 'Staff Management' | 'Logs'>('Overview');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  
  // Real-time Queue Stats
  const pendingVerifications = freelancers.filter(f => !f.isVerified);
  const pendingJobs = jobs.filter(j => j.verificationStatus === 'Pending');

  const handleVerify = (id: string) => {
    // Functional requirement: Instant Verify works for both Admin and Staff
    alert(`[${user.name}] Identity Verified Successfully.`);
    if (onUpdateFreelancers) {
      onUpdateFreelancers(freelancers.map(f => f.id === id ? { ...f, isVerified: true, nrcStatus: 'Verified' } : f));
    }
    setSelectedItem(null);
  };

  const handleActionOnJob = (id: string, status: 'Approved' | 'Rejected') => {
    alert(`Project ${status} by ${user.name}`);
    if (onUpdateJobs) {
      onUpdateJobs(jobs.map(j => j.id === id ? { ...j, verificationStatus: status } : j));
    }
  };

  const handleBlockUser = (id: string) => {
    // Both Super and Staff can block as requested
    const actionType = isSuper ? 'BLACKLIST' : 'SUSPEND';
    if (confirm(`Operator ${user.name}: Proceed to ${actionType} this account? This action will be logged in the permanent audit trail.`)) {
      alert(`Account ID ${id} has been ${actionType.toLowerCase()}ed.`);
    }
  };

  const handleReleaseEscrow = (id: string) => {
    // Restricted to Super Admin only
    if (!isSuper) { alert("Access Denied: Manual Escrow Release requires Tier-1 Security Clearance."); return; }
    alert(`Escrow Funds released for Project ID: ${id}. Treasury transaction initiated.`);
  };

  return (
    <div className="flex bg-[#020609] min-h-screen text-white font-sans">
      {/* Dynamic Sidebar Command Rail */}
      <aside className="w-72 border-r border-white/5 flex flex-col p-8 sticky top-0 h-screen bg-[#050A0F]">
        <div className="mb-14 flex items-center gap-4">
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black italic shadow-2xl ${isSuper ? 'bg-gold text-brand-navy' : 'bg-brand-teal text-brand-navy'}`}>ZF</div>
          <div>
            <h1 className="text-xs font-black uppercase tracking-[0.2em] leading-none text-white">Command</h1>
            <p className={`text-[9px] font-black ${isSuper ? 'text-gold' : 'text-brand-teal'} uppercase mt-1.5 tracking-widest`}>
              {isSuper ? 'System Super-Admin' : 'Operations Staff'}
            </p>
          </div>
        </div>

        <nav className="space-y-1.5 flex-1">
          {[
            { id: 'Overview', icon: '📊', restricted: false },
            { id: 'Verifications', icon: '🆔', count: pendingVerifications.length, restricted: false },
            { id: 'Job Moderation', icon: '📝', count: pendingJobs.length, restricted: false },
            { id: 'Financials', icon: '💰', restricted: !isSuper },
            { id: 'Staff Management', icon: '👥', restricted: !isSuper },
            { id: 'Logs', icon: '📜', restricted: false }
          ].map(item => (
            <button 
              key={item.id} 
              disabled={item.restricted}
              onClick={() => setActiveMenu(item.id as any)}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 ${
                item.restricted 
                  ? 'opacity-10 grayscale cursor-not-allowed hidden' 
                  : (activeMenu === item.id ? 'bg-white/10 text-white shadow-xl translate-x-2' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300')
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-lg opacity-70">{item.icon}</span>
                <span className="text-[11px] font-black uppercase tracking-widest">{item.id}</span>
              </div>
              {item.count && item.count > 0 && (
                <span className="bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full animate-pulse shadow-lg shadow-red-600/20">
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="pt-8 mt-8 border-t border-white/5">
           <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl mb-4">
              <img src={user.avatar} className="w-8 h-8 rounded-lg object-cover" alt="" />
              <div className="truncate">
                 <p className="text-[9px] font-black uppercase text-gray-500 truncate">{user.name}</p>
                 <p className="text-[7px] font-bold text-emerald uppercase">Online</p>
              </div>
           </div>
           <button onClick={() => onNavigate('home')} className="w-full text-left text-gray-500 hover:text-red-400 text-[10px] font-black uppercase tracking-widest px-5 py-3 flex items-center gap-4 transition-colors">
             <span>←</span> Terminal Exit
           </button>
        </div>
      </aside>

      {/* Main Workspace Terminal */}
      <main className="flex-1 p-12 overflow-y-auto bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-navy via-transparent to-transparent">
        
        {/* OVERVIEW WORKSPACE */}
        {activeMenu === 'Overview' && (
          <div className="animate-in fade-in duration-700 space-y-12">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-5xl font-display font-black tracking-tighter">Network <span className="text-gray-600 italic">Snapshot.</span></h2>
                <p className="text-gray-500 mt-2 font-mono text-xs uppercase tracking-widest">System uptime: 1,422 hours without incident</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { l: 'Total Nodes (Users)', v: freelancers.length + 42, c: 'text-white' },
                { l: 'Active Directives', v: jobs.length, c: 'text-white' },
                { l: 'Escrow Liquidity', v: 'K142,500', c: 'text-brand-teal' },
                { l: 'Security Score', v: '99.9%', c: 'text-emerald' }
              ].map(s => (
                <div key={s.l} className="bg-[#0B1521] p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6">{s.l}</p>
                  <p className={`text-5xl font-black tracking-tighter ${s.c}`}>{s.v}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="bg-[#0B1521] rounded-[3.5rem] p-12 border border-white/5 shadow-2xl relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-3 uppercase tracking-widest">
                       <span className="w-2 h-2 bg-emerald rounded-full animate-ping"></span>
                       Live Pulse Monitor
                    </h3>
                    <div className="space-y-6 font-mono text-[10px] text-gray-500">
                       <p className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-brand-teal">TIMESTAMP</span>
                          <span className="text-brand-teal">EVENT_LOG</span>
                       </p>
                       <p className="flex justify-between"><span className="opacity-40">14:22:01</span> <span>IDENTITY_SYNC: User-102 uploaded NRC</span></p>
                       <p className="flex justify-between"><span className="opacity-40">14:15:30</span> <span className="text-emerald">PAYOUT_VERIFIED: Staff-002 authorized MoMo transfer</span></p>
                       <p className="flex justify-between"><span className="opacity-40">14:02:11</span> <span>HANDSHAKE_SUCCESS: External API Airtel-ZM v2</span></p>
                       <p className="flex justify-between"><span className="opacity-40">13:58:22</span> <span className="text-red-500">AUTH_FAILED: Multiple login attempts IP-192.x</span></p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
               </div>

               <div className="bg-gradient-to-br from-brand-navy to-black rounded-[3.5rem] p-12 border border-white/5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Quick Directives</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-10">Instant system-wide actions for privileged operators.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <button className="bg-white/5 border border-white/10 py-5 rounded-2xl font-black text-[10px] uppercase hover:bg-brand-teal hover:text-brand-navy transition-all">Broadcast Update</button>
                     <button className="bg-white/5 border border-white/10 py-5 rounded-2xl font-black text-[10px] uppercase hover:bg-red-600 transition-all">Emergency Lock</button>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* VERIFICATIONS WORKSPACE (Both can access) */}
        {activeMenu === 'Verifications' && (
          <div className="animate-in slide-in-from-bottom-8 duration-700 space-y-10">
            <div className="flex justify-between items-center">
              <h2 className="text-5xl font-display font-black tracking-tighter">Identity <span className="text-brand-teal italic">Pipeline.</span></h2>
              <div className="bg-brand-teal/10 px-6 py-3 rounded-2xl border border-brand-teal/20">
                <p className="text-brand-teal text-[10px] font-black uppercase tracking-widest">{pendingVerifications.length} Tasks Remaining</p>
              </div>
            </div>

            <div className="space-y-4">
              {freelancers.map(f => (
                <div key={f.id} className="bg-[#0B1521] p-10 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between group hover:bg-white/[0.04] transition-all border border-white/5 gap-8">
                   <div className="flex items-center gap-8 flex-1">
                      <div className="relative">
                         <img src={f.avatar} className="w-24 h-24 rounded-3xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border-2 border-white/10" alt="" />
                         {f.isVerified && <span className="absolute -top-3 -right-3 bg-emerald text-brand-navy w-8 h-8 rounded-full flex items-center justify-center shadow-2xl border-4 border-brand-navy text-xs font-black">✓</span>}
                      </div>
                      <div>
                         <h4 className="text-2xl font-display font-black mb-1">{f.name}</h4>
                         <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em] font-bold">{f.location} • NRC: {f.nrcNumber || '102938/44/1'}</p>
                         <p className={`text-[9px] font-black uppercase mt-3 inline-block px-3 py-1 rounded-lg ${f.isVerified ? 'bg-emerald/10 text-emerald' : 'bg-gold/10 text-gold'}`}>
                            {f.isVerified ? 'Live on Network' : 'Security Clearance Pending'}
                         </p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <button onClick={() => setSelectedItem(f)} className="px-8 py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase hover:bg-white/10 transition-all tracking-widest border border-white/5">Audit Depth</button>
                      <button 
                        onClick={() => handleVerify(f.id)} 
                        className="px-8 py-4 bg-brand-teal text-brand-navy rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all"
                      >
                        Instant Verify
                      </button>
                      <button onClick={() => handleBlockUser(f.id)} className="px-6 py-4 bg-red-600/10 text-red-500 rounded-2xl text-[10px] font-black uppercase hover:bg-red-600 hover:text-white transition-all border border-red-600/10">Block Node</button>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* JOB MODERATION WORKSPACE (Both can access) */}
        {activeMenu === 'Job Moderation' && (
          <div className="animate-in slide-in-from-bottom-8 duration-700 space-y-10">
             <h2 className="text-5xl font-display font-black tracking-tighter">Directive <span className="text-gold italic">Audit.</span></h2>
             <div className="grid grid-cols-1 gap-6">
                {jobs.map(j => (
                  <div key={j.id} className="bg-[#0B1521] p-10 rounded-[3.5rem] border border-white/5 hover:border-gold/30 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                     <div className="flex-1">
                        <span className="text-gold text-[9px] font-black uppercase tracking-widest bg-gold/10 px-3 py-1 rounded-lg mb-4 inline-block">{j.category}</span>
                        <h4 className="text-2xl font-display font-black mb-2">{j.title}</h4>
                        <p className="text-gray-500 text-xs leading-relaxed max-w-2xl line-clamp-2 italic mb-4">"{j.description}"</p>
                        <div className="flex items-center gap-6">
                           <p className="text-sm font-black text-white">{j.budget}</p>
                           <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Origin: {j.client}</p>
                        </div>
                     </div>
                     <div className="flex gap-3">
                        <button onClick={() => handleActionOnJob(j.id, 'Approved')} className="px-8 py-4 bg-emerald text-brand-navy rounded-2xl font-black text-[10px] uppercase shadow-lg hover:scale-105 transition-all">Approve</button>
                        <button onClick={() => handleActionOnJob(j.id, 'Rejected')} className="px-8 py-4 bg-red-600/10 text-red-500 rounded-2xl font-black text-[10px] uppercase border border-red-600/20 hover:bg-red-600 hover:text-white transition-all">Reject</button>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* FINANCIALS WORKSPACE (Super Only) */}
        {activeMenu === 'Financials' && isSuper && (
          <div className="animate-in slide-in-from-right-12 duration-700 space-y-12">
            <h2 className="text-5xl font-display font-black tracking-tighter">Treasury <span className="text-gold italic">Intelligence.</span></h2>
            <div className="bg-gradient-to-br from-gold/20 to-brand-navy p-16 rounded-[5rem] border border-gold/30 flex flex-col md:flex-row justify-between items-center shadow-[0_40px_100px_rgba(244,197,66,0.1)] relative overflow-hidden">
               <div className="relative z-10">
                  <p className="text-gold text-[12px] font-black uppercase tracking-[0.4em] mb-6">Aggregate Escrow Vault</p>
                  <h3 className="text-9xl font-display font-black tracking-tighter leading-none">K254,120</h3>
               </div>
               <div className="text-right relative z-10 mt-10 md:mt-0">
                  <p className="text-gray-400 text-[10px] font-black mb-6 uppercase tracking-widest">Directive Overrides</p>
                  <div className="flex flex-col gap-4">
                     <button className="bg-white text-brand-navy px-10 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">Manual Bank Remittance</button>
                     <button className="bg-gold text-brand-navy px-10 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">Force Network-Wide Payout</button>
                  </div>
               </div>
               <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gold/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="bg-[#0B1521] rounded-[4rem] p-14 border border-white/5">
               <h3 className="text-2xl font-display font-black mb-10 tracking-tight">Active Escrow Contracts</h3>
               <div className="space-y-6">
                  {jobs.slice(0, 3).map(j => (
                    <div key={j.id} className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 flex justify-between items-center group hover:bg-white/[0.05] transition-all">
                       <div>
                          <p className="text-lg font-black">{j.title}</p>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Origin Node: {j.client}</p>
                       </div>
                       <div className="flex items-center gap-10">
                          <p className="text-3xl font-display font-black text-brand-teal">{j.budget}</p>
                          <button onClick={() => handleReleaseEscrow(j.id)} className="bg-white/5 px-10 py-3 rounded-2xl text-[10px] font-black uppercase text-gold border border-gold/30 hover:bg-gold hover:text-brand-navy transition-all shadow-lg">Execute Release</button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* LOGS WORKSPACE */}
        {activeMenu === 'Logs' && (
          <div className="animate-in fade-in duration-700 space-y-10">
             <h2 className="text-5xl font-display font-black tracking-tighter">Audit <span className="text-gray-600 italic">Persistence.</span></h2>
             <div className="bg-[#0B1521] border border-white/5 rounded-[4rem] overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                   <thead className="bg-white/[0.02] text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
                      <tr>
                         <th className="p-10">Universal_Time</th>
                         <th>Operator_ID</th>
                         <th>Directive_Action</th>
                         <th>Target_Entity</th>
                         <th>Outcome</th>
                      </tr>
                   </thead>
                   <tbody className="text-xs text-gray-400 font-mono">
                      {[
                        { time: '2024-12-05 10:42:01', op: 'Admin (Duncan)', act: 'RELEASE_ESCROW', id: 'JOB-992', st: 'SUCCESS' },
                        { time: '2024-12-05 09:15:30', op: 'Staff-001 (Ops)', act: 'IDENTITY_VERIFY', id: 'USER-102', st: 'SUCCESS' },
                        { time: '2024-12-04 18:22:11', op: 'System_Sentinel', act: 'AUTO_BLOCK', id: 'IP-192.x', st: 'FLAGGED' },
                        { time: '2024-12-04 14:05:45', op: 'Staff-002 (Comp)', act: 'REJECT_JOB', id: 'JOB-881', st: 'DENIED' },
                      ].map((log, i) => (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                           <td className="p-10 font-bold opacity-40">{log.time}</td>
                           <td className="text-white font-bold">{log.op}</td>
                           <td className="text-brand-teal font-black">{log.act}</td>
                           <td>{log.id}</td>
                           <td><span className={`px-3 py-1 rounded-lg text-[9px] font-black ${log.st === 'SUCCESS' ? 'bg-emerald/20 text-emerald' : (log.st === 'DENIED' ? 'bg-red-500/20 text-red-500' : 'bg-gold/20 text-gold')}`}>{log.st}</span></td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
        )}

      </main>

      {/* Audit Detail Overlay */}
      {selectedItem && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-8 bg-brand-navy/98 backdrop-blur-3xl animate-in fade-in duration-500">
           <div className="bg-[#050A0F] border border-white/10 w-full max-w-6xl h-[90vh] rounded-[5rem] overflow-hidden flex flex-col shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
              <div className="p-12 border-b border-white/5 flex justify-between items-center bg-[#0B1521]">
                 <div>
                    <h3 className="text-3xl font-display font-black tracking-tight">Audit Case: {selectedItem.name}</h3>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mt-2">Internal Case ID: ZF-{selectedItem.id.toUpperCase()}</p>
                 </div>
                 <button onClick={() => setSelectedItem(null)} className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-all text-3xl">✕</button>
              </div>
              <div className="flex-1 overflow-y-auto p-16">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    <div className="space-y-12">
                       <div className="group">
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                             <span className="w-1 h-1 bg-brand-teal rounded-full"></span>
                             Biometric Intelligence
                          </p>
                          <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 group-hover:bg-white/[0.08] transition-all">
                             <div className="grid grid-cols-2 gap-8">
                                <div>
                                   <p className="text-[8px] font-black text-gray-600 uppercase mb-2">NRC Serial</p>
                                   <p className="text-lg font-bold text-white">123456/78/1</p>
                                </div>
                                <div>
                                   <p className="text-[8px] font-black text-gray-600 uppercase mb-2">Issue Authority</p>
                                   <p className="text-lg font-bold text-white">Lusaka Hub</p>
                                </div>
                             </div>
                          </div>
                       </div>
                       <div>
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                             <span className="w-1 h-1 bg-brand-teal rounded-full"></span>
                             Document Scan Verification
                          </p>
                          <div className="aspect-[16/10] bg-black rounded-[3rem] flex flex-col items-center justify-center border border-white/10 group overflow-hidden relative shadow-inner">
                             <div className="text-center group-hover:scale-105 transition-transform duration-700">
                                <p className="text-xs text-brand-teal font-mono animate-pulse">NRC_FRONT_DECRYPTED</p>
                                <div className="mt-4 w-48 h-1 bg-brand-teal/20 rounded-full overflow-hidden">
                                   <div className="h-full bg-brand-teal w-1/2 animate-shimmer"></div>
                                </div>
                             </div>
                             <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent"></div>
                          </div>
                       </div>
                    </div>
                    <div className="space-y-12">
                       <div>
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                             <span className="w-1 h-1 bg-brand-teal rounded-full"></span>
                             Persona Sentiment Analysis
                          </p>
                          <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5">
                             <p className="text-lg text-gray-400 leading-relaxed font-light italic">"{selectedItem.bio}"</p>
                          </div>
                       </div>
                       <div className="space-y-4 pt-10">
                          <button onClick={() => handleVerify(selectedItem.id)} className="w-full bg-emerald text-brand-navy py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:scale-105 transition-all">Authenticate & Grant Elite Badge</button>
                          <button className="w-full border-2 border-white/5 text-gray-400 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white/5 transition-all">Request Supplementary Evidence</button>
                          <button onClick={() => handleBlockUser(selectedItem.id)} className="w-full border-2 border-red-600/20 text-red-500 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-all shadow-xl shadow-red-600/10">Flag as Non-Compliant</button>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AdminReview;
