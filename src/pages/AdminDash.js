import React, { useState } from 'react';

// --- CONFIGURATION ---

// 1. Class Order (Logical Sorting, not Alphabetical)
const classOrder = [
  "KG 1", "KG 2", 
  "Nursery 1", "Nursery 2",
  "Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6",
  "JSS 1", "JSS 2", "JSS 3", 
  "SS 1", "SS 2", "SS 3"
];

// 2. Standard Fee Structure (For Defaults)
const feeStructure = {
  "KG 1": 50000, "KG 2": 55000, 
  "Nursery 1": 60000, "Nursery 2": 65000,
  "Primary 1": 80000, "Primary 2": 85000, "Primary 3": 90000,
  "JSS 1": 150000, "JSS 2": 155000, "SS 1": 185000, "SS 3": 250000,
};

const AdminDash = ({ students, messages, timetable, notices, saveData, setPage }) => {
  // --- STATE MANAGEMENT ---
  
  const [activeTab, setActiveTab] = useState('applicants');
  
  // Forms State
  const [existingForm, setExistingForm] = useState({ firstName: '', lastName: '', class: 'JSS 1' });
  const [resultForm, setResultForm] = useState({ term: '1st Term', subject: '', ca: '', exam: '' });
  const [examForm, setExamForm] = useState({ course: '', date: '', time: '', venue: '', targetClass: 'All' });
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '' });

  // Selection State
  const [selectedClass, setSelectedClass] = useState('JSS 1');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  
  // Bursary State
  const [editingStudentFees, setEditingStudentFees] = useState(null); 
  const [paymentAmount, setPaymentAmount] = useState(''); 
  const [paymentItem, setPaymentItem] = useState('Tuition'); 

  // Bulk Upload State
  const [resultUploadTerm, setResultUploadTerm] = useState('1st Term');
  const [downloadClassTarget, setDownloadClassTarget] = useState('JSS 1');

  // --- ACTION FUNCTIONS ---

  // 1. NEWS / NOTICE BOARD LOGIC
  const handleAddNotice = (e) => {
    e.preventDefault();
    const newNotice = {
        id: Date.now(),
        title: noticeForm.title,
        content: noticeForm.content,
        date: new Date().toLocaleDateString()
    };
    // Add to top of list
    saveData('notices', [newNotice, ...notices]); 
    alert("✅ News Published Successfully!");
    setNoticeForm({ title: '', content: '' });
  };

  const handleDeleteNotice = (id) => {
    if(window.confirm("Are you sure you want to delete this news item?")) {
        const updatedNotices = notices.filter(n => n.id !== id);
        saveData('notices', updatedNotices);
    }
  };

  // 2. ADMISSION LOGIC
  const admitStudent = (s) => {
     if(!window.confirm(`Admit ${s.firstName} to ${s.class}?`)) return;
     
     const newId = `KWA/26/${Math.floor(1000 + Math.random() * 9000)}`;
     
     // Initialize default fee obligations upon admission
     const defaultFees = [
        { type: "Tuition", amount: feeStructure[s.class] || 50000, paid: 0 },
        { type: "Uniform", amount: 25000, paid: 0 },
        { type: "Books", amount: 15000, paid: 0 }
     ];

     const updated = students.map(st => st.id === s.id ? { 
         ...st, 
         id: newId, 
         status: 'student', 
         password: s.password, // Keep their chosen password
         fees: defaultFees, 
         transactions: [] 
     } : st);

     saveData('students', updated);
     alert(`🎉 Student Admitted!\nNew Student ID: ${newId}`);
  };

  // 3. BURSARY: OPEN WALLET MANAGER
  const openFeeManager = (student) => {
     // If student has no fee record yet (legacy data), give them defaults
     if (!student.fees) {
        student.fees = [
            { type: "Tuition", amount: feeStructure[student.class] || 50000, paid: 0 },
            { type: "Uniform", amount: 25000, paid: 0 },
            { type: "Books", amount: 15000, paid: 0 }
        ];
     }
     setEditingStudentFees(student);
  };

  // 4. BURSARY: PROCESS PAYMENT
  const handleProcessPayment = (e) => {
    e.preventDefault();
    if (!editingStudentFees || !paymentAmount) return;

    const amount = parseInt(paymentAmount);
    
    // Update the specific fee item
    const updatedFees = editingStudentFees.fees.map(item => {
        if (item.type === paymentItem) {
            return { ...item, paid: item.paid + amount };
        }
        return item;
    });

    // Create a transaction record
    const newTx = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        desc: `${paymentItem} Payment`,
        amount: amount,
        status: 'Paid'
    };

    const updatedStudent = {
        ...editingStudentFees,
        fees: updatedFees,
        transactions: [newTx, ...(editingStudentFees.transactions || [])]
    };

    // Save to DB
    const updatedList = students.map(s => s.id === updatedStudent.id ? updatedStudent : s);
    saveData('students', updatedList);
    
    alert(`✅ Recorded ₦${amount.toLocaleString()} for ${paymentItem}`);
    setEditingStudentFees(updatedStudent); // Update the local view
    setPaymentAmount('');
  };

  // 5. MANUALLY ADD STUDENT
  const handleAddExisting = (e) => {
    e.preventDefault();
    const id = `KWA/26/${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newStudent = { 
       ...existingForm, 
       id, 
       status: 'student', 
       password: 'password123', 
       examCode: 'WAIVED', 
       results: {},
       fees: [
          { type: "Tuition", amount: feeStructure[existingForm.class] || 50000, paid: 0 },
          { type: "Uniform", amount: 25000, paid: 0 }
       ],
       transactions: []
    };
    
    saveData('students', [...students, newStudent]);
    alert(`✅ Added: ${newStudent.firstName} (ID: ${id})`);
    setExistingForm({ firstName: '', lastName: '', class: 'JSS 1' });
  };

  // 6. BULK CSV UPLOAD (REGISTRATION)
  const handleStudentCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (evt) => {
      const lines = evt.target.result.split('\n');
      const newStudents = [];
      
      lines.forEach(line => {
        const [first, last, cls] = line.split(',');
        if (first && last && cls) {
           newStudents.push({
             firstName: first.trim(), 
             lastName: last.trim(), 
             class: cls.trim(),
             id: `KWA/26/${Math.floor(1000 + Math.random() * 9000)}`,
             status: 'student', 
             password: 'password123', 
             results: {},
             fees: [
                { type: "Tuition", amount: feeStructure[cls.trim()] || 50000, paid: 0 },
                { type: "Uniform", amount: 25000, paid: 0 }
             ],
             transactions: []
           });
        }
      });
      
      saveData('students', [...students, ...newStudents]);
      alert(`✅ Registered ${newStudents.length} new students successfully!`);
    };
    reader.readAsText(file);
  };

  // 7. GENERATE CLASS SCORE SHEET (For Bulk Result Upload)
  const downloadClassSheet = () => {
    const classStudents = students.filter(s => s.status === 'student' && s.class === downloadClassTarget);
    
    if (classStudents.length === 0) {
        alert(`No students found in ${downloadClassTarget}`);
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,Student_ID,Name,Class,Subject,CA_Score,Exam_Score\n";
    
    classStudents.forEach(s => {
        csvContent += `${s.id},${s.firstName} ${s.lastName},${s.class},Mathematics,0,0\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = `${downloadClassTarget}_Score_Sheet.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 8. BULK RESULT UPLOAD (Reads Class Sheet)
  const handleResultCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const lines = evt.target.result.split('\n');
      let successCount = 0;
      let updatedStudents = [...students];

      lines.forEach((line, index) => {
        // Skip header row
        if (index === 0 && line.toLowerCase().includes('student_id')) return; 

        // Expected: Student_ID, Name, Class, Subject, CA, Exam
        const parts = line.split(',');
        if (parts.length >= 6) {
            const id = parts[0].trim();
            const subject = parts[3].trim();
            const ca = parseInt(parts[4]);
            const exam = parseInt(parts[5]);

            if (id && subject && !isNaN(ca) && !isNaN(exam)) {
                const studentIndex = updatedStudents.findIndex(s => s.id === id);
                
                if (studentIndex !== -1) {
                    const student = updatedStudents[studentIndex];
                    const total = ca + exam;
                    const grade = total >= 70 ? "A" : total >= 60 ? "B" : total >= 50 ? "C" : "F";
                    
                    const newResult = { 
                        code: subject.substring(0,3).toUpperCase()+"101", 
                        subject: subject, 
                        ca, exam, total, grade 
                    };

                    const updatedResults = { ...student.results } || {};
                    if (!updatedResults[resultUploadTerm]) updatedResults[resultUploadTerm] = [];

                    // Remove duplicate for same subject
                    const filteredTermResults = updatedResults[resultUploadTerm].filter(r => r.subject !== newResult.subject);
                    filteredTermResults.push(newResult);
                    
                    updatedResults[resultUploadTerm] = filteredTermResults;
                    updatedStudents[studentIndex] = { ...student, results: updatedResults };
                    successCount++;
                }
            }
        }
      });

      saveData('students', updatedStudents);
      alert(`✅ Successfully processed ${successCount} scores!`);
    };
    reader.readAsText(file);
  };

  // 9. UPLOAD SINGLE RESULT (Manual Entry)
  const handleUploadResult = (e) => {
    e.preventDefault();
    if (!selectedStudentId) { alert("Select a student!"); return; }
    
    const studentIndex = students.findIndex(s => s.id === selectedStudentId);
    if (studentIndex === -1) return;
    const student = students[studentIndex];
    
    const total = parseInt(resultForm.ca) + parseInt(resultForm.exam);
    const grade = total >= 70 ? "A" : total >= 60 ? "B" : total >= 50 ? "C" : "F";
    
    const newResult = { 
        code: resultForm.subject.substring(0,3).toUpperCase()+"101", 
        subject: resultForm.subject, 
        ca: resultForm.ca, 
        exam: resultForm.exam, 
        total, grade 
    };

    const updatedResults = { ...student.results } || {};
    if (!updatedResults[resultForm.term]) updatedResults[resultForm.term] = [];
    updatedResults[resultForm.term].push(newResult);

    const newStudentsList = [...students];
    newStudentsList[studentIndex] = { ...student, results: updatedResults };
    
    saveData('students', newStudentsList);
    alert(`✅ Uploaded score for ${student.firstName}`);
    setResultForm({ ...resultForm, subject: '', ca: '', exam: '' });
  };

  // 10. SCHEDULE EXAM
  const handleAddExam = (e) => {
    e.preventDefault();
    saveData('timetable', [...timetable, { ...examForm, id: Date.now() }]);
    alert("✅ Exam Added!");
    setExamForm({ ...examForm, course: '' });
  };

  // --- HELPER FUNCTIONS ---
  
  // Group students by class for easy viewing
  const getStudentsByClass = () => {
    const active = students.filter(s => s.status === 'student');
    const grouped = {};
    active.forEach(s => { 
        if (!grouped[s.class]) grouped[s.class] = []; 
        grouped[s.class].push(s); 
    });
    // Sort keys based on logical class order
    return Object.keys(grouped).sort((a, b) => classOrder.indexOf(a) - classOrder.indexOf(b)).map(cls => ({ className: cls, list: grouped[cls] }));
  };

  // Filter for dropdowns
  const studentsInSelectedClass = students.filter(s => s.status === 'student' && s.class === selectedClass);

  return (
    <div className="px-8 md:px-16 py-12 animate-fade-in">
       {/* HEADER */}
       <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-serif text-[#1e293b]">Admin Panel</h2>
          <button onClick={() => setPage('home')} className="text-red-500 text-xs font-bold uppercase hover:underline">Logout</button>
       </div>

       {/* NAVIGATION TABS */}
       <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {['applicants', 'news', 'bursary', 'students', 'records', 'scheduler', 'add-student', 'bulk-upload', 'messages'].map(tab => (
             <button 
                key={tab} 
                onClick={() => {setActiveTab(tab); setEditingStudentFees(null);}} 
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition whitespace-nowrap ${activeTab === tab ? 'bg-[#1e293b] text-white' : 'bg-slate-100 text-slate-500'}`}
             >
                {tab.replace('-', ' ')}
             </button>
          ))}
       </div>

       {/* CONTENT AREA */}
       <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 min-h-[400px]">
          
          {/* --- TAB: NEWS / NOTICE BOARD --- */}
          {activeTab === 'news' && (
             <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                   <h3 className="font-bold text-[#1e293b] mb-4 text-xl">Publish News</h3>
                   <form onSubmit={handleAddNotice} className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                      <div className="space-y-4">
                         <div>
                            <label className="text-xs font-bold text-slate-400 uppercase">Headline</label>
                            <input required className="w-full p-3 rounded-xl border-none mt-1" placeholder="e.g. Mid-Term Break" value={noticeForm.title} onChange={e => setNoticeForm({...noticeForm, title: e.target.value})} />
                         </div>
                         <div>
                            <label className="text-xs font-bold text-slate-400 uppercase">Content</label>
                            <textarea required rows="4" className="w-full p-3 rounded-xl border-none mt-1" placeholder="Type message here..." value={noticeForm.content} onChange={e => setNoticeForm({...noticeForm, content: e.target.value})}></textarea>
                         </div>
                         <button className="w-full bg-[#1e293b] text-white py-3 rounded-xl font-bold hover:bg-[#d97706]">Publish to Dashboard</button>
                      </div>
                   </form>
                </div>
                <div>
                   <h3 className="font-bold text-[#1e293b] mb-4 text-xl">Active Notices</h3>
                   <div className="space-y-3 max-h-[400px] overflow-y-auto">
                      {notices.length === 0 && <p className="text-slate-400 italic">No news published yet.</p>}
                      {notices.map((n) => (
                         <div key={n.id} className="p-4 border border-slate-100 rounded-2xl relative hover:bg-slate-50 group">
                            <h4 className="font-bold text-[#1e293b] pr-8">{n.title}</h4>
                            <p className="text-xs text-slate-400 mb-2">{n.date}</p>
                            <p className="text-sm text-slate-600 line-clamp-2">{n.content}</p>
                            <button onClick={() => handleDeleteNotice(n.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-600 font-bold text-xs opacity-0 group-hover:opacity-100 transition">DELETE</button>
                         </div>
                      ))}
                   </div>
                </div>
             </div>
          )}

          {/* --- TAB: BURSARY (FINANCE) --- */}
          {activeTab === 'bursary' && (
             <div className="p-6">
                {!editingStudentFees && (
                    <>
                    <h3 className="font-bold text-[#1e293b] mb-4 text-xl">Tuition Management</h3>
                    <div className="space-y-8">
                    {getStudentsByClass().map((group) => (
                        <div key={group.className} className="border border-slate-200 rounded-2xl overflow-hidden">
                            <div className="bg-slate-100 p-4 flex justify-between">
                                <h4 className="font-bold">{group.className}</h4>
                                <span className="text-xs bg-white px-2 py-1 rounded-full border">Class Count: {group.list.length}</span>
                            </div>
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-xs text-slate-400"><tr><th className="p-3 pl-4">Student</th><th className="p-3">Fees Due</th><th className="p-3">Paid</th><th className="p-3">Balance</th><th className="p-3">Action</th></tr></thead>
                                <tbody>
                                {group.list.map((s, i) => {
                                    const fees = s.fees || [{amount:0, paid:0}];
                                    const totalDue = fees.reduce((acc, curr) => acc + curr.amount, 0);
                                    const totalPaid = fees.reduce((acc, curr) => acc + curr.paid, 0);
                                    const balance = totalDue - totalPaid;

                                    return (
                                    <tr key={i} className="border-b hover:bg-slate-50">
                                        <td className="p-3 pl-4 font-bold text-sm">{s.lastName}, {s.firstName} <br/><span className="text-xs text-slate-400 font-normal">{s.id}</span></td>
                                        <td className="p-3 text-sm">₦{totalDue.toLocaleString()}</td>
                                        <td className="p-3 text-sm text-green-600">₦{totalPaid.toLocaleString()}</td>
                                        <td className={`p-3 text-sm font-bold ${balance > 0 ? 'text-red-500' : 'text-slate-400'}`}>₦{balance.toLocaleString()}</td>
                                        <td className="p-3">
                                            <button onClick={() => openFeeManager(s)} className="bg-[#1e293b] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#d97706]">Manage Wallet</button>
                                        </td>
                                    </tr>
                                    );
                                })}
                                </tbody>
                            </table>
                        </div>
                    ))}
                    </div>
                    </>
                )}

                {/* Sub-view: Edit Specific Student Fees */}
                {editingStudentFees && (
                    <div className="max-w-2xl mx-auto">
                        <button onClick={() => setEditingStudentFees(null)} className="text-slate-400 text-xs font-bold uppercase mb-4 hover:text-[#1e293b]">← Back to List</button>
                        
                        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 mb-6">
                            <h3 className="text-2xl font-serif text-[#1e293b] mb-1">{editingStudentFees.firstName} {editingStudentFees.lastName}</h3>
                            <p className="text-sm text-slate-500 mb-6">Student Wallet Management</p>

                            <table className="w-full text-left bg-white rounded-xl overflow-hidden shadow-sm mb-6">
                                <thead className="bg-[#1e293b] text-white text-xs uppercase">
                                    <tr><th className="p-3">Item</th><th className="p-3">Cost</th><th className="p-3">Paid</th><th className="p-3">Balance</th></tr>
                                </thead>
                                <tbody>
                                    {editingStudentFees.fees.map((item, i) => (
                                        <tr key={i} className="border-b last:border-0 text-sm">
                                            <td className="p-3 font-bold">{item.type}</td>
                                            <td className="p-3">₦{item.amount.toLocaleString()}</td>
                                            <td className="p-3 text-green-600">₦{item.paid.toLocaleString()}</td>
                                            <td className="p-3 font-bold text-red-500">₦{(item.amount - item.paid).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="bg-white p-6 rounded-2xl border border-slate-200">
                                <h4 className="font-bold text-[#1e293b] mb-4">Record New Payment</h4>
                                <form onSubmit={handleProcessPayment} className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase">Payment For</label>
                                        <select className="w-full p-3 border rounded-xl mt-1" value={paymentItem} onChange={e => setPaymentItem(e.target.value)}>
                                            {editingStudentFees.fees.map(f => <option key={f.type} value={f.type}>{f.type}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase">Amount (₦)</label>
                                        <input required type="number" className="w-full p-3 border rounded-xl mt-1" value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)} placeholder="e.g. 50000" />
                                    </div>
                                    <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700">Confirm Payment</button>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
             </div>
          )}

          {/* --- TAB: APPLICANTS --- */}
          {activeTab === 'applicants' && (
             <table className="w-full text-left">
                <thead className="bg-slate-50"><tr><th className="p-4">Name</th><th className="p-4">Class</th><th className="p-4">Action</th></tr></thead>
                <tbody>
                   {students.filter(s => s.status === 'applicant').map((s,i) => (
                      <tr key={i} className="border-b"><td className="p-4 font-bold">{s.firstName} {s.lastName}</td><td className="p-4">{s.class}</td><td className="p-4"><button onClick={() => admitStudent(s)} className="bg-green-600 text-white px-3 py-1 rounded text-xs font-bold">Admit</button></td></tr>
                   ))}
                   {students.filter(s => s.status === 'applicant').length === 0 && <tr><td colSpan="3" className="p-8 text-center text-slate-400">No pending applications.</td></tr>}
                </tbody>
             </table>
          )}

          {/* --- TAB: STUDENTS --- */}
          {activeTab === 'students' && (
             <div className="p-6 space-y-8">
                {getStudentsByClass().map((group) => (
                   <div key={group.className} className="border border-slate-200 rounded-2xl overflow-hidden">
                      <div className="bg-slate-100 p-4"><h4 className="font-bold">{group.className}</h4></div>
                      <table className="w-full text-left">
                         <thead className="bg-slate-50 text-xs text-slate-400"><tr><th className="p-3">Name</th><th className="p-3">ID</th><th className="p-3">Pass</th></tr></thead>
                         <tbody>{group.list.map((s, i) => (<tr key={i} className="border-b hover:bg-slate-50"><td className="p-3 font-bold">{s.lastName}, {s.firstName}</td><td className="p-3 text-xs font-mono">{s.id}</td><td className="p-3 text-xs text-slate-400">******</td></tr>))}</tbody>
                      </table>
                   </div>
                ))}
             </div>
          )}

          {/* --- TAB: ACADEMIC RECORDS --- */}
          {activeTab === 'records' && (
             <div className="p-8 max-w-3xl mx-auto">
                <h3 className="font-bold text-[#1e293b] mb-6 text-xl">Academic Records</h3>
                
                {/* 1. Manual Entry Box */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl mb-8 shadow-sm">
                   <h4 className="text-sm font-bold text-slate-500 uppercase mb-4">Single Entry</h4>
                   <div className="grid grid-cols-2 gap-4 mb-4">
                      <select className="p-2 border rounded-lg" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
                          {classOrder.map(c=><option key={c} value={c}>{c}</option>)}
                      </select>
                      <select className="p-2 border rounded-lg" value={selectedStudentId} onChange={e => setSelectedStudentId(e.target.value)}>
                          <option value="">Select Student</option>
                          {studentsInSelectedClass.map(s=><option key={s.id} value={s.id}>{s.lastName} {s.firstName}</option>)}
                      </select>
                   </div>
                   <form onSubmit={handleUploadResult} className="space-y-4">
                      <div className="flex gap-4">
                          <select className="p-2 border rounded-lg" value={resultForm.term} onChange={e => setResultForm({...resultForm, term: e.target.value})}>
                              <option>1st Term</option><option>2nd Term</option><option>3rd Term</option>
                          </select>
                          <input required placeholder="Subject" className="flex-1 p-2 border rounded-lg" value={resultForm.subject} onChange={e => setResultForm({...resultForm, subject: e.target.value})} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <input required type="number" placeholder="CA" className="p-2 border rounded-lg" value={resultForm.ca} onChange={e => setResultForm({...resultForm, ca: e.target.value})} />
                          <input required type="number" placeholder="Exam" className="p-2 border rounded-lg" value={resultForm.exam} onChange={e => setResultForm({...resultForm, exam: e.target.value})} />
                      </div>
                      <button className="w-full bg-[#1e293b] text-white py-2 rounded-lg font-bold">Save Score</button>
                   </form>
                </div>

                {/* 2. Bulk Upload Box */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex justify-between items-center">
                   <div>
                      <h4 className="font-bold text-[#1e293b]">Bulk Sheet Upload</h4>
                      <p className="text-xs text-slate-500">Download class sheet, fill, and upload.</p>
                   </div>
                   <div className="flex gap-2">
                      <select className="p-2 border rounded-lg text-xs" value={downloadClassTarget} onChange={e => setDownloadClassTarget(e.target.value)}>
                          {classOrder.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <button onClick={downloadClassSheet} className="bg-white border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold">⬇ Template</button>
                      <label className="bg-[#1e293b] text-white px-3 py-2 rounded-lg text-xs font-bold cursor-pointer">
                          ⬆ Upload
                          <input type="file" className="hidden" accept=".csv" onChange={handleResultCSVUpload} />
                      </label>
                   </div>
                </div>
             </div>
          )}

          {/* --- TAB: EXAM SCHEDULER --- */}
          {activeTab === 'scheduler' && (
             <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                   <h3 className="font-bold text-[#1e293b] mb-4">Set Exam</h3>
                   <form onSubmit={handleAddExam} className="space-y-4 bg-slate-50 p-6 rounded-2xl">
                      <div>
                          <label className="text-xs font-bold text-slate-400 uppercase">Target Class</label>
                          <select className="w-full p-3 rounded-xl border-none" value={examForm.targetClass} onChange={e => setExamForm({...examForm, targetClass: e.target.value})}>
                              <option value="All">All Classes</option>
                              {classOrder.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                      </div>
                      <input required placeholder="Course Title" className="w-full p-3 rounded-xl border-none" value={examForm.course} onChange={e => setExamForm({...examForm, course: e.target.value})} />
                      <div className="grid grid-cols-2 gap-4">
                          <input required type="date" className="p-3 rounded-xl border-none" value={examForm.date} onChange={e => setExamForm({...examForm, date: e.target.value})} />
                          <input required type="time" className="p-3 rounded-xl border-none" value={examForm.time} onChange={e => setExamForm({...examForm, time: e.target.value})} />
                      </div>
                      <input required placeholder="Venue" className="w-full p-3 rounded-xl border-none" value={examForm.venue} onChange={e => setExamForm({...examForm, venue: e.target.value})} />
                      <button className="w-full bg-[#1e293b] text-white py-3 rounded-xl font-bold">Add to Timetable</button>
                   </form>
                </div>
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                   <h3 className="font-bold text-[#1e293b]">Current Schedule</h3>
                   {timetable.map((t, i) => (
                      <div key={i} className="flex justify-between items-center p-3 border border-slate-100 rounded-xl">
                          <div>
                              <p className="font-bold text-sm">{t.course}</p>
                              <p className="text-xs text-slate-500">{t.date} • {t.time}</p>
                          </div>
                          <div className="text-right">
                              <span className="text-[10px] bg-[#d97706] text-white px-2 py-1 rounded block mb-1">{t.targetClass}</span>
                              <span className="text-xs text-slate-400">{t.venue}</span>
                          </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {/* --- TAB: ADD STUDENT (MANUAL) --- */}
          {activeTab === 'add-student' && (
             <div className="p-8 max-w-xl">
                <h3 className="font-bold text-[#1e293b] mb-4">Manually Add Student</h3>
                <form onSubmit={handleAddExisting} className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                       <input placeholder="First Name" className="p-3 border rounded-xl" onChange={e => setExistingForm({...existingForm, firstName: e.target.value})} value={existingForm.firstName} />
                       <input placeholder="Last Name" className="p-3 border rounded-xl" onChange={e => setExistingForm({...existingForm, lastName: e.target.value})} value={existingForm.lastName} />
                   </div>
                   <select className="w-full p-3 border rounded-xl" onChange={e => setExistingForm({...existingForm, class: e.target.value})} value={existingForm.class}>
                       {classOrder.map(c => <option key={c} value={c}>{c}</option>)}
                   </select>
                   <button className="w-full bg-[#1e293b] text-white py-3 rounded-xl font-bold">Add Student</button>
                </form>
             </div>
          )}

          {/* --- TAB: BULK UPLOAD (REGISTRATION) --- */}
          {activeTab === 'bulk-upload' && (
             <div className="p-8 text-center">
                <h3 className="font-bold text-[#1e293b] mb-4">Bulk Register Students</h3>
                <div className="border-2 border-dashed border-slate-300 p-10 rounded-2xl bg-slate-50">
                    <input type="file" accept=".csv" onChange={handleStudentCSVUpload} />
                    <p className="mt-4 text-xs text-[#d97706]">Format: First,Last,Class</p>
                </div>
             </div>
          )}

          {/* --- TAB: MESSAGES --- */}
          {activeTab === 'messages' && (
             <div className="p-6 space-y-4">
                {messages.map((m,i)=>(
                    <div key={i} className="p-4 border rounded-2xl">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-bold">{m.name}</h4>
                            <span className="text-xs text-slate-400">{m.date}</span>
                        </div>
                        <p className="text-sm bg-slate-50 p-3 my-2 rounded text-slate-600">"{m.message}"</p>
                        <button onClick={()=>window.open(`mailto:${m.email}`)} className="text-xs bg-[#d97706] text-white px-3 py-1 rounded">Reply via Email</button>
                    </div>
                ))}
             </div>
          )}
       </div>
    </div>
  );
};

export default AdminDash;