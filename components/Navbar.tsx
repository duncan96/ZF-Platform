
import React, { useState } from 'react';
import { UserRole } from '../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
}

export const Logo: React.FC<{ size?: 'sm' | 'md' | 'lg', variant?: 'light' | 'dark' }> = ({ size = 'md', variant = 'dark' }) => {
  const isLight = variant === 'light';
  const sizes = {
    sm: { circle: 'h-8 w-8', text: 'text-lg', sub: 'text-[8px]' },
    md: { circle: 'h-10 w-10', text: 'text-xl', sub: 'text-[10px]' },
    lg: { circle: 'h-14 w-14', text: 'text-3xl', sub: 'text-sm' },
  };

  return (
    <div className="flex items-center">
      <div className={`${sizes[size].circle} rounded-full border-2 ${isLight ? 'border-brand-teal' : 'border-brand-navy'} flex items-center justify-center mr-3 relative bg-white`}>
        <svg className="w-6 h-6 text-brand-navy" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.5,4.5 C12.5,4.5 14.5,5.5 15,7 C15.5,8.5 16,9 15.5,10.5 C15,12 14,13 14.5,14.5 C15,16 14.5,17 13.5,17.5 C12.5,18 11.5,17.5 10.5,17 C9.5,16.5 8,16.5 7.5,15.5 C7,14.5 7.5,13.5 7.5,12.5 C7.5,11.5 6.5,11 6.5,10 C6.5,9 7.5,8 8.5,7.5 C9.5,7 10.5,6.5 11,5.5 C11.5,4.5 12.5,4.5 12.5,4.5 Z" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className={`font-display font-extrabold tracking-tight leading-none ${sizes[size].text} ${isLight ? 'text-white' : 'text-brand-navy'}`}>ZAMBIA</span>
        <span className={`font-display font-extrabold tracking-tight leading-none ${sizes[size].text} text-brand-teal`}>FREELANCERS</span>
      </div>
    </div>
  );
};

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCreatorsMenu, setShowCreatorsMenu] = useState(false);

  const isAdmin = user?.role === UserRole.ADMIN;
  const isPartner = user?.role === UserRole.PARTNER;

  const getDashboardPath = () => {
    if (isAdmin) return 'admin-review';
    if (isPartner) return 'partner-dashboard';
    return 'dashboard';
  };

  const getDashboardLabel = () => {
    if (isAdmin) return 'Admin Console';
    if (isPartner) return 'Partner Hub';
    return 'My Dashboard';
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer" 
              onClick={() => onNavigate('home')}
            >
              <Logo />
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <button 
                onClick={() => onNavigate('freelancers')}
                className={`${currentPage === 'freelancers' ? 'border-brand-teal text-brand-teal' : 'border-transparent text-gray-500 hover:text-brand-teal hover:border-gray-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                Find Talent
              </button>
              <button 
                onClick={() => onNavigate('jobs')}
                className={`${currentPage === 'jobs' ? 'border-brand-teal text-brand-teal' : 'border-transparent text-gray-500 hover:text-brand-teal hover:border-gray-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                Find Work
              </button>
              <button 
                onClick={() => onNavigate('events')}
                className={`${currentPage === 'events' ? 'border-brand-teal text-brand-teal' : 'border-transparent text-gray-500 hover:text-brand-teal hover:border-gray-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                Events
              </button>
              
              {/* Creators Dropdown */}
              <div 
                className="relative flex items-center"
                onMouseEnter={() => setShowCreatorsMenu(true)}
                onMouseLeave={() => setShowCreatorsMenu(false)}
              >
                <button 
                  className={`${['academy', 'podcast', 'blog', 'podcast-collab', 'verification', 'community'].includes(currentPage) ? 'text-brand-teal border-brand-teal' : 'text-gray-500 border-transparent'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium hover:text-brand-teal transition-colors h-full`}
                >
                  <span>For Creators</span>
                  <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                
                {showCreatorsMenu && (
                  <div className="absolute top-20 left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <button onClick={() => { onNavigate('academy'); setShowCreatorsMenu(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-brand-teal/10 hover:text-brand-teal transition-all">🎓 Academy</button>
                    <button onClick={() => { onNavigate('podcast-collab'); setShowCreatorsMenu(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-brand-teal/10 hover:text-brand-teal transition-all flex items-center justify-between">
                      <span>🎧 Podcast & Collaborations</span>
                      <span className="bg-brand-teal text-brand-navy text-[7px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shadow-sm">New</span>
                    </button>
                    <button onClick={() => { onNavigate('blog'); setShowCreatorsMenu(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-brand-teal/10 hover:text-brand-teal transition-all">✍️ Blog</button>
                    <button onClick={() => { onNavigate('community'); setShowCreatorsMenu(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-brand-teal/10 hover:text-brand-teal transition-all flex items-center justify-between">
                      <span>💬 Join Community</span>
                      <span className="bg-green-500 text-white text-[7px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shadow-sm">Hot</span>
                    </button>
                    <button onClick={() => { onNavigate('verification'); setShowCreatorsMenu(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-brand-teal/10 hover:text-brand-teal transition-all">🛡️ Get Verified</button>
                  </div>
                )}
              </div>

              {isAdmin && (
                <button 
                  onClick={() => onNavigate('admin-review')}
                  className={`${currentPage === 'admin-review' ? 'border-red-500 text-red-500' : 'border-transparent text-red-400 hover:text-red-500 hover:border-red-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-colors`}
                >
                  Admin Hub
                </button>
              )}
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4 relative">
                <button 
                  onClick={() => onNavigate(getDashboardPath())}
                  className={`px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest transition-all ${currentPage === getDashboardPath() ? 'bg-brand-navy text-white shadow-lg' : (isPartner ? 'bg-gold/10 text-gold-dark hover:bg-gold hover:text-brand-navy' : 'text-gray-600 hover:text-brand-teal')}`}
                >
                  {getDashboardLabel()}
                </button>
                <div 
                  className={`h-10 w-10 rounded-full overflow-hidden border-2 cursor-pointer ${isAdmin ? 'border-red-500' : (isPartner ? 'border-gold' : 'border-brand-teal')}`}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                </div>
                {showUserMenu && (
                  <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                    {!isAdmin && (
                      <button 
                        onClick={() => { onNavigate(getDashboardPath()); setShowUserMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-neutral-light font-bold"
                      >
                        {isPartner ? 'Strategic Hub' : 'My Profile'}
                      </button>
                    )}
                    <button 
                      onClick={() => { onLogout(); setShowUserMenu(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 font-bold"
                    >
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('login')}
                  className="text-brand-teal font-semibold text-sm hover:underline"
                >
                  Log in
                </button>
                <button 
                  onClick={() => onNavigate('register')}
                  className="bg-brand-navy text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-brand-teal transition-all shadow-md active:scale-95"
                >
                  Join Platform
                </button>
              </>
            )}
          </div>
          <div className="flex md:hidden items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-teal p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4 px-4">
            <button onClick={() => { onNavigate('freelancers'); setIsOpen(false); }} className="text-gray-700 font-medium text-left py-2 border-b border-gray-50">Find Talent</button>
            <button onClick={() => { onNavigate('jobs'); setIsOpen(false); }} className="text-gray-700 font-medium text-left py-2 border-b border-gray-50">Find Work</button>
            <button onClick={() => { onNavigate('events'); setIsOpen(false); }} className="text-gray-700 font-medium text-left py-2 border-b border-gray-50">Events</button>
            <button onClick={() => { onNavigate('academy'); setIsOpen(false); }} className="text-gray-700 font-medium text-left py-2 border-b border-gray-50">Academy</button>
            <button onClick={() => { onNavigate('community'); setIsOpen(false); }} className="text-brand-teal font-bold text-left py-2 border-b border-gray-50 flex items-center justify-between">
              <span>💬 Join Community</span>
              <span className="bg-green-500 text-white text-[7px] font-black px-2 py-0.5 rounded-md uppercase">Hot</span>
            </button>
            <button onClick={() => { onNavigate('verification'); setIsOpen(false); }} className="text-gray-700 font-medium text-left py-2 border-b border-gray-50">🛡️ Get Verified</button>
            {isAdmin && <button onClick={() => { onNavigate('admin-review'); setIsOpen(false); }} className="text-red-500 font-bold text-left py-2 border-b border-gray-50">Admin Hub</button>}
            <button onClick={() => { onNavigate('blog'); setIsOpen(false); }} className="text-gray-700 font-medium text-left py-2 border-b border-gray-50">Blog</button>
            <div className="pt-2 flex flex-col space-y-3">
              {user ? (
                <>
                  <button onClick={() => { onNavigate(getDashboardPath()); setIsOpen(false); }} className="w-full text-center text-brand-teal font-bold py-2">{getDashboardLabel()}</button>
                  <button onClick={() => { onLogout(); setIsOpen(false); }} className="w-full bg-red-500 text-white font-bold py-3 rounded-xl">Log out</button>
                </>
              ) : (
                <>
                  <button onClick={() => { onNavigate('login'); setIsOpen(false); }} className="w-full text-center text-brand-teal font-semibold py-2">Log in</button>
                  <button 
                    onClick={() => { onNavigate('register'); setIsOpen(false); }}
                    className="w-full bg-brand-navy text-white font-bold py-3 rounded-xl"
                  >
                    Join Now
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
