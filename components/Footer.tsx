
import React from 'react';
import { Logo } from './Navbar';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const whatsappUrl = "https://wa.me/260979367054";
  const facebookUrl = "https://www.facebook.com/Officialzambiafreelancers/";
  const twitterUrl = "https://x.com/Zambiafreelance";
  const linkedinUrl = "https://www.linkedin.com/company/zambia-freelancers";

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-brand-teal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6 cursor-pointer" onClick={() => onNavigate?.('home')}>
              <Logo variant="light" size="md" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering Zambia's creator economy by bridging the gap between local talent and global opportunities.
            </p>
            <div className="flex space-x-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-[#25D366] transition-colors cursor-pointer group" title="WhatsApp">
                <span className="sr-only">WhatsApp</span>
                <svg className="w-5 h-5 text-white opacity-50 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-[#1877F2] transition-colors cursor-pointer group" title="Facebook">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5 text-white opacity-50 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-black transition-colors cursor-pointer group" title="X (formerly Twitter)">
                <span className="sr-only">X</span>
                <svg className="w-4 h-4 text-white opacity-50 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z"/>
                </svg>
              </a>
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-[#0077B5] transition-colors cursor-pointer group" title="LinkedIn">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5 text-white opacity-50 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-brand-teal font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li onClick={() => onNavigate?.('about')} className="hover:text-white transition-colors cursor-pointer">About Us</li>
              <li onClick={() => onNavigate?.('blog')} className="hover:text-white transition-colors cursor-pointer">Blog</li>
              <li onClick={() => onNavigate?.('success-stories')} className="hover:text-white transition-colors cursor-pointer">Success Stories</li>
              <li onClick={() => onNavigate?.('partner-signup')} className="hover:text-brand-teal font-bold transition-colors cursor-pointer">Become a Partner</li>
              <li onClick={() => onNavigate?.('careers')} className="hover:text-white transition-colors cursor-pointer font-bold text-brand-teal">Careers</li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-teal font-bold mb-6">For Creators</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li onClick={() => onNavigate?.('jobs')} className="hover:text-white transition-colors cursor-pointer">Find Work</li>
              <li onClick={() => onNavigate?.('academy')} className="hover:text-white transition-colors cursor-pointer font-bold text-brand-teal">Freelancer Academy</li>
              <li onClick={() => onNavigate?.('podcast')} className="hover:text-white transition-colors cursor-pointer font-bold text-brand-teal">Zambia Freelancers Podcast</li>
              <li onClick={() => onNavigate?.('verification')} className="hover:text-white transition-colors cursor-pointer">Get Verified</li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-teal font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>Lusaka, Zambia</li>
              <li>info@zambiafreelancers.com</li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-teal transition-colors flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  +260 979367054
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p>© 2024 Zambia Freelancers. Built for the future of work.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span onClick={() => onNavigate?.('data-protection')} className="hover:text-white transition-colors cursor-pointer">Data Protection (Act No. 4 of 2021)</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
