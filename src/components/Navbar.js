import React from 'react';

const Navbar = ({ page, setPage }) => {
  return (
    <div className="w-full px-8 py-6 flex justify-between items-center bg-white/95 backdrop-blur-sm z-30 sticky top-0 border-b border-slate-100">
       <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage('home')}>
          <div className="w-10 h-10 bg-[#1e293b] text-white rounded-full flex items-center justify-center font-serif text-xl border-2 border-[#d97706]">K</div>
          <div><h1 className="font-serif text-xl tracking-wide text-[#1e293b]">Kingsway</h1></div>
       </div>
       <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-slate-400">
          {['Home', 'Admissions', 'Explore', 'Contact'].map(item => (
             <button key={item} onClick={() => setPage(item.toLowerCase())} className={`hover:text-[#1e293b] transition-colors ${page === item.toLowerCase() ? 'text-[#1e293b] border-b-2 border-[#1e293b]' : ''}`}>
                {item}
             </button>
          ))}
          <button onClick={() => setPage('portal-student')} className="bg-[#1e293b] text-white px-5 py-2 rounded-full hover:bg-slate-700 transition shadow-lg">Portal</button>
       </div>
    </div>
  );
};

export default Navbar;