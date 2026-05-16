import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, FileText, Trash2, BookOpen, BrainCircuit, 
  Map, LayoutDashboard, History, LogOut, GraduationCap,
  AlertCircle, ChevronRight, Search, Filter
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function MaterialsDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const fetchMaterials = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/materials");
      setMaterials(res.data.materials);
    } catch (err) {
      setError("Failed to load materials.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMaterials();
  }, [fetchMaterials]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf" && file.type !== "text/plain") {
      setError("Only PDF and TXT files are allowed.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setError("");
      setUploadProgress(0);

      await api.post("/materials/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(percentCompleted);
        },
      });

      fetchMaterials();
      setUploadProgress(0);
    } catch (err) {
      setError(err.response?.data?.message || "File upload failed.");
      setUploadProgress(0);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this material?")) return;
    try {
      await api.delete(`/materials/${id}`);
      setMaterials(materials.filter((m) => m.id !== id));
    } catch (err) {
      setError("Failed to delete material.");
    }
  };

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
          <motion.button onClick={() => navigate("/materials")} className="p-4 text-red-500 bg-red-500/10 rounded-2xl relative shadow-inner shadow-red-500/5">
            <motion.div layoutId="active-pill" className="absolute inset-0 border border-red-500/20 rounded-2xl" />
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
          <div className="flex flex-col">
            <h2 className="text-2xl font-black font-display text-white tracking-tight">Repository</h2>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Manage Study Materials</p>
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
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-8 p-6 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center gap-4 text-sm font-bold"
                >
                  <AlertCircle size={20} /> {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Upload Section */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1"
              >
                <div className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 h-full flex flex-col items-center text-center group sticky top-0">
                  <div className="w-20 h-20 rounded-[2rem] bg-red-500/10 text-red-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-red-500/5 border border-red-500/10">
                    <Upload size={32} />
                  </div>
                  <h3 className="text-2xl font-black font-display text-white mb-4">Add Document</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed mb-10">
                    Upload textbooks, notes, or research papers. Our AI will index them for instant recall.
                  </p>

                  <label className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black uppercase tracking-widest cursor-pointer transition-all shadow-xl shadow-red-600/20 flex items-center justify-center gap-3 active:scale-95">
                    Select Files
                    <input type="file" className="hidden" accept=".pdf,.txt" onChange={handleFileUpload} />
                  </label>
                  
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-6">PDF / TXT • MAX 10MB</p>

                  {uploadProgress > 0 && (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      className="mt-10 w-full"
                    >
                      <div className="h-2 bg-[#1A1A1B] rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-red-600 shadow-glow-red" 
                          initial={{ width: 0 }}
                          animate={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-red-500 mt-3 font-black uppercase tracking-[0.2em]">
                        Processing Intelligence: {uploadProgress}%
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Materials List */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-8 px-4">
                  <div className="flex items-center gap-4">
                    <h2 className="text-xl font-black font-display text-white">Your Files</h2>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-black text-slate-400 uppercase tracking-widest border border-white/5">{materials.length} Items</span>
                  </div>
                </div>
                
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-32 text-slate-600 font-black uppercase tracking-widest text-[10px] animate-pulse">
                    <Search size={40} className="mb-4 opacity-20" />
                    Syncing Cloud Repository...
                  </div>
                ) : materials.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-32 bg-[#141415]/40 border border-dashed border-white/5 rounded-[2.5rem]"
                  >
                    <p className="font-bold text-white text-lg mb-2">No documents found</p>
                    <p className="text-sm text-slate-500">Your uploaded files will appear here.</p>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {materials.map((material, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={material.id} 
                        className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 p-8 rounded-[2rem] hover:border-red-500/20 transition-all group relative overflow-hidden"
                      >
                        <div className="flex items-start justify-between mb-8 relative z-10">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl ${material.fileType === 'pdf' ? 'bg-red-500/10 text-red-500 border border-red-500/10' : 'bg-orange-500/10 text-orange-500 border border-orange-500/10'}`}>
                            {material.fileType === 'pdf' ? <FileText size={24} /> : <BookOpen size={24} />}
                          </div>
                          <button
                            onClick={() => handleDelete(material.id)}
                            className="p-3 text-slate-600 hover:text-red-500 transition-colors bg-white/5 rounded-xl border border-white/5"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>

                        <div className="relative z-10">
                          <h4 className="font-black text-white truncate text-lg mb-2 group-hover:text-red-500 transition-colors" title={material.originalName}>
                            {material.originalName}
                          </h4>
                          <div className="flex flex-wrap gap-x-4 gap-y-2">
                             <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                                {material.fileSizeFormatted}
                             </span>
                             <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                                {material.wordCount} Words
                             </span>
                          </div>
                        </div>
                        
                        <div className="mt-8 flex gap-3 pt-8 border-t border-white/5 relative z-10">
                          <button 
                            onClick={() => navigate(`/materials/${material.id}`)}
                            className="flex-1 text-[10px] font-black uppercase tracking-[0.2em] text-white bg-white/5 hover:bg-red-600 transition-all py-4 rounded-xl border border-white/5 hover:border-red-600 shadow-lg hover:shadow-red-600/20 flex items-center justify-center gap-2"
                          >
                            AI Summary <ChevronRight size={14} />
                          </button>
                        </div>
                        
                        {/* Subtle background gradient on hover */}
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-600/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
