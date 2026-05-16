import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Mail, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle, ChevronLeft, ShieldCheck } from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await register(formData.name, formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex font-sans selection:bg-red-500/30 overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-600/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-orange-600/5 blur-[100px] pointer-events-none animate-float" />

      {/* Left Side: Branding/Visual */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-16 overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 bg-[#0D0D0E]/50 backdrop-blur-3xl z-0" />
        
        {/* Animated Background Content */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/20 blur-[100px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/10 blur-[100px] rounded-full animate-float" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10 flex items-center gap-4 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-red-600/20">
            <GraduationCap size={28} strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-black text-white tracking-tighter">StudySphere <span className="text-red-500">AI</span></span>
        </motion.div>

        <div className="relative z-10">
          <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="w-16 h-16 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-10 shadow-glow-red"
          >
             <ShieldCheck size={32} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl font-black text-white leading-[1.1] tracking-tight mb-8"
          >
            Create your <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">neural identity.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-slate-500 text-xl max-w-md leading-relaxed font-medium"
          >
            Join the collective of high-performance learners using AI to accelerate knowledge.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="relative z-10"
        >
          <div className="p-8 bg-[#141415]/60 backdrop-blur-xl border border-white/5 rounded-[2rem] max-w-xs">
             <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-4">Core Advantage</p>
             <ul className="space-y-4">
                {['Hyper-summarization', 'Neural Quiz Engine', 'AI Learning Maps'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white text-xs font-bold">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-glow-red" />
                    {item}
                  </li>
                ))}
             </ul>
          </div>
        </motion.div>
      </div>

      {/* Right Side: Register Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 relative z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md my-auto"
        >
          <div className="mb-12">
             <button 
               onClick={() => navigate("/")}
               className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mb-8 group"
             >
                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
             </button>
             <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Establish Identity</h2>
             <p className="text-slate-500 font-medium">Begin your journey to academic mastery.</p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center gap-3 text-sm font-bold"
              >
                <AlertCircle size={18} /> {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Full Legal Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-slate-500 group-focus-within:text-red-500 transition-colors">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-[#141415] border border-white/5 rounded-2xl py-4 pl-14 pr-5 text-white outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/5 transition-all font-medium placeholder:text-slate-700"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Neural Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-slate-500 group-focus-within:text-red-500 transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  type="email" 
                  required
                  placeholder="name@university.edu"
                  className="w-full bg-[#141415] border border-white/5 rounded-2xl py-4 pl-14 pr-5 text-white outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/5 transition-all font-medium placeholder:text-slate-700"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Security Key</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-slate-500 group-focus-within:text-red-500 transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#141415] border border-white/5 rounded-2xl py-4 pl-14 pr-14 text-white outline-none focus:border-red-500/50 focus:ring-4 focus:ring-red-500/5 transition-all font-medium placeholder:text-slate-700"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-5 flex items-center text-slate-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm shadow-xl shadow-red-600/20 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 disabled:shadow-none mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Establish Account <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-500 text-sm font-medium">
            Already established?{" "}
            <Link to="/login" className="text-red-500 font-black uppercase tracking-widest text-[10px] hover:text-red-400 transition-colors ml-2">Authorize Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
