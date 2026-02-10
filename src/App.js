import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';
import Explore from './pages/Explore';
import Login from './pages/Login';
import StudentDash from './pages/StudentDash';
import AdminDash from './pages/AdminDash';

function App() {
  const [page, setPage] = useState('home');
  
  // --- GLOBAL DATA STATES ---
  const [students, setStudents] = useState([]);
  const [messages, setMessages] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [notices, setNotices] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // --- 1. LOAD DATA FROM SUPABASE (ON STARTUP) ---
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setIsLoading(true);
    
    // A. FETCH STUDENTS & MAP DATA (SQL snake_case -> React camelCase)
    const { data: sData, error } = await supabase.from('students').select('*');
    if (sData) {
        const mappedStudents = sData.map(s => ({
            id: s.id,
            firstName: s.first_name,  // Critical Mapping
            lastName: s.last_name,    // Critical Mapping
            class: s.class,
            gender: s.gender,
            email: s.email,
            phone: s.phone,
            password: s.password,
            status: s.status,
            examCode: s.exam_code,    // Critical Mapping
            examDate: s.exam_date,    // Critical Mapping
            isPaid: s.is_paid,        // Critical Mapping
            photoUrl: s.photo_url,
            results: s.results || {}, // JSONB
            fees: s.fees || [],       // JSONB
            transactions: s.transactions || [] // JSONB
        }));
        setStudents(mappedStudents);
    }
    if (error) console.error("Error loading students:", error);

    // B. FETCH NOTICES
    const { data: nData } = await supabase.from('notices').select('*').order('id', { ascending: false });
    if (nData) setNotices(nData);

    // C. FETCH TIMETABLE
    const { data: tData } = await supabase.from('timetable').select('*');
    if (tData) {
        // Map target_class to targetClass
        const mappedTimetable = tData.map(t => ({
            ...t,
            targetClass: t.target_class
        }));
        setTimetable(mappedTimetable);
    }

    // D. FETCH MESSAGES
    const { data: mData } = await supabase.from('messages').select('*').order('id', { ascending: false });
    if (mData) setMessages(mData);

    setIsLoading(false);
  };

  // --- 2. SAVE DATA TO SUPABASE (THE ENGINE) ---
  const saveData = async (type, data) => {
    
    // Optimistic UI Update (Update screen immediately)
    if (type === 'students') setStudents(data);
    if (type === 'notices') setNotices(data);
    if (type === 'timetable') setTimetable(data);
    if (type === 'messages') setMessages(data);

    // Background Sync to Cloud
    if (type === 'students') {
        // We loop through and upsert. 
        // Note: For large apps, we would only update the changed one, 
        // but for this scale, syncing the array ensures consistency.
        for (const s of data) {
            await supabase.from('students').upsert({
                id: s.id,
                first_name: s.firstName, // Mapping back to SQL
                last_name: s.lastName,
                class: s.class,
                gender: s.gender,
                email: s.email,
                phone: s.phone,
                password: s.password,
                status: s.status,
                exam_code: s.examCode,
                exam_date: s.examDate,
                is_paid: s.isPaid,
                photo_url: s.photoUrl,
                results: s.results,
                fees: s.fees,
                transactions: s.transactions
            });
        }
    }

    if (type === 'notices') {
        // Upsert the latest one added
        if(data.length > 0) {
            const latest = data[0]; 
            await supabase.from('notices').upsert(latest);
        }
        // Handle Deletions (if data length shrunk)
        if (data.length < notices.length) {
             // Find deleted ID and remove from DB
             const currentIds = data.map(n => n.id);
             const deletedItem = notices.find(n => !currentIds.includes(n.id));
             if(deletedItem) await supabase.from('notices').delete().eq('id', deletedItem.id);
        }
    }

    if (type === 'timetable') {
        if(data.length > 0) {
             const latest = data[data.length - 1]; 
             await supabase.from('timetable').upsert({
                 id: latest.id,
                 course: latest.course,
                 date: latest.date,
                 time: latest.time,
                 venue: latest.venue,
                 target_class: latest.targetClass
             });
        }
    }

    if (type === 'messages') {
        if(data.length > 0) {
            const latest = data[0];
            await supabase.from('messages').upsert(latest);
        }
    }
  };

  // --- UPDATE SINGLE STUDENT HELPER (For Dashboard changes) ---
  const updateStudentData = async (updatedStudent) => {
    // 1. Update Local State
    const newList = students.map(s => s.id === updatedStudent.id ? updatedStudent : s);
    setStudents(newList);
    if (currentUser && currentUser.id === updatedStudent.id) {
       setCurrentUser(updatedStudent);
    }

    // 2. Update Cloud Database (Mapping back to SQL)
    const { error } = await supabase.from('students').update({
        first_name: updatedStudent.firstName,
        last_name: updatedStudent.lastName,
        class: updatedStudent.class,
        password: updatedStudent.password,
        status: updatedStudent.status,
        is_paid: updatedStudent.isPaid,
        results: updatedStudent.results,
        fees: updatedStudent.fees,
        transactions: updatedStudent.transactions,
        photo_url: updatedStudent.photoUrl
    }).eq('id', updatedStudent.id);

    if (error) alert("Error saving to cloud: " + error.message);
  };

  return (
    <div className="min-h-screen w-full bg-[#f3f4f6] flex items-center justify-center p-4 md:p-8 font-sans text-slate-800">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap'); 
        .font-serif { font-family: 'Playfair Display', serif; } 
        .font-sans { font-family: 'Lato', sans-serif; } 
        .custom-scrollbar::-webkit-scrollbar { width: 6px; } 
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: white; }
          .print-area { position: absolute; top: 0; left: 0; width: 100%; min-height: 100%; z-index: 9999; background: white; padding: 40px; }
        }
        .animate-fade-in { animation: fadeIn 0.5s ease-in; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      
      <div className="w-full max-w-6xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden h-[85vh] flex flex-col relative border border-white">
        
        {isLoading && (
            <div className="absolute inset-0 bg-white/90 z-50 flex flex-col gap-4 items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1e293b]"></div>
                <p className="font-serif text-[#1e293b] animate-pulse">Loading Portal...</p>
            </div>
        )}

        <div className="no-print"><Navbar page={page} setPage={setPage} /></div>

        <div className="flex-grow overflow-y-auto custom-scrollbar scroll-smooth">
           {page === 'home' && <Home setPage={setPage} />}
           
           {/* Passing SaveData wrapper to ensure data flows correctly */}
           {page === 'admissions' && <Admissions students={students} saveData={(k, d) => saveData(k, d)} setPage={setPage} />}
           
           {page === 'explore' && <Explore />}
           {page === 'contact' && <Contact messages={messages} saveData={(k, d) => saveData(k, d)} />}
           
           {page === 'portal-student' && <Login type="student" students={students} setCurrentUser={setCurrentUser} setPage={setPage} />}
           {page === 'portal-admin' && <Login type="admin" setPage={setPage} />}
           
           {/* Student Dashboard gets real Notices and Timetable */}
           {page === 'dashboard-student' && <StudentDash user={currentUser} setPage={setPage} updateStudent={updateStudentData} timetable={timetable} notices={notices} />}
           
           {/* Admin Dashboard gets everything needed to manage the school */}
           {page === 'dashboard-admin' && <AdminDash students={students} messages={messages} timetable={timetable} notices={notices} saveData={(k, d) => saveData(k, d)} setPage={setPage} />}
           
           {['home', 'admissions', 'explore', 'contact'].includes(page) && <div className="no-print"><Footer setPage={setPage} /></div>}
        </div>
      </div>
    </div>
  );
}

export default App;