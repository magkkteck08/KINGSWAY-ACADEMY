import React from 'react';

const Home = ({ setPage }) => {
  
  const downloadProspectus = () => {
    const link = document.createElement("a");
    link.href = "data:text/plain;charset=utf-8,KINGSWAY ACADEMY PROSPECTUS 2026";
    link.download = "Kingsway_Prospectus_2026.txt";
    link.click();
  };

  return (
    <div className="animate-fade-in w-full">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[85vh] flex items-center justify-center text-center px-4 overflow-hidden bg-[#1e293b]">
         <div className="absolute inset-0 opacity-40">
            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000" className="w-full h-full object-cover animate-pulse-slow" alt="Kingsway Campus" />
         </div>
         <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] via-transparent to-black/60"></div>
         
         <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-block px-4 py-1 border border-[#d97706]/50 rounded-full bg-[#1e293b]/50 backdrop-blur-md mb-6">
               <span className="text-[#d97706] text-xs font-bold uppercase tracking-[0.3em]">Admissions Open for 2025/2026</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
               Molding <span className="italic text-[#d97706]">Giants</span><br/> For The Future.
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
               A sanctuary of academic brilliance and moral discipline. We don't just teach students; we raise leaders who will define the next century.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
               <button onClick={() => setPage('admissions')} className="bg-[#d97706] text-white px-10 py-4 rounded-full font-serif font-bold text-lg hover:bg-white hover:text-[#1e293b] transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">Apply Now</button>
               <button onClick={() => setPage('explore')} className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-10 py-4 rounded-full font-serif font-bold text-lg hover:bg-white hover:text-[#1e293b] transition duration-300">Explore Campus</button>
            </div>
         </div>
      </div>

      {/* 2. STATS STRIP */}
      <div className="bg-[#1e293b] border-t border-white/10 relative z-20 -mt-2">
         <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 text-center py-12">
            <div className="p-4 group cursor-pointer hover:bg-white/5 transition"><h3 className="text-4xl font-serif text-white mb-1 group-hover:text-[#d97706] transition">100%</h3><p className="text-xs uppercase tracking-widest text-slate-400">Success Rate</p></div>
            <div className="p-4 group cursor-pointer hover:bg-white/5 transition"><h3 className="text-4xl font-serif text-white mb-1 group-hover:text-[#d97706] transition">30+</h3><p className="text-xs uppercase tracking-widest text-slate-400">Years of Excellence</p></div>
            <div className="p-4 group cursor-pointer hover:bg-white/5 transition"><h3 className="text-4xl font-serif text-white mb-1 group-hover:text-[#d97706] transition">5k+</h3><p className="text-xs uppercase tracking-widest text-slate-400">Distinguished Alumni</p></div>
            <div className="p-4 group cursor-pointer hover:bg-white/5 transition"><h3 className="text-4xl font-serif text-white mb-1 group-hover:text-[#d97706] transition">Top 10</h3><p className="text-xs uppercase tracking-widest text-slate-400">Ranked in Lagos</p></div>
         </div>
      </div>

      {/* 3. THE KINGSWAY DIFFERENCE (5 BOXES: 3 UP, 2 DOWN) */}
      <div className="bg-slate-50 py-24 px-8 md:px-16">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#1e293b] mb-4">Our Core Pillars</h2>
            <div className="w-24 h-1 bg-[#d97706] mx-auto"></div>
         </div>
         
         {/* THE GRID SYSTEM */}
         <div className="grid grid-cols-1 md:grid-cols-6 gap-6 max-w-7xl mx-auto">
            
            {/* --- TOP ROW (3 Boxes) --- */}
            
            {/* Box 1 (Spans 2 columns) */}
            <div className="md:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 border-t-4 border-[#1e293b]">
               <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl mb-6 text-[#1e293b]">🇬🇧</div>
               <h3 className="text-xl font-serif text-[#1e293b] mb-3">British Curriculum</h3>
               <p className="text-slate-500 text-sm leading-relaxed">
                  We blend Nigerian and British Cambridge curriculums (IGCSE), ensuring global university admission opportunities.
               </p>
            </div>

            {/* Box 2 (Spans 2 columns - Special Style) */}
            <div className="md:col-span-2 bg-[#1e293b] text-white p-8 rounded-[2rem] shadow-xl hover:shadow-2xl transition duration-500 hover:-translate-y-2 border-t-4 border-[#d97706] relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl">🏰</div>
               <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-6 relative z-10">🏠</div>
               <h3 className="text-xl font-serif mb-3 relative z-10">Luxury Boarding</h3>
               <p className="text-slate-300 text-sm leading-relaxed relative z-10">
                  A home away from home. Fully air-conditioned rooms, 24/7 power, and dedicated pastoral care for every child.
               </p>
            </div>

            {/* Box 3 (Spans 2 columns) */}
            <div className="md:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 border-t-4 border-[#1e293b]">
               <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl mb-6 text-[#1e293b]">🤖</div>
               <h3 className="text-xl font-serif text-[#1e293b] mb-3">STEM & Robotics</h3>
               <p className="text-slate-500 text-sm leading-relaxed">
                  Future-ready learning. Coding, Python, and AI fundamentals are compulsory subjects from JSS 1.
               </p>
            </div>

            {/* --- BOTTOM ROW (2 Boxes - Spanning 3 cols each to fill width) --- */}

            {/* Box 4 (Spans 3 columns) */}
            <div className="md:col-span-3 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 border-t-4 border-[#d97706] flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6">
               <div className="w-16 h-16 bg-orange-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-3xl text-[#d97706]">🎨</div>
               <div>
                  <h3 className="text-xl font-serif text-[#1e293b] mb-2">Creative Arts & Music</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                     We nurture the soul. Our Music and Drama departments are world-class, producing annual theatrical masterpieces and training students in diverse instruments.
                  </p>
               </div>
            </div>

            {/* Box 5 (Spans 3 columns) */}
            <div className="md:col-span-3 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 border-t-4 border-[#d97706] flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6">
               <div className="w-16 h-16 bg-orange-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-3xl text-[#d97706]">⚖️</div>
               <div>
                  <h3 className="text-xl font-serif text-[#1e293b] mb-2">Moral Leadership</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                     Education without character is void. We instill integrity, resilience, and civic responsibility, raising the ethical leaders of tomorrow.
                  </p>
               </div>
            </div>

         </div>
      </div>

      {/* 4. PRINCIPAL'S WELCOME */}
      <div className="bg-white py-24 px-8 md:px-16">
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2 relative">
               <div className="absolute -inset-4 border-2 border-[#d97706] rounded-[2rem] translate-x-4 translate-y-4"></div>
               <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800" className="w-full h-auto rounded-[2rem] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition duration-700" alt="Principal" />
            </div>
            <div className="md:w-1/2">
               <span className="text-[#d97706] font-bold uppercase tracking-widest text-xs mb-2 block">From the Principal's Desk</span>
               <h2 className="text-4xl md:text-5xl font-serif text-[#1e293b] mb-8 leading-tight">"Character is the true aim of education."</h2>
               <p className="text-slate-600 text-lg leading-loose mb-8 font-light">
                  Welcome to Kingsway Academy. We believe that intelligence without character is a failure. Our duty is not just to teach subjects, but to build resilience, integrity, and leadership. We are raising the giants who will define the next century.
               </p>
               <div>
                  <h4 className="text-2xl font-serif text-[#1e293b]">Dr. Anthony Johnson</h4>
                  <p className="text-sm text-slate-400 uppercase tracking-widest">Principal & Director</p>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" className="h-12 mt-4 opacity-50" alt="Signature" />
               </div>
            </div>
         </div>
      </div>

      {/* 5. EVENTS TICKER */}
      <div className="bg-[#1e293b] py-20 px-8">
         <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
               <div><h2 className="text-4xl font-serif text-white">School Calendar</h2><p className="text-slate-400 mt-2">Don't miss a beat. Keep up with campus life.</p></div>
               <button onClick={() => setPage('contact')} className="text-[#d97706] font-bold uppercase text-xs tracking-widest mt-4 md:mt-0 hover:text-white transition">View Full Calendar →</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[ { d: "15", m: "OCT", title: "Entrance Examination", desc: "Batch A Entrance exams for JSS 1 candidates." }, { d: "24", m: "OCT", title: "Mid-Term Break", desc: "School closes for the mid-term break." }, { d: "05", m: "DEC", title: "Christmas Carol", desc: "Annual carols and drama night at the main hall." } ].map((ev, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition cursor-pointer group">
                     <div className="flex items-start gap-4">
                        <div className="bg-[#d97706] text-white p-3 rounded-xl text-center min-w-[60px]"><span className="block text-2xl font-bold">{ev.d}</span><span className="block text-[10px] font-bold uppercase">{ev.m}</span></div>
                        <div><h4 className="text-xl font-serif text-white group-hover:text-[#d97706] transition">{ev.title}</h4><p className="text-sm text-slate-400 mt-2 leading-relaxed">{ev.desc}</p></div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="bg-[#d97706] py-24 text-center px-4">
         <h2 className="text-4xl font-serif text-[#1e293b] mb-6">Ready to Join the Elite?</h2>
         <p className="text-[#1e293b]/80 text-lg max-w-2xl mx-auto mb-10 font-medium">Secure your child's future today. Admissions for the 2026 academic session are strictly by merit.</p>
         <div className="flex justify-center gap-4">
            <button onClick={() => setPage('admissions')} className="bg-[#1e293b] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition shadow-xl">Begin Registration</button>
            <button onClick={downloadProspectus} className="bg-white text-[#1e293b] px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition shadow-xl">Download Prospectus</button>
         </div>
      </div>

    </div>
  );
};

export default Home;