import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, FileText, BrainCircuit, TrendingUp, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0A0A0B] overflow-x-hidden font-sans selection:bg-red-500/30">
      {/* Premium Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-red-600/10 blur-[150px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-600/5 blur-[120px] pointer-events-none animate-float" />
      
      {/* ── Navbar ────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full border-b border-white/5 backdrop-blur-2xl bg-[#0A0A0B]/60 z-50">
        <div className="max-w-7xl mx-auto px-10 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-red-600/20">
              <GraduationCap size={28} strokeWidth={2.5} />
            </div>
            <span className="font-black font-display text-2xl text-white tracking-tighter">
              StudySphere <span className="text-red-500">AI</span>
            </span>
          </div>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => navigate("/login")}
              className="text-slate-400 hover:text-white transition-colors font-black uppercase tracking-widest text-xs"
            >
              Authorize
            </button>
            <button 
              onClick={() => navigate("/register")}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-red-600/20 active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ──────────────────────────────────────────── */}
      <main className="relative pt-48 pb-32 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#141415] border border-white/5 mb-12 shadow-2xl"
          >
            <Sparkles size={16} className="text-red-500 animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase">Neural Learning Engine v2.0</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black font-display text-white leading-[1] mb-8 tracking-tight"
          >
            Bridge the gap between <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Reading & Mastery.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-500 leading-relaxed mb-12 max-w-3xl mx-auto font-medium"
          >
            Upload textbooks, lecture notes, or research papers. Our AI instantly transforms static content into active-recall quizzes and chronological learning maps.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => navigate("/register")} 
              className="bg-red-600 hover:bg-red-700 text-white w-full sm:w-auto px-12 py-6 rounded-[2rem] text-sm font-black uppercase tracking-widest transition-all shadow-2xl shadow-red-600/30 flex items-center justify-center gap-3 active:scale-95 group"
            >
              Establish Identity <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => window.scrollTo({ top: 900, behavior: 'smooth' })} 
              className="bg-[#141415] border border-white/5 text-white hover:border-red-500 w-full sm:w-auto px-12 py-6 rounded-[2rem] text-sm font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-3"
            >
              Explore Intelligence
            </button>
          </motion.div>
        </div>

        {/* ── Features Grid ───────────────────────────────────────── */}
        <div className="mt-48 grid md:grid-cols-3 gap-10">
          {[
            {
              icon: <FileText size={32} />,
              title: "Hyper-Summaries",
              desc: "Convert massive documents into high-density conceptual insights in milliseconds."
            },
            {
              icon: <BrainCircuit size={32} />,
              title: "Neural Quizzing",
              desc: "Evaluate your retention with AI-generated sessions that adapt to your knowledge gaps."
            },
            {
              icon: <TrendingUp size={32} />,
              title: "Trajectory Mapping",
              desc: "Chronological roadmaps built from your data to ensure a linear path to expertise."
            }
          ].map((feat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 p-12 rounded-[3rem] hover:border-red-500/20 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8">
                 <div className="w-24 h-24 bg-red-600/5 blur-3xl rounded-full" />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-red-500/5 border border-red-500/10 relative z-10">
                {feat.icon}
              </div>
              <h3 className="text-2xl font-black font-display text-white mb-4 relative z-10">{feat.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium text-sm relative z-10">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Proof Section ───────────────────────────────────────── */}
        <div className="mt-48 flex flex-col items-center">
            <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.5em] mb-12">Engine Capabilities</h3>
            <div className="flex flex-wrap justify-center gap-12 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all">
                {['Hyper-Response', 'Multi-Model Processing', '99.9% Accuracy', 'Context Awareness'].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                     <CheckCircle2 size={16} className="text-red-600" />
                     <span className="text-white font-black uppercase tracking-widest text-[10px]">{text}</span>
                  </div>
                ))}
            </div>
        </div>
      </main>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 bg-[#0D0D0E] mt-32 relative z-10">
        <div className="max-w-7xl mx-auto px-10 py-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
               <GraduationCap size={32} className="text-red-600" />
               <span className="font-black font-display text-2xl text-white">StudySphere AI</span>
            </div>
            <p className="text-slate-600 text-xs font-medium max-w-xs text-center md:text-left">Accelerating human knowledge through specialized artificial intelligence.</p>
          </div>
          
          <div className="flex gap-16">
            <div className="flex flex-col gap-4 text-center md:text-left">
               <span className="text-[10px] font-black text-white uppercase tracking-widest">Product</span>
               <a href="#" className="text-slate-600 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-widest">Syllabus</a>
               <a href="#" className="text-slate-600 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-widest">Neural Maps</a>
            </div>
            <div className="flex flex-col gap-4 text-center md:text-left">
               <span className="text-[10px] font-black text-white uppercase tracking-widest">Legal</span>
               <a href="#" className="text-slate-600 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-widest">Privacy</a>
               <a href="#" className="text-slate-600 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-widest">Terms</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-10 py-8 border-t border-white/5 flex justify-center">
            <p className="text-slate-700 text-[10px] font-black uppercase tracking-[0.2em]">© {new Date().getFullYear()} Neural Learning Labs • All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
}
