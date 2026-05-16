import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, BookOpen, History, LogOut, 
  ChevronRight, Calendar, ClipboardCheck, AlertCircle, Search, Trophy, ArrowRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function QuizHistory() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/quiz/history")
      .then(res => {
        setHistory(res.data.history);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load quiz history.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex h-screen bg-[#0A0A0B] font-sans overflow-hidden relative selection:bg-red-500/30">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-600/5 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/5 blur-[100px] pointer-events-none animate-float" />

      {/* ── Sidebar ────────────────────────────────────────────── */}
      <aside className="w-24 border-r border-white/5 bg-[#0D0D0E]/80 backdrop-blur-2xl flex flex-col items-center py-8 z-20 relative">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/dashboard")}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white mb-12 font-black text-2xl shadow-lg shadow-red-600/20 cursor-pointer"
        >
          S
        </motion.div>
        
        <div className="flex flex-col gap-8 flex-1 w-full items-center">
          <motion.button onClick={() => navigate("/dashboard")} className="p-4 text-slate-500 hover:text-white transition-all">
            <LayoutDashboard size={24} />
          </motion.button>
          <motion.button onClick={() => navigate("/materials")} className="p-4 text-slate-500 hover:text-white transition-all">
            <BookOpen size={24} />
          </motion.button>
          <motion.button onClick={() => navigate("/quiz/history")} className="p-4 text-red-500 bg-red-500/10 rounded-2xl relative shadow-inner shadow-red-500/5">
             <motion.div layoutId="active-pill" className="absolute inset-0 border border-red-500/20 rounded-2xl" />
             <History size={24} />
          </motion.button>
        </div>

        <motion.button onClick={() => logout().then(() => navigate("/"))} className="p-4 text-slate-500 hover:text-red-500 transition-colors mt-auto">
          <LogOut size={24} />
        </motion.button>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <header className="h-24 border-b border-white/5 bg-[#0D0D0E]/40 backdrop-blur-md flex items-center justify-between px-10 z-10">
          <div className="flex flex-col">
            <h2 className="text-2xl font-black font-display text-white tracking-tight">Archives</h2>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Session History & Scores</p>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-none">{user?.name}</p>
                <p className="text-[10px] text-slate-500 font-medium mt-1.5">{user?.email}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#1A1A1B] border border-white/10 flex items-center justify-center text-white font-black shadow-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent" />
                {user?.name?.charAt(0).toUpperCase() ?? "U"}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center gap-4 text-sm font-bold"
              >
                <AlertCircle size={20} /> {error}
              </motion.div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center py-40 text-slate-600 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">
                <History size={40} className="mb-4 opacity-20" />
                Retrieving Session Logs...
              </div>
            ) : history.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-40 bg-[#141415]/40 border border-dashed border-white/5 rounded-[3rem] flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center text-slate-600 mb-8 border border-white/5">
                   <Trophy size={32} />
                </div>
                <h3 className="text-xl font-black font-display text-white mb-2">No Sessions Yet</h3>
                <p className="text-sm text-slate-500 max-w-xs leading-relaxed">Take your first AI-generated quiz to see your performance history here.</p>
                <button onClick={() => navigate("/materials")} className="mt-8 bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-red-600/20 hover:bg-red-700 transition-all flex items-center gap-2 group">
                   Go to Materials <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {history.map((quiz, i) => (
                  <motion.div
                    key={quiz._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => navigate(`/quiz/${quiz._id}`)}
                    className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 p-10 rounded-[2.5rem] hover:border-red-500/20 transition-all group cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-8">
                        <History size={60} className="text-white/5 rotate-[-15deg] group-hover:text-red-500/5 transition-colors" />
                    </div>

                    <div className="flex justify-between items-start mb-10 relative z-10">
                      <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl font-black shadow-2xl transition-all group-hover:scale-110 ${
                        quiz.score >= 80 ? "bg-red-500/10 text-red-500 border border-red-500/10" :
                        quiz.score >= 50 ? "bg-orange-500/10 text-orange-500 border border-orange-500/10" :
                        "bg-white/5 text-slate-600 border border-white/5"
                      }`}>
                        {quiz.score}%
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest group-hover:text-slate-400 transition-colors">
                          <Calendar size={14} />
                          {new Date(quiz.completedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="relative z-10">
                      <h3 className="font-black text-white text-xl mb-2 group-hover:text-red-500 transition-colors line-clamp-1">
                        {quiz.materialId ? quiz.materialId.originalName : "Custom Neural Session"}
                      </h3>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Mastery Level: {quiz.score >= 80 ? 'Elite' : quiz.score >= 50 ? 'Developing' : 'Review Needed'}</p>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-10 pt-10 border-t border-white/5 relative z-10">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <ClipboardCheck size={16} className="text-red-500" />
                        {quiz.questions.length} Concepts Evaluated
                      </div>
                      <div className="ml-auto text-red-500 group-hover:translate-x-2 transition-transform">
                        <ChevronRight size={24} />
                      </div>
                    </div>
                    
                    {/* Subtle glow on hover */}
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-600/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
