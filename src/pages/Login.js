import React, { useState } from 'react';

const Login = ({ type, students, setCurrentUser, setPage }) => {
  const [input, setInput] = useState({ id: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (type === 'admin') {
         if (input.id.toLowerCase() === 'admin' && input.password === 'admin123') {
            setPage('dashboard-admin');
         } else {
            alert("❌ Invalid Admin Credentials");
         }
      } else {
         const s = students.find(st => st.id === input.id.trim() && st.password === input.password);
         if (s) {
            setCurrentUser(s);
            setPage('dashboard-student');
         } else {
            alert("❌ Invalid Student ID or Password");
         }
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className={`h-full flex flex-col items-center justify-center p-8 animate-fade-in ${type === 'admin' ? 'bg-[#1e293b] text-white' : ''}`}>
       <div className="w-full max-w-sm text-center">
          <h2 className="text-3xl font-serif mb-2">{type === 'admin' ? 'Staff Portal' : 'Student Access'}</h2>
          <p className="text-xs uppercase tracking-widest mb-8 opacity-70">{type === 'admin' ? 'Authorized Personnel Only' : 'Secure Learning Environment'}</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
             <input 
               placeholder={type === 'admin' ? "Username" : "Student/Applicant ID"} 
               className={`w-full p-4 rounded-2xl text-center border-none ${type === 'admin' ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-800'}`} 
               onChange={e => setInput({...input, id: e.target.value})} 
             />
             <input 
               type="password" 
               placeholder="Password" 
               className={`w-full p-4 rounded-2xl text-center border-none ${type === 'admin' ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-800'}`} 
               onChange={e => setInput({...input, password: e.target.value})} 
             />
             <button disabled={loading} className={`w-full py-4 rounded-2xl font-bold shadow-lg ${type === 'admin' ? 'bg-white text-[#1e293b]' : 'bg-[#1e293b] text-white'}`}>
                {loading ? "Authenticating..." : "Login"}
             </button>
          </form>
          
          {type === 'admin' && <button onClick={() => setPage('home')} className="mt-6 text-xs text-slate-500 hover:text-white">Cancel</button>}
       </div>
    </div>
  );
};

export default Login;