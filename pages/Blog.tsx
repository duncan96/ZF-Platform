
import React, { useState } from 'react';
import { MOCK_BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';

interface BlogProps {
  onNavigate: (page: string) => void;
}

const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Engineering', 'Design', 'Trends', 'Business', 'Freelancing'];

  const featuredPost = MOCK_BLOG_POSTS[0];
  const regularPosts = MOCK_BLOG_POSTS.slice(1);

  const filteredPosts = selectedCategory === 'All' 
    ? MOCK_BLOG_POSTS 
    : MOCK_BLOG_POSTS.filter(post => post.category === selectedCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Blog Header & Categories */}
      <section className="pt-20 pb-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="text-brand-teal font-black text-xs uppercase tracking-[0.4em] mb-4 block">Zambia Freelancers Insights</span>
              <h1 className="text-5xl md:text-7xl font-display font-black text-brand-navy leading-tight">
                Insights for the <span className="text-brand-teal italic">Modern</span> Creator.
              </h1>
            </div>
            <div className="hidden md:block">
              <div className="relative group w-64">
                 <input 
                  type="text" 
                  placeholder="Search articles..." 
                  className="w-full pl-10 pr-4 py-3 bg-neutral-light border border-gray-100 rounded-xl outline-none focus:ring-2 ring-brand-teal/20 transition-all text-sm"
                 />
                 <svg className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-8 overflow-x-auto pb-4 scrollbar-hide border-b border-gray-50">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap pb-4 text-sm font-bold transition-all relative ${selectedCategory === cat ? 'text-brand-navy' : 'text-gray-400 hover:text-brand-navy'}`}
              >
                {cat}
                {selectedCategory === cat && <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-teal rounded-full"></div>}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post - Hero */}
      {selectedCategory === 'All' && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="group cursor-pointer">
               <div className="flex flex-col lg:flex-row gap-12 items-center">
                  <div className="flex-1 w-full relative">
                    <div className="aspect-[16/9] rounded-[3rem] overflow-hidden shadow-2xl relative">
                       <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                       <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-all"></div>
                    </div>
                    <div className="absolute -top-6 -left-6 bg-brand-teal text-brand-navy px-6 py-2 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">
                       Featured Story
                    </div>
                  </div>
                  <div className="flex-1 space-y-6">
                    <span className="text-brand-teal font-black text-xs uppercase tracking-[0.3em]">{featuredPost.category}</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-brand-navy leading-tight group-hover:text-brand-teal transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-500 text-lg leading-relaxed font-light">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center space-x-4 pt-4">
                       <div className="w-12 h-12 bg-neutral-light rounded-full border border-gray-100 flex items-center justify-center font-bold text-brand-navy text-sm">
                          {featuredPost.author.charAt(0)}
                       </div>
                       <div>
                         <p className="font-bold text-brand-navy text-sm">{featuredPost.author}</p>
                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{featuredPost.authorTitle} • {featuredPost.readTime}</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>
      )}

      {/* Regular Grid Section */}
      <section className="py-20 bg-neutral-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {(selectedCategory === 'All' ? regularPosts : filteredPosts).map((post) => (
              <div key={post.id} className="group cursor-pointer flex flex-col h-full bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500">
                 <div className="aspect-[16/10] overflow-hidden relative">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 </div>
                 <div className="p-8 flex flex-col flex-1">
                    <span className="text-brand-teal font-black text-[10px] uppercase tracking-widest mb-4">{post.category}</span>
                    <h3 className="text-2xl font-display font-black text-brand-navy mb-4 leading-tight group-hover:text-brand-teal transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                       <div className="flex items-center space-x-3">
                         <div className="w-8 h-8 bg-brand-navy rounded-full flex items-center justify-center text-brand-teal text-[10px] font-bold">
                           {post.author.charAt(0)}
                         </div>
                         <p className="text-[10px] font-bold text-brand-navy uppercase tracking-widest">{post.author}</p>
                       </div>
                       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{post.readTime}</span>
                    </div>
                 </div>
              </div>
            ))}
          </div>

          {/* Academy CTA Block */}
          <div className="mt-24 bg-brand-navy p-12 md:p-20 rounded-[4rem] text-center relative overflow-hidden shadow-2xl">
             <div className="relative z-10">
                <h3 className="text-3xl md:text-5xl font-display font-black text-white mb-6">New to Freelancing?</h3>
                <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto font-light">Visit our Academy for structured learning paths designed for the Zambian market.</p>
                <button 
                  onClick={() => onNavigate('academy')}
                  className="bg-brand-teal text-brand-navy px-12 py-5 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-xl active:scale-95"
                >
                  Explore Freelancer Academy
                </button>
             </div>
             <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl"></div>
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="py-32 text-center">
               <span className="text-6xl mb-6 block">📚</span>
               <h3 className="text-2xl font-bold text-brand-navy">No articles found in this category.</h3>
               <button onClick={() => setSelectedCategory('All')} className="mt-4 text-brand-teal font-bold hover:underline">View all posts</button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="w-full h-full bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-brand-teal via-transparent to-transparent"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-black mb-8 leading-tight">Get the <span className="text-brand-teal italic">Insights</span> First.</h2>
           <p className="text-gray-400 text-xl mb-12 max-w-xl mx-auto font-light leading-relaxed">Join 5,000+ Zambian professionals receiving weekly deep-dives into the future of work.</p>
           
           <div className="max-w-md mx-auto relative">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full px-8 py-5 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:ring-4 ring-brand-teal/20 transition-all"
              />
              <button className="mt-4 md:mt-0 md:absolute md:right-2 md:top-2 bg-brand-teal text-brand-navy px-8 py-3 rounded-xl font-bold hover:bg-white transition-all shadow-xl">
                Subscribe
              </button>
           </div>
           <p className="mt-6 text-[10px] text-gray-500 font-bold uppercase tracking-widest">No spam. Only high-value Zambian tech insights.</p>
        </div>
      </section>
    </div>
  );
};

export default Blog;
