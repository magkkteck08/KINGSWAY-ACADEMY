import React from 'react';

const Footer = ({ setPage }) => {
  return (
    <div className="bg-[#1e293b] text-slate-400 py-16 px-8 md:px-16 mt-auto">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm">
          <div><h4 className="text-white font-serif text-lg mb-4">Kingsway Academy</h4><p className="leading-relaxed opacity-80">Raising a generation of intellectual giants and moral leaders since 1995. Excellence is our habit.</p></div>
          <div><h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Contact</h4><p className="mb-2">12 Education Avenue, GRA, Lagos.</p><p className="mb-2">+234 800 KINGSWAY</p><p>admissions@kingsway.edu.ng</p></div>
          <div><h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Quick Links</h4><ul className="space-y-2"><li className="hover:text-white cursor-pointer" onClick={() => setPage('portal-student')}>Student Portal</li><li className="hover:text-white cursor-pointer" onClick={() => setPage('admissions')}>Apply Now</li><li className="hover:text-white cursor-pointer" onClick={() => setPage('portal-admin')}>Staff Access 🔒</li></ul></div>
       </div>
       <div className="text-center text-xs uppercase tracking-widest mt-16 pt-8 border-t border-slate-700">© 2026 Kingsway Academy. All Rights Reserved.</div>
    </div>
  );
};

export default Footer;