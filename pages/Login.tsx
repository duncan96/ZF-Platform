
import React, { useState } from 'react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (userData: any) => void;
  onNavigate: (page: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mock login logic: 
    // If email contains 'client', login as Client
    // If email contains 'admin', login as Admin
    const isClientMock = email.toLowerCase().includes('client');
    const isAdminMock = email.toLowerCase().includes('admin');
    
    setTimeout(() => {
      onLogin({
        id: 'u1',
        name: email.split('@')[0] || 'Duncan Munakabayo',
        role: isAdminMock ? UserRole.ADMIN : (isClientMock ? UserRole.CLIENT : UserRole.FREELANCER),
        avatar: isAdminMock ? 'https://picsum.photos/seed/admin/200/200' : (isClientMock ? 'https://picsum.photos/seed/client_ceo/200/200' : 'https://picsum.photos/seed/duncan/200/200'),
        bio: isAdminMock ? 'Platform Administrator.' : (isClientMock ? 'Hiring for multiple Zambian startups.' : 'Professional freelancer based in Lusaka.'),
        hasPaidCommitment: true
      });
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    setTimeout(() => {
      onLogin({
        id: 'goog_' + Math.random().toString(36).substr(2, 9),
        name: 'Duncan Munakabayo',
        email: 'duncan.m@example.com',
        role: UserRole.FREELANCER,
        avatar: 'https://picsum.photos/seed/duncan/200/200',
        bio: 'Creative professional authenticated via Google.',
        hasPaidCommitment: true
      });
      setIsGoogleLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-light flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div 
            className="inline-flex items-center mb-6 cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <div className="bg-brand-navy w-12 h-12 rounded-xl flex items-center justify-center mr-3 shadow-lg border border-brand-teal">
              <span className="text-brand-teal font-display text-2xl font-bold italic">ZF</span>
            </div>
            <span className="text-brand-navy font-display text-2xl font-extrabold tracking-tight">ZAMBIA<span className="text-brand-teal ml-1">FREELANCERS</span></span>
          </div>
          <h1 className="text-3xl font-display font-extrabold text-brand-navy">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Log in to your professional dashboard</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com (hint: use 'client' or 'admin')" 
                className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-teal outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-[10px] font-bold text-brand-teal uppercase hover:underline">Forgot?</button>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:border-brand-teal outline-none transition-all"
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading || isGoogleLoading}
              className="w-full bg-brand-navy text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-brand-teal transition-all active:scale-95 flex items-center justify-center disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                  Syncing Identity...
                </>
              ) : 'Log In'}
            </button>
          </form>

          <div className="relative flex items-center justify-center py-6">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink mx-4 text-gray-300 text-[10px] font-bold uppercase tracking-widest">or</span>
              <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <button 
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isLoading}
              className="w-full bg-white border border-gray-200 text-gray-700 py-4 rounded-2xl font-bold shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span>Continue with Google</span>
          </button>

          <div className="mt-8 pt-8 border-t border-gray-50 text-center">
            <p className="text-sm text-gray-500">
              New to the platform? <button onClick={() => onNavigate('register')} className="text-brand-teal font-bold hover:underline">Join the Elite</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
