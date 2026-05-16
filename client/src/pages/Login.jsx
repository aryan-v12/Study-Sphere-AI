import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, ChevronLeft } from "lucide-react";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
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
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl font-black text-white leading-[1.1] tracking-tight mb-8"
          >
            Bridge the gap <br /> 
            between <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">reading & mastery.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-slate-500 text-xl max-w-md leading-relaxed font-medium"
          >
            Access your personalized neural learning environment.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="relative z-10 flex items-center gap-6"
        >
          <div className="flex -space-x-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0A0A0B] bg-[#1A1A1B] flex items-center justify-center text-[10px] font-black text-slate-500">
                  U{i}
               </div>
             ))}
          </div>
          <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Trusted by 10k+ Learners</p>
        </motion.div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-12">
             <button 
               onClick={() => navigate("/")}
               className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mb-8 group"
             >
                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
             </button>
             <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Welcome Back</h2>
             <p className="text-slate-500 font-medium">Continue your journey to academic excellence.</p>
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

          <form onSubmit={handleSubmit} className="space-y-6">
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
              <div className="flex items-center justify-between ml-4 mr-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Security Key</label>
                <Link to="#" className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:text-red-400 transition-colors">Forgot?</Link>
              </div>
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
                <>Authorize Access <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-500 text-sm font-medium">
            New to the sphere?{" "}
            <Link to="/register" className="text-red-500 font-black uppercase tracking-widest text-[10px] hover:text-red-400 transition-colors ml-2">Establish Identity</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
