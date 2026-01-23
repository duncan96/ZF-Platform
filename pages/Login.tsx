
import React, { useState } from 'react';
import { UserRole, AdminSubRole } from '../types';

interface LoginProps {
  onLogin: (userData: any) => void;
  onNavigate: (page: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    // Simulate Google OAuth Flow
    setTimeout(() => {
      onLogin({
        id: 'google-u-' + Math.random().toString(36).substr(2, 5),
        name: 'Zambian Creator',
        role: UserRole.FREELANCER,
        avatar: 'https://picsum.photos/seed/google_user/200/200',
        bio: 'Professional Member via Google Identity',
        hasPaidCommitment: true,
      });
      setIsGoogleLoading(false);
    }, 1500);
  };

  const handlePartnerTestLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin({
        id: 'p-test-001',
        name: 'BongoHive (Test Partner)',
        role: UserRole.PARTNER,
        avatar: 'https://picsum.photos/seed/bongohive/200/200',
        bio: 'Strategic Innovation Partner in Lusaka.',
        hasPaidCommitment: true,
        leadCredits: 25,
        partnerType: 'Training Hub'
      });
      setIsLoading(false);
    }, 800);
  };

  const handleAdminTestLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin({
        id: 'admin-001',
        name: 'Duncan Munakabayo (Super Admin)',
        role: UserRole.ADMIN,
        adminSubRole: 'SUPER',
        avatar: 'https://picsum.photos/seed/admin-001/200/200',
        bio: 'Encrypted Security Session',
        hasPaidCommitment: true,
      });
      setIsLoading(false);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Admin/Staff Security Logic
    let adminSubRole: AdminSubRole | undefined;
    let userName = '';
    let userId = '';
    let userRole: UserRole = UserRole.FREELANCER;

    if (isAdminMode) {
      if (password === 'ZF-SUPER-MASTER-2026' && email.toLowerCase().includes('admin')) {
        adminSubRole = 'SUPER';
        userName = 'Duncan Munakabayo (Super Admin)';
        userId = 'admin-001';
        userRole = UserRole.ADMIN; // Explicitly set ADMIN role
      } else if (password === 'ZF-STAFF-SECURE-2026') {
        adminSubRole = 'STAFF';
        userRole = UserRole.ADMIN; // Explicitly set ADMIN role
        if (email.toLowerCase().includes('staff1')) {
          userName = 'Operations Staff 1';
          userId = 'staff-001';
        } else if (email.toLowerCase().includes('staff2')) {
          userName = 'Compliance Staff 2';
          userId = 'staff-002';
        } else {
          userName = 'Platform Staff Member';
          userId = 'staff-general';
        }
      } else {
        setTimeout(() => {
          alert("Security Breach: Invalid Credentials. Access Denied.");
          setIsLoading(false);
        }, 1000);
        return;
      }
    } else {
        // Manual User/Partner Logic
        if (email.toLowerCase().startsWith('partner@')) {
            userRole = UserRole.PARTNER;
            userName = 'BongoHive (Test Partner)';
        } else if (email.toLowerCase().includes('client')) {
            userRole = UserRole.CLIENT;
            userName = email.split('@')[0];
        } else {
            userRole = UserRole.FREELANCER;
            userName = email.split('@')[0];
        }
    }

    setTimeout(() => {
      onLogin({
        id: isAdminMode ? userId : (userRole === UserRole.PARTNER ? 'p-test-manual' : 'u-' + Math.random().toString(36).substr(2, 5)),
        name: userName || 'Member',
        role: userRole,
        adminSubRole: adminSubRole,
        avatar: isAdminMode ? `https://picsum.photos/seed/${userId}/200/200` : (userRole === UserRole.PARTNER ? 'https://picsum.photos/seed/partner/200/200' : 'https://picsum.photos/seed/user/200/200'),
        bio: isAdminMode ? 'Encrypted Security Session' : (userRole === UserRole.PARTNER ? 'Strategic Platform Partner' : 'Professional Member'),
        hasPaidCommitment: true,
        leadCredits: userRole === UserRole.PARTNER ? 50 : 0
      });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 flex flex-col items-center justify-center p-4 ${isAdminMode ? 'bg-[#050A0F]' : 'bg-neutral-light'}`}>
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-4 shadow-2xl border transition-all duration-500 ${isAdminMode ? 'bg-gold border-gold scale-110 rotate-[15deg]' : 'bg-brand-navy border-brand-teal'}`}>
              <span className={`font-display text-3xl font-black italic ${isAdminMode ? 'text-brand-navy' : 'text-brand-teal'}`}>ZF</span>
            </div>
            <span className={`font-display text-3xl font-black tracking-tighter transition-colors ${isAdminMode ? 'text-white' : 'text-brand-navy'}`}>
                ZAMBIA<span className="text-brand-teal ml-1 uppercase">{isAdminMode ? 'Command' : 'Freelancers'}</span>
            </span>
          </div>
          <h1 className={`text-2xl font-display font-black uppercase tracking-[0.2em] transition-colors ${isAdminMode ? 'text-gold' : 'text-brand-navy'}`}>
            {isAdminMode ? 'Internal Security Vault' : 'Welcome Back'}
          </h1>
          {isAdminMode && <p className="text-gold/40 text-[10px] font-black uppercase mt-2 tracking-widest">Authorized Personnel Only</p>}
        </div>

        <div className={`rounded-[3rem] shadow-2xl p-10 border transition-all duration-700 ${isAdminMode ? 'bg-[#0B1521] border-gold/20 shadow-gold/10' : 'bg-white border-gray-100'}`}>
          
          {/* Action Buttons */}
          <div className="mb-8 space-y-4">
            {!isAdminMode ? (
              <>
                <button 
                  onClick={handleGoogleLogin} 
                  disabled={isGoogleLoading}
                  className="w-full flex items-center justify-center space-x-4 bg-white border border-gray-200 py-4 rounded-2xl font-bold text-gray-700 shadow-sm hover:bg-neutral-light transition-all disabled:opacity-50"
                >
                  {isGoogleLoading ? (
                    <div className="w-5 h-5 border-2 border-brand-teal border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span>Sign in with Google</span>
                    </>
                  )}
                </button>
                <button 
                  onClick={handlePartnerTestLogin}
                  className="w-full flex items-center justify-center space-x-4 bg-gold/10 border border-gold/20 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-gold-dark hover:bg-gold hover:text-brand-navy transition-all"
                >
                  <span>Partner Test Access</span>
                </button>
              </>
            ) : (
              <button 
                onClick={handleAdminTestLogin}
                className="w-full flex items-center justify-center space-x-4 bg-red-600/10 border border-red-600/20 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-red-500 hover:bg-red-600 hover:text-white transition-all"
              >
                <span>Admin Test Access</span>
              </button>
            )}

            <div className="relative flex items-center justify-center my-6">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink mx-4 text-gray-300 text-[10px] font-bold uppercase tracking-widest">or secure credentials</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className={`block text-[10px] font-black uppercase tracking-widest ${isAdminMode ? 'text-gold/60' : 'text-gray-400'}`}>
                {isAdminMode ? 'Operator Identity' : 'Email Address'}
              </label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={isAdminMode ? "admin@zf.com or staff1@zf.com" : "Email address (e.g. partner@zf.com)"} className={`w-full px-6 py-5 rounded-2xl border outline-none transition-all ${isAdminMode ? 'bg-brand-navy/50 border-gold/20 text-white placeholder:text-white/10' : 'bg-neutral-light border-gray-100 focus:border-brand-teal'}`} />
            </div>
            <div className="space-y-2">
              <label className={`block text-[10px] font-black uppercase tracking-widest ${isAdminMode ? 'text-gold/60' : 'text-gray-400'}`}>
                Passkey
              </label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className={`w-full px-6 py-5 rounded-2xl border outline-none transition-all ${isAdminMode ? 'bg-brand-navy/50 border-gold/20 text-white placeholder:text-white/10' : 'bg-neutral-light border-gray-100 focus:border-brand-teal'}`} />
            </div>
            <button type="submit" disabled={isLoading} className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl transition-all active:scale-95 ${isAdminMode ? 'bg-gold text-brand-navy hover:bg-white' : 'bg-brand-navy text-white hover:bg-brand-teal'}`}>
              {isLoading ? 'Verifying Authorization...' : 'Establish Connection'}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-100/10 text-center">
            <button onClick={() => setIsAdminMode(!isAdminMode)} className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors py-2 px-4 rounded-xl border border-transparent hover:border-current ${isAdminMode ? 'text-gold' : 'text-gray-400'}`}>
              {isAdminMode ? '← Regular User Login' : 'Admin & Staff Access →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
