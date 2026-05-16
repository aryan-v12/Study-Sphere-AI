import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, BrainCircuit, Map, LayoutDashboard, History, LogOut, BookOpen,
  ChevronRight, Sparkles, AlertCircle, Search, Download, Share2
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import html2pdf from "html2pdf.js";

export default function MaterialDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("summary");
  const [isSharing, setIsSharing] = useState(false);
  
  // Tab-specific states
  const [summary, setSummary] = useState("");
  const [roadmap, setRoadmap] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    api.get(`/materials/${id}`)
      .then(res => {
        setMaterial(res.data.material);
        setSummary(res.data.material.summary || "");
        setRoadmap(res.data.material.roadmap || "");
        setLoading(false);
      })
      .catch(() => {
        setError("Material not found.");
        setLoading(false);
      });
  }, [id]);

  const handleGenerateSummary = async () => {
    try {
      setIsGenerating(true);
      const res = await api.post("/ai/summarize", { materialId: id });
      setSummary(res.data.summary.content);
    } catch (err) {
      alert("AI Generation failed. Check your API limits.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateRoadmap = async () => {
    try {
      setIsGenerating(true);
      const res = await api.post("/ai/learning-path", { materialId: id });
      setRoadmap(res.data.path.roadmap);
    } catch (err) {
      alert("AI Generation failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  const startQuiz = async () => {
    try {
      setIsGenerating(true);
      // 1. Generate Questions
      const genRes = await api.post("/ai/generate-questions", { materialId: id });
      const questionSetId = genRes.data.questionSet._id;
      
      // 2. Start Session
      const sessionRes = await api.post("/quiz/start", { questionSetId });
      navigate(`/quiz/${sessionRes.data.sessionId}`);
    } catch (err) {
      alert("Failed to generate quiz. " + (err.response?.data?.message || ""));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const element = document.getElementById('pdf-content');
    if (!element) return;

    const opt = {
      margin:       1,
      filename:     `${material?.originalName.split('.')[0]}_StudySphere_Notes.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#0A0A0B' },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // New way to handle the original download if needed, but per user request, 
    // we focus on generating a PDF of the AI content.
    html2pdf().set(opt).from(element).save();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsSharing(true);
    setTimeout(() => setIsSharing(false), 2000);
  };

  if (loading) return (
    <div className="flex h-screen bg-[#0A0A0B] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center animate-pulse">
           <Search size={32} className="text-red-600" />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Syncing Intelligence...</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#0A0A0B] font-sans overflow-hidden relative selection:bg-red-500/30 text-slate-300">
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
          <motion.button onClick={() => navigate("/quiz/history")} className="p-4 text-slate-500 hover:text-white transition-all">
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
          <div className="flex flex-col max-w-xl">
            <h2 className="text-xl font-black font-display text-white truncate" title={material?.originalName}>
              {material?.originalName}
            </h2>
            <div className="flex items-center gap-4 mt-2">
               <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest px-2 py-1 bg-white/5 rounded-md border border-white/5">{material?.fileType}</span>
               <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{material?.wordCount} Words Indexed</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <button 
               onClick={handleShare}
               className={`p-3 transition-all rounded-xl border flex items-center gap-2 ${isSharing ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-white/5 border-white/5 text-slate-500 hover:text-white'}`}
             >
                <Share2 size={18} />
                {isSharing && <span className="text-[10px] font-black uppercase tracking-widest">Copied!</span>}
             </button>
             <button 
               onClick={handleDownload}
               className="p-3 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-xl border border-white/5"
             >
                <Download size={18} />
             </button>
             <div className="h-8 w-px bg-white/10 mx-2" />
             <div className="w-12 h-12 rounded-2xl bg-[#1A1A1B] border border-white/10 flex items-center justify-center text-white font-black overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent" />
                {user?.name?.charAt(0).toUpperCase() ?? "U"}
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            
            {/* AI Control Center */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                { 
                  id: "summary", 
                  title: "AI Summarizer", 
                  icon: <FileText size={20} />, 
                  desc: "Core concepts & insights",
                  action: handleGenerateSummary,
                  exists: !!summary 
                },
                { 
                  id: "quiz", 
                  title: "Quiz Forge", 
                  icon: <BrainCircuit size={20} />, 
                  desc: "Test active recall",
                  action: startQuiz,
                  exists: false
                },
                { 
                  id: "roadmap", 
                  title: "Learning Map", 
                  icon: <Map size={20} />, 
                  desc: "Personalized path",
                  action: handleGenerateRoadmap,
                  exists: !!roadmap 
                },
              ].map((tab) => (
                <motion.button
                  whileHover={{ y: -5 }}
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (!tab.exists && tab.id !== 'quiz') tab.action();
                  }}
                  className={`relative p-8 rounded-[2rem] border transition-all text-left group overflow-hidden ${
                    activeTab === tab.id 
                    ? "bg-[#141415] border-red-500/30 ring-1 ring-red-500/20 shadow-2xl shadow-red-500/5" 
                    : "bg-[#141415]/40 border-white/5 hover:border-red-500/20"
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${activeTab === tab.id ? "bg-red-500 text-white shadow-glow-red" : "bg-white/5 text-slate-500 group-hover:text-red-500 group-hover:bg-red-500/10"}`}>
                      {tab.icon}
                    </div>
                    {activeTab === tab.id && (
                      <motion.div layoutId="active-dot" className="w-2 h-2 rounded-full bg-red-500 shadow-glow-red" />
                    )}
                  </div>
                  <div className="relative z-10">
                    <h3 className={`font-black uppercase tracking-widest text-[10px] mb-1 ${activeTab === tab.id ? "text-red-500" : "text-slate-500"}`}>Module 0{tab.id === 'summary' ? '1' : tab.id === 'quiz' ? '2' : '3'}</h3>
                    <h4 className="font-black text-white text-lg">{tab.title}</h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-1 uppercase tracking-widest">{tab.desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Display Area */}
            <div className="relative min-h-[500px]">
              {/* AI Processing Overlay */}
              <AnimatePresence>
                {isGenerating && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0A0A0B]/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center rounded-[2.5rem] border border-white/5"
                  >
                    <div className="relative">
                       <div className="w-24 h-24 rounded-full border-t-2 border-red-600 animate-spin" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles size={32} className="text-red-600 animate-pulse" />
                       </div>
                    </div>
                    <p className="mt-8 text-[10px] font-black uppercase tracking-[0.5em] text-red-500">Processing Neural Link...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTab}
                  id="pdf-content"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 rounded-[3rem] p-12 min-h-[500px] shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-12">
                     <Sparkles size={60} className="text-red-600 opacity-[0.03]" />
                  </div>

                  {activeTab === "summary" && (
                    <div className="prose prose-invert max-w-none relative z-10">
                      <div className="flex items-center gap-4 mb-10">
                         <div className="h-px flex-1 bg-white/5" />
                         <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em]">Synthesized Knowledge</span>
                         <div className="h-px flex-1 bg-white/5" />
                      </div>
                      {summary ? (
                        <div className="text-slate-300 leading-[1.8] font-medium space-y-6 text-lg">
                          {summary.split('\n\n').map((para, i) => (
                            <p key={i} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>{para}</p>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                           <p className="text-slate-500 font-medium mb-6">No summary generated yet.</p>
                           <button onClick={handleGenerateSummary} className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 active:scale-95">Generate Intelligence</button>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "roadmap" && (
                    <div className="prose prose-invert max-w-none relative z-10">
                      <div className="flex items-center gap-4 mb-10">
                         <div className="h-px flex-1 bg-white/5" />
                         <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em]">Personalized Trajectory</span>
                         <div className="h-px flex-1 bg-white/5" />
                      </div>
                      {roadmap ? (
                        <div className="space-y-8">
                          {roadmap.split('\n').filter(l => l.trim()).map((line, i) => (
                            <div key={i} className="flex gap-8 group">
                               <div className="flex flex-col items-center">
                                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-[10px] font-black text-slate-500 group-hover:border-red-500/30 group-hover:text-red-500 transition-all">{i + 1}</div>
                                  <div className="flex-1 w-px bg-white/5 my-2" />
                               </div>
                               <div className="pb-8">
                                  <p className="text-slate-300 leading-relaxed font-medium text-lg">{line.replace(/^\d+\.\s*/, '')}</p>
                               </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                           <p className="text-slate-500 font-medium mb-6">No learning path defined.</p>
                           <button onClick={handleGenerateRoadmap} className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 active:scale-95">Map My Journey</button>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "quiz" && (
                    <div className="flex flex-col items-center justify-center py-32 text-center relative z-10">
                      <div className="w-24 h-24 rounded-[2rem] bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 mb-10 shadow-glow-red">
                         <BrainCircuit size={48} />
                      </div>
                      <h3 className="text-3xl font-black font-display text-white mb-4">Neural Evaluation</h3>
                      <p className="text-slate-500 text-sm font-medium mb-10 max-w-md">Our AI will generate a tailored multiple-choice quiz based on this document's content to verify your retention.</p>
                      <button onClick={startQuiz} className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-2xl shadow-red-600/30 active:scale-95 flex items-center gap-3">
                         Launch Session <ChevronRight size={20} />
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
