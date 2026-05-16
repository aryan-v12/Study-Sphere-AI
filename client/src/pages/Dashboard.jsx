import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, BookOpen, History, LogOut, 
  Clock, Target, Flame, CheckCircle2, ChevronRight, Sparkles
} from "lucide-react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [dashboardStats, setDashboardStats] = useState({
    totalStudyTime: 0,
    totalQuizzesTaken: 0,
    avgScore: 0,
    streak: 0
  });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    api.get("/progress/overview")
      .then((res) => setDashboardStats(res.data.stats))
      .catch(console.error);

    api.get("/progress/chart-data")
      .then((res) => setChartData(res.data.chartData))
      .catch(console.error);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const quickActions = [
    { title: "Upload Material",   desc: "Process PDFs with AI",     path: "/materials",   icon: <BookOpen size={18} /> },
    { title: "Start Quiz",        desc: "Test your knowledge",      path: "/materials",   icon: <CheckCircle2 size={18} /> },
    { title: "Learning Paths",    desc: "Personalized roadmaps",    path: "/materials",   icon: <Sparkles size={18} /> },
    { title: "Quiz History",      desc: "Review past performance",  path: "/quiz/history",icon: <History size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-[#0A0A0B] font-sans overflow-hidden relative selection:bg-red-500/30">
      {/* Premium Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-600/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/5 blur-[100px] pointer-events-none animate-float" />
      
      {/* ── Sidebar ────────────────────────────────────────────── */}
      <aside className="w-24 border-r border-white/5 bg-[#0D0D0E]/80 backdrop-blur-2xl flex flex-col items-center py-8 z-20 relative">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white mb-12 font-black text-2xl shadow-lg shadow-red-600/20"
        >
          S
        </motion.div>
        
        <div className="flex flex-col gap-8 flex-1 w-full items-center">
          {[
            { icon: <LayoutDashboard size={24} />, path: "/dashboard", active: true },
            { icon: <BookOpen size={24} />, path: "/materials" },
            { icon: <History size={24} />, path: "/quiz/history" },
          ].map((item, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(item.path)}
              className={`p-4 rounded-2xl transition-all duration-300 relative group ${
                item.active 
                ? "text-red-500 bg-red-500/10 shadow-inner shadow-red-500/5" 
                : "text-slate-500 hover:text-white"
              }`}
            >
              {item.active && <motion.div layoutId="active-pill" className="absolute inset-0 border border-red-500/20 rounded-2xl" />}
              {item.icon}
              <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.path.split('/').pop().toUpperCase()}
              </div>
            </motion.button>
          ))}
        </div>

        <motion.button 
          whileHover={{ scale: 1.1, color: "#EF4444" }}
          onClick={handleLogout} 
          className="p-4 text-slate-500 transition-colors mt-auto"
        >
          <LogOut size={24} />
        </motion.button>
      </aside>

      {/* ── Main Content Area ──────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        
        {/* Header */}
        <header className="h-24 border-b border-white/5 bg-[#0D0D0E]/40 backdrop-blur-md flex items-center justify-between px-10 z-10">
          <div className="flex flex-col">
            <h2 className="text-2xl font-black font-display text-white tracking-tight">Dashboard</h2>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">System Overview & Analytics</p>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-none">{user?.name}</p>
                <p className="text-[10px] text-slate-500 font-medium mt-1.5">{user?.email}</p>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-red-600 rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="w-12 h-12 rounded-2xl bg-[#1A1A1B] border border-white/10 flex items-center justify-center text-white font-black shadow-2xl relative z-10 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent" />
                  {user?.name?.charAt(0).toUpperCase() ?? "U"}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            
            {/* Stat Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {[
                { label: "Total Study Time", value: `${dashboardStats.totalStudyTime} min`, icon: <Clock size={20}/>, color: "from-red-500/20" },
                { label: "Quizzes Taken",    value: dashboardStats.totalQuizzesTaken,       icon: <CheckCircle2 size={20}/>, color: "from-orange-500/20" },
                { label: "Average Score",    value: `${dashboardStats.avgScore}%`,          icon: <Target size={20}/>, color: "from-red-600/20" },
                { label: "Study Streak",     value: `${dashboardStats.streak} Days`,        icon: <Flame size={20}/>, color: "from-orange-600/20" },
              ].map((stat, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 hover:border-red-500/20 transition-all group relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="flex justify-between items-start mb-8 relative z-10">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-red-500 border border-white/5 group-hover:border-red-500/30 transition-all">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-4xl font-black font-display text-white group-hover:scale-105 transition-transform origin-left">{stat.value}</h3>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Chart & Side Panel Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
              
              {/* Area Chart */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2 bg-[#141415]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8">
                   <div className="w-24 h-24 bg-red-600/5 blur-3xl rounded-full" />
                </div>
                <div className="mb-10 flex justify-between items-center relative z-10">
                  <div>
                    <h2 className="text-xl font-black font-display text-white">Performance Analytics</h2>
                    <p className="text-xs text-slate-500 font-medium mt-1">Real-time engagement metrics and score trends.</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Live Feed</span>
                  </div>
                </div>
                <div className="flex-1 min-h-[350px] w-full relative z-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="#222" fontSize={10} tickLine={false} axisLine={false} dy={15} tick={{fill: '#444', fontWeight: 600}} />
                      <YAxis stroke="#222" fontSize={10} tickLine={false} axisLine={false} tick={{fill: '#444', fontWeight: 600}} />
                      <Tooltip 
                        cursor={{ stroke: '#EF4444', strokeWidth: 1, strokeDasharray: '4 4' }}
                        contentStyle={{ 
                          backgroundColor: '#0D0D0E', 
                          borderColor: '#222', 
                          borderRadius: '16px', 
                          color: '#FFF',
                          fontSize: '12px',
                          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                        itemStyle={{ color: '#EF4444', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="score" stroke="#EF4444" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" animationDuration={2000} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Side Panel (Quick Actions) */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1 bg-[#141415]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10"
              >
                <div className="mb-10">
                  <h2 className="text-xl font-black font-display text-white">Quick Access</h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">Jump back into your study modules.</p>
                </div>
                <div className="flex flex-col gap-4">
                  {quickActions.map((action, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 5, backgroundColor: "rgba(239, 68, 68, 0.05)" }}
                      onClick={() => navigate(action.path)}
                      className="group cursor-pointer p-6 rounded-[1.5rem] border border-white/5 hover:border-red-500/20 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-red-500 group-hover:bg-red-500/10 transition-all">
                          {action.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-white group-hover:text-red-500 transition-colors">{action.title}</h3>
                          <p className="text-[10px] text-slate-500 font-medium mt-0.5">{action.desc}</p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-slate-600 group-hover:text-red-500 transition-colors" />
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-10 p-6 bg-gradient-to-br from-red-600 to-orange-600 rounded-[1.5rem] relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <p className="text-white/80 text-[10px] font-black uppercase tracking-widest mb-1">Upgrade</p>
                    <h4 className="text-white font-bold text-sm">StudySphere Pro</h4>
                    <p className="text-white/60 text-[10px] mt-2">Unlock unlimited AI summaries and advanced learning roadmaps.</p>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
