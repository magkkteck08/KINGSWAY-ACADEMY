import React, { useState } from 'react';

const Contact = ({ messages, saveData }) => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: 'General Enquiry', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network delay for realism
    setTimeout(() => {
      const newMsg = { ...contactForm, id: Date.now(), date: new Date().toLocaleDateString() };
      saveData('messages', [newMsg, ...messages]);
      alert("✅ Message Sent! The Administrative Office will contact you within 24 hours.");
      setContactForm({ name: '', email: '', subject: 'General Enquiry', message: '' });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in pb-12">
       
       {/* 1. HERO HEADER */}
       <div className="bg-[#1e293b] text-white py-20 px-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10">
             <h2 className="text-5xl font-serif mb-4">Get in Touch</h2>
             <p className="text-slate-300 text-lg max-w-xl mx-auto">
                Whether you are looking for admissions info or just want to visit our campus, we are here to help.
             </p>
          </div>
       </div>

       {/* 2. MAIN CONTENT GRID */}
       <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             
             {/* LEFT: CONTACT INFO CARDS */}
             <div className="md:col-span-1 space-y-6">
                
                {/* Address Card */}
                <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#d97706] hover:-translate-y-2 transition duration-500">
                   <div className="w-12 h-12 bg-[#1e293b] text-white rounded-full flex items-center justify-center text-xl mb-4">📍</div>
                   <h4 className="font-bold text-[#1e293b] text-lg mb-2">Campus Location</h4>
                   <p className="text-slate-500 text-sm leading-relaxed">
                      12 Education Avenue,<br/>
                      Government Reserved Area (GRA),<br/>
                      Lagos State, Nigeria.
                   </p>
                </div>

                {/* Direct Lines */}
                <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#1e293b] hover:-translate-y-2 transition duration-500">
                   <div className="w-12 h-12 bg-[#d97706] text-white rounded-full flex items-center justify-center text-xl mb-4">📞</div>
                   <h4 className="font-bold text-[#1e293b] text-lg mb-4">Direct Lines</h4>
                   <div className="space-y-3">
                      <div>
                         <p className="text-xs uppercase text-slate-400 font-bold tracking-widest">Admissions</p>
                         <p className="text-[#1e293b] font-bold">+234 800 KINGSWAY</p>
                      </div>
                      <div>
                         <p className="text-xs uppercase text-slate-400 font-bold tracking-widest">Bursary</p>
                         <p className="text-[#1e293b] font-bold">+234 800 FINANCE</p>
                      </div>
                      <div>
                         <p className="text-xs uppercase text-slate-400 font-bold tracking-widest">Email</p>
                         <p className="text-[#1e293b] underline">info@kingsway.edu.ng</p>
                      </div>
                   </div>
                </div>

                {/* Office Hours */}
                <div className="bg-[#1e293b] text-white p-8 rounded-3xl shadow-lg">
                   <h4 className="font-bold text-[#d97706] text-lg mb-4">Office Hours</h4>
                   <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex justify-between"><span>Mon - Fri:</span> <span className="font-bold text-white">7:30 AM - 4:00 PM</span></li>
                      <li className="flex justify-between"><span>Saturday:</span> <span className="font-bold text-white">10:00 AM - 2:00 PM</span></li>
                      <li className="flex justify-between"><span>Sunday:</span> <span className="text-[#d97706]">Closed</span></li>
                   </ul>
                </div>

             </div>

             {/* RIGHT: THE FORM */}
             <div className="md:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100">
                <h3 className="text-3xl font-serif text-[#1e293b] mb-2">Send a Message</h3>
                <p className="text-slate-500 mb-8">Our administrative team usually responds within 24 hours.</p>
                
                <form onSubmit={handleSendMessage} className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase text-slate-400">Full Name</label>
                         <input required className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#d97706] transition outline-none" onChange={e => setContactForm({...contactForm, name: e.target.value})} value={contactForm.name} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase text-slate-400">Email Address</label>
                         <input required type="email" className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#d97706] transition outline-none" onChange={e => setContactForm({...contactForm, email: e.target.value})} value={contactForm.email} />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Department / Subject</label>
                      <select className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#d97706] transition outline-none" onChange={e => setContactForm({...contactForm, subject: e.target.value})} value={contactForm.subject}>
                         <option>General Enquiry</option>
                         <option>Admissions & Entrance Exam</option>
                         <option>Tuition & Finance</option>
                         <option>Report to Principal</option>
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Your Message</label>
                      <textarea required rows="5" className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#d97706] transition outline-none resize-none" onChange={e => setContactForm({...contactForm, message: e.target.value})} value={contactForm.message}></textarea>
                   </div>

                   <button disabled={loading} className="w-full bg-[#1e293b] text-white py-5 rounded-xl font-bold uppercase tracking-widest hover:bg-[#d97706] transition duration-300 shadow-xl">
                      {loading ? "Sending Message..." : "Submit Enquiry"}
                   </button>
                </form>
             </div>

          </div>
       </div>

       {/* 3. GOOGLE MAP (Full Width Embed) */}
       <div className="mt-20 px-4 md:px-8">
          <div className="w-full h-96 rounded-[2rem] overflow-hidden shadow-inner border-4 border-white">
             {/* This iframe points to GRA Ikeja as a placeholder for the school */}
             <iframe 
               title="School Location"
               width="100%" 
               height="100%" 
               style={{border:0}} 
               loading="lazy" 
               allowFullScreen 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.432643279326!2d3.353681474235282!3d6.593012993400732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b923e329065e3%3A0xb3284090f7a63a8!2sGRA%2C%20Ikeja%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng">
             </iframe>
          </div>
       </div>

    </div>
  );
};

export default Contact;