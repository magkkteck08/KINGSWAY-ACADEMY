import React, { useState } from 'react';

// --- CONFIGURATION ---
const feeStructure = {
  "KG 1": 50000, "KG 2": 55000, 
  "Nursery 1": 60000, "Nursery 2": 65000,
  "Primary 1": 80000, "Primary 2": 85000, "Primary 3": 90000,
  "JSS 1": 150000, "JSS 2": 155000, "SS 1": 185000, "SS 3": 250000,
};

const Admissions = ({ students, saveData, setPage }) => {
  // Form State
  const [formData, setFormData] = useState({ 
      firstName: '', 
      lastName: '', 
      class: 'JSS 1', 
      gender: 'Male', 
      email: '', 
      phone: '', 
      previousSchool: '', 
      password: '' 
  });
  
  const [loading, setLoading] = useState(false);

  // --- ACTIONS ---

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const id = `APP/26/${Math.floor(100 + Math.random() * 900)}`; // Temp Applicant ID
      const code = `EXAM-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const newStudent = { 
        ...formData, 
        id, 
        status: 'applicant', // Key status
        examCode: code, 
        examDate: 'Sat 15th Nov', 
        isPaid: false, 
        results: {},
        fees: [],
        transactions: []
      };
      
      saveData('students', [...students, newStudent]);
      
      alert(`✅ Application Submitted Successfully!\n\nYour Applicant ID: ${id}\nPlease log in to print your Exam Slip.`);
      setLoading(false);
      setPage('home'); // Redirect to Home
    }, 1500);
  };

  const downloadOfflineForm = () => {
      const link = document.createElement("a");
      link.href = "data:text/plain;charset=utf-8,KINGSWAY ACADEMY ADMISSION FORM 2026\n\nName:__________________\nClass:__________________";
      link.download = "Kingsway_Admission_Form_2026.txt";
      link.click();
  };

  return (
    <div className="animate-fade-in pb-12">
       
       {/* 1. HERO HEADER */}
       <div className="bg-[#1e293b] text-white py-20 px-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
             <span className="text-[#d97706] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Join The Family</span>
             <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Begin Your Journey to <br/>Excellence.</h2>
             <p className="text-slate-300 text-lg font-light leading-relaxed">
                We are looking for students who are curious, creative, and ready to lead. Applications for the 2025/2026 Academic Session are now open.
             </p>
          </div>
       </div>

       {/* 2. THE PROCESS (Visual Steps) */}
       <div className="max-w-6xl mx-auto px-8 -mt-10 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* Step 1 */}
             <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#1e293b] text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">📝</div>
                <h4 className="font-bold text-[#1e293b] mb-2">1. Apply Online</h4>
                <p className="text-sm text-slate-500">Fill the form below or download the offline PDF. Generate your unique Applicant ID.</p>
             </div>
             {/* Step 2 */}
             <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#d97706] text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✍️</div>
                <h4 className="font-bold text-[#1e293b] mb-2">2. Entrance Exam</h4>
                <p className="text-sm text-slate-500">Log in to the portal to print your Exam Slip. Attend the interview at the school hall.</p>
             </div>
             {/* Step 3 */}
             <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#1e293b] text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">🎉</div>
                <h4 className="font-bold text-[#1e293b] mb-2">3. Admission Offer</h4>
                <p className="text-sm text-slate-500">Successful candidates will receive an admission letter and tuition breakdown.</p>
             </div>
          </div>
       </div>

       {/* 3. MAIN CONTENT GRID */}
       <div className="max-w-6xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
             
             {/* LEFT: REQUIREMENTS & INFO */}
             <div>
                <h3 className="text-3xl font-serif text-[#1e293b] mb-6">Entry Requirements</h3>
                <p className="text-slate-500 mb-8 leading-loose">
                   Before applying, please ensure you have the following documents ready for the physical interview stage.
                </p>
                
                <ul className="space-y-4 mb-10">
                   {[
                      "Recent Passport Photograph (2 Copies)",
                      "Copy of Birth Certificate",
                      "Last Academic Report Card",
                      "Medical Fitness Certificate",
                      "Transfer Certificate (For mid-stream admissions)"
                   ].map((req, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">✓</span>
                         <span className="text-slate-700 font-bold">{req}</span>
                      </li>
                   ))}
                </ul>

                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
                   <h4 className="font-bold text-[#1e293b] mb-2">Prefer Paper?</h4>
                   <p className="text-sm text-slate-500 mb-4">You can download the admission form, fill it manually, and submit it at the admin office.</p>
                   <button onClick={downloadOfflineForm} className="bg-white border border-slate-300 text-slate-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-100 transition">
                      ⬇ Download Offline Form
                   </button>
                </div>
             </div>

             {/* RIGHT: THE APPLICATION FORM */}
             <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                <h3 className="text-2xl font-serif text-[#1e293b] mb-6 text-center">New Student Application</h3>
                
                <form onSubmit={handleRegister} className="space-y-5">
                   {/* Name Fields */}
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="text-xs font-bold uppercase text-slate-400 pl-1">First Name</label>
                         <input required className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, firstName: e.target.value})} />
                      </div>
                      <div>
                         <label className="text-xs font-bold uppercase text-slate-400 pl-1">Last Name</label>
                         <input required className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, lastName: e.target.value})} />
                      </div>
                   </div>

                   {/* Class & Gender */}
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="text-xs font-bold uppercase text-slate-400 pl-1">Class Applying For</label>
                         <select className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, class: e.target.value})}>
                            {Object.keys(feeStructure).map(c => <option key={c} value={c}>{c}</option>)}
                         </select>
                      </div>
                      <div>
                         <label className="text-xs font-bold uppercase text-slate-400 pl-1">Gender</label>
                         <select className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, gender: e.target.value})}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                         </select>
                      </div>
                   </div>

                   {/* Previous School */}
                   <div>
                      <label className="text-xs font-bold uppercase text-slate-400 pl-1">Previous School (If any)</label>
                      <input className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" placeholder="e.g. Greenwood Primary" onChange={e => setFormData({...formData, previousSchool: e.target.value})} />
                   </div>

                   {/* Guardian Contacts */}
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="text-xs font-bold uppercase text-slate-400 pl-1">Guardian Email</label>
                         <input required type="email" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, email: e.target.value})} />
                      </div>
                      <div>
                         <label className="text-xs font-bold uppercase text-slate-400 pl-1">Guardian Phone</label>
                         <input required type="tel" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>
                   </div>

                   {/* Password Setup */}
                   <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                      <label className="text-xs font-bold text-orange-800 uppercase block mb-2">Create Portal Password</label>
                      <input required type="password" placeholder="Choose a secure password" className="w-full p-3 bg-white rounded-xl border-none focus:ring-1 focus:ring-[#d97706]" onChange={e => setFormData({...formData, password: e.target.value})} />
                      <p className="text-[10px] text-orange-700 mt-2">You will use this password to check your admission status.</p>
                   </div>

                   <button disabled={loading} className="w-full bg-[#1e293b] text-white py-4 rounded-xl font-serif font-bold text-lg hover:bg-slate-800 transition shadow-lg flex justify-center items-center gap-2">
                      {loading ? "Processing Application..." : "Submit Application"} 
                      {!loading && <span>→</span>}
                   </button>
                </form>
             </div>

          </div>
       </div>

    </div>
  );
};

export default Admissions;