import React, { useState } from 'react';

// --- DATABASE OF ACTIVITIES & DETAILS ---
const featureData = [
  {
    id: 'academics',
    category: "Academic Excellence",
    title: "The Kingsway Curriculum",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
    summary: "A hybrid blend of British & Nigerian curriculums.",
    fullDetail: "We utilize a Hybrid Curriculum that merges the British Cambridge (IGCSE/A-Levels) with the Nigerian National Curriculum. This ensures our students are locally grounded but globally competitive. Our classrooms are equipped with smartboards, and we maintain a strictly small class size (Max 20) to ensure personalized attention for every child."
  },
  {
    id: 'sports',
    category: "Co-Curricular",
    title: "Elite Sports Academy",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
    summary: "Champions are bred here. Swimming, Football, and Tennis.",
    fullDetail: "Kingsway Academy boasts an Olympic-sized swimming pool, a standard FIFA-grade football pitch, and two lawn tennis courts. Our school team, 'The Kingsway Lions', has won the State Championship for 3 consecutive years. Students undergo rigorous training every Tuesday and Thursday, fostering discipline, teamwork, and physical fitness."
  },
  {
    id: 'tech',
    category: "Innovation",
    title: "Robotics & Tech Lab",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600",
    summary: "Coding the future with Python, C++, and AI.",
    fullDetail: "Our STEM Innovation Lab is equipped with 3D printers, VEX Robotics kits, and high-end workstations. From JSS 1, students learn the fundamentals of Python and block coding. By SS 2, they are building functional drones and AI models. We participate annually in the National Robotics Olympiad and consistently rank in the top 5."
  },
  {
    id: 'arts',
    category: "Creativity",
    title: "Debate & Dramatic Arts",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600",
    summary: "Finding their voice through theatre and public speaking.",
    fullDetail: "Confidence is key. Our Debate Club follows the British Parliamentary style, sharpening critical thinking. The Drama Society produces one major Broadway-style musical every year, involving students in acting, set design, and lighting. Our choir has performed at the National Theatre."
  },
  {
    id: 'uk-tour',
    category: "Global Exposure",
    title: "United Kingdom Summer Tour",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600",
    summary: "Educational summer trips to London and Oxford.",
    fullDetail: "Every August, 50 students travel to the UK for a 2-week educational tour. The itinerary includes visits to the University of Oxford, The British Museum, and the Science Museum in London. It is an immersive cultural experience that broadens their horizon and prepares them for international university applications."
  },
  {
    id: 'usa-tour',
    category: "Global Exposure",
    title: "NASA Space Camp (USA)",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
    summary: "STEM immersion in Houston, Texas.",
    fullDetail: "For our science-inclined students, the Easter trip to the NASA Johnson Space Center in Houston is life-changing. They undergo astronaut training simulations, build model rockets, and meet real aerospace engineers. This excursion is designed to inspire the next generation of scientists."
  }
];

const Explore = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div className="animate-fade-in pb-12 relative">
       
       {/* 1. HERO HEADER */}
       <div className="bg-[#1e293b] text-white py-24 px-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="absolute inset-0 z-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000" className="w-full h-full object-cover" alt="School" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
             <span className="text-[#d97706] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Discover Kingsway</span>
             <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">Beyond The Classroom</h2>
             <p className="text-slate-300 text-lg leading-relaxed font-light">
                Education at Kingsway is an immersive experience. Click on any section below to learn how we mold future giants.
             </p>
          </div>
       </div>

       {/* 2. INTERACTIVE GRID */}
       <div className="px-8 md:px-16 py-20 bg-slate-50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {featureData.map((item) => (
                <div 
                   key={item.id} 
                   onClick={() => setSelectedFeature(item)}
                   className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition duration-500 cursor-pointer group transform hover:-translate-y-2"
                >
                   {/* Image Container */}
                   <div className="h-64 overflow-hidden relative">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition z-10"></div>
                      <img src={item.image} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt={item.title} />
                      <div className="absolute bottom-4 left-4 z-20">
                         <span className="bg-[#d97706] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">{item.category}</span>
                      </div>
                   </div>
                   
                   {/* Text Content */}
                   <div className="p-8">
                      <h3 className="text-2xl font-serif text-[#1e293b] mb-3 group-hover:text-[#d97706] transition">{item.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-4">{item.summary}</p>
                      <button className="text-xs font-bold uppercase tracking-widest text-[#1e293b] flex items-center gap-2 group-hover:gap-3 transition-all">
                         Read More <span>→</span>
                      </button>
                   </div>
                </div>
             ))}
          </div>
       </div>

       {/* 3. MISSION & VISION (Static) */}
       <div className="px-8 md:px-16 py-20 bg-white border-t border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="p-10 bg-slate-50 rounded-[2.5rem] border-l-8 border-[#1e293b]">
                <h3 className="text-3xl font-serif text-[#1e293b] mb-4">Our Mission</h3>
                <p className="text-slate-600 leading-loose">
                   To provide a world-class education that blends academic rigor with moral discipline, producing students who are technically proficient, culturally aware, and socially responsible.
                </p>
             </div>
             <div className="p-10 bg-[#1e293b] text-white rounded-[2.5rem] border-l-8 border-[#d97706]">
                <h3 className="text-3xl font-serif text-[#d97706] mb-4">Our Vision</h3>
                <p className="text-slate-300 leading-loose">
                   To be the undisputed leader in secondary education in West Africa, raising a generation of intellectual giants who will redefine the future of the continent.
                </p>
             </div>
          </div>
       </div>

       {/* --- DETAIL MODAL (POP-UP) --- */}
       {selectedFeature && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedFeature(null)}>
             <div 
                className="bg-white rounded-[2rem] overflow-hidden max-w-4xl w-full shadow-2xl relative flex flex-col md:flex-row" 
                onClick={(e) => e.stopPropagation()} // Prevent close when clicking inside box
             >
                {/* Close Button */}
                <button 
                   onClick={() => setSelectedFeature(null)}
                   className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition font-bold"
                >
                   ✕
                </button>

                {/* Left: Image Side */}
                <div className="md:w-1/2 h-64 md:h-auto relative">
                   <div className="absolute inset-0 bg-black/10"></div>
                   <img src={selectedFeature.image} className="w-full h-full object-cover" alt={selectedFeature.title} />
                </div>

                {/* Right: Text Side */}
                <div className="md:w-1/2 p-10 md:p-12 flex flex-col justify-center bg-white">
                   <span className="text-[#d97706] text-xs font-bold uppercase tracking-widest mb-2">{selectedFeature.category}</span>
                   <h2 className="text-4xl font-serif text-[#1e293b] mb-6 leading-tight">{selectedFeature.title}</h2>
                   <p className="text-slate-600 leading-loose text-lg mb-8">
                      {selectedFeature.fullDetail}
                   </p>
                   <button 
                      onClick={() => setSelectedFeature(null)}
                      className="bg-[#1e293b] text-white px-8 py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-[#d97706] transition w-fit"
                   >
                      Close Details
                   </button>
                </div>
             </div>
          </div>
       )}

    </div>
  );
};

export default Explore;