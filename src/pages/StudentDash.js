import React, { useState } from 'react';

// --- CONFIGURATION ---
const feeStructure = {
  "KG 1": 50000, "KG 2": 55000, 
  "Nursery 1": 60000, "Nursery 2": 65000,
  "Primary 1": 80000, "Primary 2": 85000, "Primary 3": 90000,
  "JSS 1": 150000, "JSS 2": 155000, "SS 1": 185000, "SS 3": 250000,
};

const StudentDash = ({ user, setPage, updateStudent, timetable, notices }) => {
  
  // --- STATE MANAGEMENT ---
  const [activeTab, setActiveTab] = useState('overview'); 
  const [selectedTerm, setSelectedTerm] = useState("1st Term");
  const [photoPreview, setPhotoPreview] = useState(null);
  const [newPass, setNewPass] = useState('');
  
  // Safety Check
  if (!user) return null;

  // --- ACTIONS ---

  // 1. PRINT FUNCTION
  const handlePrint = () => {
    window.print();
  };

  // 2. EXAM FILTER
  // Show exams for "All" classes OR specifically for this student's class
  const myExams = timetable.filter(t => t.targetClass === 'All' || t.targetClass === user.class);
  const nextExam = myExams.length > 0 ? myExams[0] : null;

  // 3. RESULTS LOGIC
  const currentResults = user.results && user.results[selectedTerm] ? user.results[selectedTerm] : [];

  // 4. FINANCE LOGIC (Reading Real Data)
  const myFees = user.fees || []; 
  const myTransactions = user.transactions || [];

  // Calculate Totals dynamically
  const totalFeesAssigned = myFees.reduce((acc, curr) => acc + curr.amount, 0);
  const totalFeesPaid = myFees.reduce((acc, curr) => acc + curr.paid, 0);
  const totalBalance = totalFeesAssigned - totalFeesPaid;
  
  // Determine Status Text
  let paymentStatus = "Unpaid";
  let statusColor = "bg-red-500 text-white";

  if (totalBalance <= 0 && totalFeesAssigned > 0) {
      paymentStatus = "Fully Cleared";
      statusColor = "bg-green-500 text-white";
  } else if (totalFeesPaid > 0) {
      paymentStatus = "Partially Paid";
      statusColor = "bg-yellow-500 text-white";
  }

  // 5. PHOTO UPLOAD PREVIEW
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 6. PASSWORD CHANGE
  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPass.length < 4) { 
        alert("Password must be at least 4 characters!"); 
        return; 
    }
    updateStudent({ ...user, password: newPass });
    alert("✅ Password Updated Successfully!");
    setNewPass('');
  };

  // 7. CGPA CALCULATION (Visual Estimate)
  const calculateCGPA = () => {
      if (currentResults.length === 0) return "0.00";
      let points = 0;
      currentResults.forEach(r => {
          if (r.grade === 'A') points += 5;
          else if (r.grade === 'B') points += 4;
          else if (r.grade === 'C') points += 3;
          else points += 1;
      });
      return (points / currentResults.length).toFixed(2);
  };

  return (
    <div className="px-6 md:px-12 py-10 animate-fade-in bg-slate-50 min-h-full print-area">
       
       {/* --- HEADER --- */}
       <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4 no-print">
          <div>
             <h2 className="text-3xl font-serif text-[#1e293b]">Student Portal</h2>
             <p className="text-slate-500">Welcome back, {user.firstName}</p>
          </div>
          <button 
            onClick={() => setPage('home')} 
            className="bg-white border border-red-100 text-red-500 px-4 py-2 rounded-full text-xs font-bold hover:bg-red-50 transition shadow-sm"
          >
            LOGOUT
          </button>
       </div>

       {/* --- VIEW SWITCHER: APPLICANT vs STUDENT --- */}
       
       {user.status === 'applicant' ? (
          
          /* === APPLICANT VIEW === */
          <div className="bg-yellow-50 border border-yellow-200 p-8 rounded-3xl text-center">
             <h3 className="text-2xl font-serif text-[#d97706] mb-4">Application Pending</h3>
             <p className="text-slate-600 mb-6">
                Your admission is currently under review. Please print your examination slip below.
             </p>
             
             {/* Printable Slip */}
             <div className="inline-block bg-white p-10 rounded-2xl shadow-sm border border-slate-100 print-only text-left w-full max-w-md mx-auto">
                <div className="border-b border-slate-100 pb-4 mb-6 flex justify-between items-center">
                    <div>
                        <h1 className="font-serif text-xl text-[#1e293b]">KINGSWAY ACADEMY</h1>
                        <p className="text-xs uppercase tracking-widest text-slate-400">Entrance Exam Slip</p>
                    </div>
                    <div className="w-10 h-10 bg-[#1e293b] text-white rounded-full flex items-center justify-center font-serif">K</div>
                </div>
                
                <div className="space-y-4 mb-8">
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Candidate Name:</span>
                        <span className="font-bold text-[#1e293b]">{user.lastName}, {user.firstName}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Class Applied:</span>
                        <span className="font-bold text-[#1e293b]">{user.class}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Exam Date:</span>
                        <span className="font-bold text-[#1e293b]">{user.examDate || "Sat 15th Nov"}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Venue:</span>
                        <span className="font-bold text-[#1e293b]">Hall B, Main Block</span>
                    </div>
                </div>

                <div className="bg-slate-100 p-6 rounded-xl text-center border-2 border-dashed border-slate-200">
                    <p className="text-xs text-slate-500 mb-2 uppercase tracking-widest">Exam Reference Code</p>
                    <h4 className="text-4xl font-mono font-bold text-[#1e293b] tracking-wider">{user.examCode}</h4>
                </div>
                
                <div className="mt-8 text-center">
                    <button 
                        onClick={handlePrint} 
                        className="text-[#d97706] text-xs font-bold uppercase underline no-print hover:text-[#1e293b]"
                    >
                        🖨️ Print Slip Now
                    </button>
                </div>
             </div>
          </div>

       ) : (
          
          /* === FULL STUDENT DASHBOARD === */
          <>
             {/* NAVIGATION TABS */}
             <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-slate-200 no-print">
                {['overview', 'exams', 'results', 'finance', 'settings'].map(tab => (
                   <button 
                     key={tab} 
                     onClick={() => setActiveTab(tab)} 
                     className={`px-6 py-3 text-xs font-bold uppercase transition whitespace-nowrap border-b-2 ${activeTab === tab ? 'border-[#1e293b] text-[#1e293b]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                   >
                     {tab}
                   </button>
                ))}
             </div>

             {/* --- TAB 1: OVERVIEW --- */}
             {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   
                   {/* Profile Widget */}
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
                      <div className="flex items-center gap-4 mb-6 relative z-10">
                         <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-3xl overflow-hidden border-2 border-[#1e293b]">
                            {photoPreview ? (
                                <img src={photoPreview} className="w-full h-full object-cover" alt="Profile" />
                            ) : (
                                "🎓"
                            )}
                         </div>
                         <div>
                            <h3 className="font-bold text-[#1e293b]">{user.firstName} {user.lastName}</h3>
                            <p className="text-xs text-slate-500 font-mono">{user.id}</p>
                         </div>
                      </div>
                      <div className="space-y-3 relative z-10">
                         <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                            <span className="text-slate-400">Class</span> 
                            <span className="font-bold text-slate-700">{user.class}</span>
                         </div>
                         <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                            <span className="text-slate-400">Session</span> 
                            <span className="font-bold text-slate-700">2025/2026</span>
                         </div>
                         <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                            <span className="text-slate-400">Status</span> 
                            <span className="font-bold text-green-600 uppercase">{user.status}</span>
                         </div>
                      </div>
                   </div>
                   
                   {/* Notice / Exam Widget */}
                   <div className="bg-[#1e293b] text-white p-6 rounded-3xl shadow-lg md:col-span-2 relative overflow-hidden flex flex-col justify-center">
                      <div className="relative z-10">
                          {nextExam ? (
                              <>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                    <p className="text-xs uppercase tracking-widest text-slate-300 font-bold">Upcoming Examination</p>
                                </div>
                                <h3 className="text-3xl font-serif mb-2">{nextExam.course}</h3>
                                <div className="flex gap-4 text-sm text-slate-300">
                                    <span className="flex items-center gap-1">🗓 {nextExam.date}</span>
                                    <span className="flex items-center gap-1">⏰ {nextExam.time}</span>
                                    <span className="flex items-center gap-1">📍 {nextExam.venue}</span>
                                </div>
                              </>
                          ) : (
                              /* NOTICE BOARD LOGIC */
                              <>
                                <h3 className="font-serif text-xl mb-3">Notice Board</h3>
                                <div className="h-28 overflow-y-auto custom-scrollbar space-y-3">
                                   {notices && notices.length > 0 ? (
                                      notices.map(n => (
                                         <div key={n.id} className="border-l-2 border-[#d97706] pl-3">
                                            <p className="text-[10px] text-[#d97706] font-bold mb-1">{n.date}</p>
                                            <h5 className="font-bold text-sm mb-1">{n.title}</h5>
                                            <p className="text-xs opacity-80 leading-relaxed line-clamp-2">{n.content}</p>
                                         </div>
                                      ))
                                   ) : (
                                      <p className="opacity-70 text-sm italic">No notices at the moment.</p>
                                   )}
                                </div>
                              </>
                          )}
                      </div>
                   </div>

                   {/* GPA Widget */}
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                      <h3 className="font-bold text-[#1e293b] mb-4">Current GPA</h3>
                      <div className="flex items-end gap-2">
                         <span className="text-5xl font-serif text-[#1e293b]">{calculateCGPA()}</span>
                         <span className="text-slate-400 mb-1">/ 5.0</span>
                      </div>
                      <p className="text-xs text-green-600 font-bold mt-2">
                        {calculateCGPA() > 4 ? "Excellent Result" : "Good Standing"}
                      </p>
                   </div>
                </div>
             )}

             {/* --- TAB 2: EXAMS (Printable) --- */}
             {activeTab === 'exams' && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 print-only">
                   <div className="flex justify-between items-center mb-6">
                      <div>
                          <h3 className="text-2xl font-serif text-[#1e293b]">Exam Schedule</h3>
                          <p className="text-sm text-slate-500">Official Timetable for {user.class}</p>
                      </div>
                      <button 
                        onClick={handlePrint} 
                        className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-200 no-print flex items-center gap-2"
                      >
                        <span>🖨️</span> Download PDF
                      </button>
                   </div>
                   
                   <div className="space-y-4">
                      {myExams.length === 0 && (
                          <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-xl">
                              <p className="text-slate-400">No exams scheduled for your class yet.</p>
                          </div>
                      )}

                      {myExams.map((exam, i) => (
                         <div key={i} className="flex justify-between items-center p-4 border border-slate-100 rounded-2xl hover:border-[#1e293b] transition group">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-200 group-hover:bg-[#1e293b] group-hover:text-white transition">
                                    <span className="text-[10px] font-bold uppercase">DAY</span>
                                    <span className="text-xl font-bold">{i + 1}</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1e293b] text-lg">{exam.course}</h4>
                                    <p className="text-sm text-slate-500">{exam.date} • {exam.time}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-bold text-slate-600 block mb-1">
                                    {exam.venue}
                                </span>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
             )}

             {/* --- TAB 3: RESULTS (Printable) --- */}
             {activeTab === 'results' && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 print-only">
                   
                   {/* Toolbar */}
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                      <h3 className="text-2xl font-serif text-[#1e293b]">Academic Transcript</h3>
                      <div className="flex gap-4 no-print">
                         <select 
                            className="p-2 bg-slate-50 rounded-lg font-bold border border-slate-200 text-sm" 
                            value={selectedTerm} 
                            onChange={(e) => setSelectedTerm(e.target.value)}
                         >
                            <option>1st Term</option>
                            <option>2nd Term</option>
                            <option>3rd Term</option>
                         </select>
                         <button 
                            onClick={handlePrint} 
                            className="text-[#d97706] text-xs font-bold uppercase underline hover:text-[#1e293b]"
                         >
                            Print Result
                         </button>
                      </div>
                   </div>

                   {/* Header */}
                   <div className="mb-6 pb-6 border-b border-slate-100 flex justify-between items-end">
                      <div>
                          <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">Student Name</p>
                          <h4 className="text-xl font-bold text-[#1e293b]">{user.lastName}, {user.firstName}</h4>
                          <p className="text-sm text-slate-500 mt-1">{user.id}</p>
                      </div>
                      <div className="text-right">
                          <p className="text-sm text-slate-500">Class: <strong className="text-[#1e293b]">{user.class}</strong></p>
                          <p className="text-sm text-slate-500">Session: <strong className="text-[#1e293b]">2025/2026</strong></p>
                          <p className="text-sm text-slate-500">Term: <strong className="text-[#1e293b]">{selectedTerm}</strong></p>
                      </div>
                   </div>

                   {/* Table */}
                   {currentResults.length === 0 ? (
                      <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                          <p className="text-slate-400 italic">No results have been uploaded for {selectedTerm} yet.</p>
                          <p className="text-xs text-slate-300 mt-2">Results are typically released 2 weeks after exams.</p>
                      </div>
                   ) : (
                      <table className="w-full text-left">
                         <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                               <th className="p-4 rounded-l-xl">Code</th>
                               <th className="p-4">Subject Title</th>
                               <th className="p-4">C.A (30)</th>
                               <th className="p-4">Exam (70)</th>
                               <th className="p-4">Total (100)</th>
                               <th className="p-4 rounded-r-xl">Grade</th>
                            </tr>
                         </thead>
                         <tbody className="text-sm">
                            {currentResults.map((row, i) => (
                               <tr key={i} className="border-b last:border-0 hover:bg-slate-50 transition">
                                  <td className="p-4 font-mono text-slate-500">{row.code}</td>
                                  <td className="p-4 font-bold text-[#1e293b]">{row.subject}</td>
                                  <td className="p-4 text-slate-600">{row.ca}</td>
                                  <td className="p-4 text-slate-600">{row.exam}</td>
                                  <td className="p-4 font-bold">{row.total}</td>
                                  <td className={`p-4 font-bold ${
                                      row.grade === 'A' ? 'text-green-600' : 
                                      row.grade === 'B' ? 'text-blue-600' :
                                      row.grade === 'F' ? 'text-red-500' : 'text-[#d97706]'
                                  }`}>
                                    {row.grade}
                                  </td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   )}

                   {/* Footer */}
                   {currentResults.length > 0 && (
                       <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 gap-12">
                           <div>
                               <p className="text-xs font-bold text-slate-400 uppercase mb-6">Class Teacher's Remark</p>
                               <div className="h-px bg-slate-300 w-full mb-2"></div>
                               <p className="text-xs text-slate-400 italic">Signature & Date</p>
                           </div>
                           <div>
                               <p className="text-xs font-bold text-slate-400 uppercase mb-6">Principal's Signature</p>
                               <div className="h-px bg-slate-300 w-full mb-2"></div>
                               <p className="text-xs text-slate-400 italic">Signature & Date</p>
                           </div>
                       </div>
                   )}
                </div>
             )}

             {/* --- TAB 4: FINANCE (Bursary Logic) --- */}
             {activeTab === 'finance' && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                      <div>
                          <h3 className="text-2xl font-serif text-[#1e293b]">Student Wallet</h3>
                          <p className="text-sm text-slate-500">Breakdown of fees and payments.</p>
                      </div>
                      <div className={`px-5 py-3 rounded-xl text-sm font-bold uppercase tracking-wide ${statusColor}`}>
                          {paymentStatus}
                      </div>
                   </div>

                   {/* Fee Breakdown Table */}
                   <div className="mb-10">
                      <h4 className="text-xs font-bold uppercase text-slate-400 mb-4 pl-1">Fee Obligation Breakdown</h4>
                      <div className="border border-slate-200 rounded-2xl overflow-hidden">
                          <table className="w-full text-left">
                              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                                 <tr>
                                    <th className="p-4">Item</th>
                                    <th className="p-4">Total Cost</th>
                                    <th className="p-4">Amount Paid</th>
                                    <th className="p-4">Outstanding</th>
                                 </tr>
                              </thead>
                              <tbody className="text-sm bg-white">
                                 {myFees.length === 0 && (
                                     <tr><td colSpan="4" className="p-6 text-center text-slate-400">No fee obligations assigned yet.</td></tr>
                                 )}
                                 {myFees.map((item, i) => (
                                    <tr key={i} className="border-b last:border-0 hover:bg-slate-50">
                                       <td className="p-4 font-bold text-[#1e293b]">{item.type}</td>
                                       <td className="p-4 text-slate-600">₦{item.amount.toLocaleString()}</td>
                                       <td className="p-4 text-green-600 font-bold">₦{item.paid.toLocaleString()}</td>
                                       <td className={`p-4 font-bold ${item.amount - item.paid > 0 ? 'text-red-500' : 'text-slate-300'}`}>
                                           ₦{(item.amount - item.paid).toLocaleString()}
                                       </td>
                                    </tr>
                                 ))}
                              </tbody>
                              <tfoot className="bg-slate-50 font-bold text-[#1e293b]">
                                  <tr>
                                      <td className="p-4">TOTAL</td>
                                      <td className="p-4">₦{totalFeesAssigned.toLocaleString()}</td>
                                      <td className="p-4 text-green-600">₦{totalFeesPaid.toLocaleString()}</td>
                                      <td className={`p-4 ${totalBalance > 0 ? 'text-red-500' : 'text-slate-400'}`}>₦{totalBalance.toLocaleString()}</td>
                                  </tr>
                              </tfoot>
                          </table>
                      </div>
                   </div>

                   {/* Transaction History */}
                   <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 mb-4 pl-1">Recent Transactions</h4>
                      <div className="space-y-4">
                         {myTransactions.length === 0 && (
                             <p className="text-center text-slate-400 py-6 border-2 border-dashed border-slate-100 rounded-xl">No transactions found.</p>
                         )}
                         {myTransactions.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition">
                               <div className="flex items-center gap-4">
                                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                                      tx.status === 'Paid' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                  }`}>
                                      {tx.status === 'Paid' ? '✓' : '↩'}
                                  </div>
                                  <div>
                                     <h4 className="font-bold text-[#1e293b]">{tx.desc}</h4>
                                     <p className="text-xs text-slate-400">{tx.date}</p>
                                  </div>
                               </div>
                               <div className="text-right">
                                  <p className="font-bold text-[#1e293b] text-lg">₦{tx.amount.toLocaleString()}</p>
                                  <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                                      tx.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                  }`}>
                                     {tx.status}
                                  </span>
                               </div>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>
             )}

             {/* --- TAB 5: SETTINGS --- */}
             {activeTab === 'settings' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   
                   {/* Profile Picture */}
                   <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                      <h3 className="font-bold text-[#1e293b] mb-6">Profile Picture</h3>
                      <div className="flex flex-col items-center">
                         <div className="w-32 h-32 bg-slate-100 rounded-full mb-4 overflow-hidden border-4 border-slate-50 shadow-inner">
                            {photoPreview ? (
                                <img src={photoPreview} className="w-full h-full object-cover" alt="User" />
                            ) : (
                                <span className="text-4xl leading-[8rem] text-slate-300">👤</span>
                            )}
                         </div>
                         <label className="cursor-pointer bg-[#1e293b] text-white px-6 py-3 rounded-xl text-xs font-bold hover:bg-[#d97706] transition shadow-lg">
                            Upload New Photo
                            <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
                         </label>
                      </div>
                   </div>

                   {/* Password Change */}
                   <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                      <h3 className="font-bold text-[#1e293b] mb-6">Security Settings</h3>
                      <form onSubmit={handleChangePassword}>
                         <label className="text-xs font-bold text-slate-400 uppercase block mb-2">Change Password</label>
                         <input 
                            type="password" 
                            placeholder="Enter New Password" 
                            className="w-full p-4 bg-slate-50 rounded-xl mb-6 border-none focus:ring-2 focus:ring-[#d97706] outline-none" 
                            value={newPass} 
                            onChange={e => setNewPass(e.target.value)} 
                         />
                         <button className="w-full bg-[#1e293b] text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg">
                            Update Password
                         </button>
                      </form>
                   </div>
                </div>
             )}
          </>
       )}
    </div>
  );
};

export default StudentDash;