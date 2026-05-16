import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, XCircle, ChevronRight, 
  Trophy, ArrowLeft, LayoutDashboard, History,
  BrainCircuit, AlertCircle, Sparkles, LogOut, BookOpen
} from "lucide-react";

export default function QuizSession() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    api.get(`/quiz/${sessionId}`)
      .then(res => {
        setSession(res.data.session);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load quiz session");
        setLoading(false);
      });
  }, [sessionId]);

  const handleAnswerSubmit = async () => {
    if (!selectedAnswer) return;
    
    try {
      setIsSubmitting(true);
      const res = await api.post(`/quiz/${sessionId}/answer`, {
        questionIndex: currentIndex,
        answer: selectedAnswer
      });
      
      setFeedback({
        isCorrect: res.data.isCorrect,
        explanation: res.data.explanation
      });
      
      const updatedSession = { ...session };
      updatedSession.questions[currentIndex].userAnswer = selectedAnswer;
      updatedSession.questions[currentIndex].isCorrect = res.data.isCorrect;
      setSession(updatedSession);
      
    } catch (err) {
      alert("Failed to submit answer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    setFeedback(null);
    setSelectedAnswer("");
    if (currentIndex < session.questions.length - 1) {
      setCurrentIndex(curr => curr + 1);
    }
  };

  const handleFinish = async () => {
    try {
      setIsSubmitting(true);
      const res = await api.post(`/quiz/${sessionId}/submit`);
      setSession(res.data.session);
    } catch (err) {
      alert("Failed to finish quiz.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
       <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full border-t-2 border-red-600 animate-spin" />
          <div className="text-slate-600 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Initializing Neural Session...</div>
       </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center p-6">
      <div className="bg-[#141415] border border-red-500/20 p-10 rounded-[2.5rem] text-red-500 flex flex-col items-center gap-6 max-w-md text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center">
           <AlertCircle size={32} />
        </div>
        <div>
           <h3 className="text-xl font-black text-white mb-2 tracking-tight">Sync Error</h3>
           <p className="text-slate-500 font-medium text-sm">{error}</p>
        </div>
        <button onClick={() => navigate("/dashboard")} className="bg-white/5 border border-white/5 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all">Return to Command Center</button>
      </div>
    </div>
  );

  // ─── COMPLETED STATE ───
  if (session.isCompleted) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] font-sans overflow-x-hidden relative selection:bg-red-500/30">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-600/5 blur-[120px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/5 blur-[100px] pointer-events-none animate-float" />

        <div className="max-w-4xl mx-auto py-24 px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 p-16 text-center rounded-[3rem] shadow-2xl mb-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
               <Sparkles size={120} className="text-red-600" />
            </div>
            
            <div className="w-24 h-24 mx-auto bg-red-500/10 text-red-600 flex items-center justify-center rounded-[2rem] mb-10 shadow-glow-red border border-red-500/10 relative z-10">
              <Trophy size={48} />
            </div>
            <h1 className="text-5xl font-black font-display text-white mb-4 tracking-tighter relative z-10">Session Concluded</h1>
            <p className="text-slate-500 mb-12 font-medium max-w-md mx-auto relative z-10">Neural evaluation complete. Your knowledge retention has been quantified.</p>
            
            <div className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500 mb-16 relative z-10">
              {session.score}%
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <button 
                onClick={() => navigate("/dashboard")} 
                className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-10 py-5 rounded-2xl transition-all shadow-2xl shadow-red-600/30 flex items-center gap-3 active:scale-95"
              >
                <LayoutDashboard size={18} /> Command Center
              </button>
              <button 
                onClick={() => navigate("/quiz/history")} 
                className="bg-white/5 text-white font-black uppercase tracking-widest text-[10px] px-10 py-5 rounded-2xl transition-all flex items-center gap-3 border border-white/5 hover:bg-white/10"
              >
                <History size={18} /> Archive Logs
              </button>
            </div>
          </motion.div>

          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 mb-10 flex items-center gap-4">
             <div className="h-px flex-1 bg-white/5" />
             Detailed Analytics
             <div className="h-px flex-1 bg-white/5" />
          </h2>
          
          <div className="space-y-8">
            {session.questions.map((q, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-[#141415]/60 backdrop-blur-xl border border-white/5 p-12 rounded-[2.5rem] relative overflow-hidden transition-all group`}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${q.isCorrect ? 'bg-red-600 shadow-glow-red' : 'bg-slate-800'}`} />
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Module Question 0{i + 1}</span>
                  {q.isCorrect ? <CheckCircle2 size={24} className="text-red-500" /> : <XCircle size={24} className="text-slate-700" />}
                </div>
                <h3 className="font-black text-white text-xl mb-10 leading-relaxed max-w-2xl">{q.questionText}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {q.options?.map((opt, j) => {
                    let style = "bg-white/5 text-slate-500 border border-white/5";
                    if (opt === q.correctAnswer) style = "bg-red-600/10 text-red-500 border-red-500/20";
                    else if (opt === q.userAnswer && !q.isCorrect) style = "bg-white/5 text-slate-700 border-red-900/20";
                    
                    return (
                      <div key={j} className={`px-6 py-4 rounded-xl text-sm font-bold transition-all ${style}`}>
                        {opt}
                      </div>
                    );
                  })}
                </div>
                
                <div className="pt-8 border-t border-white/5 bg-gradient-to-b from-transparent to-red-600/[0.02]">
                  <div className="flex items-start gap-4">
                     <Sparkles size={18} className="text-red-600 mt-1" />
                     <p className="text-sm text-slate-400 leading-relaxed font-medium"><span className="text-white font-black uppercase tracking-widest text-[10px] mr-3">Neural Insight:</span> {q.explanation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ─── ACTIVE QUIZ STATE ───
  const question = session.questions[currentIndex];
  const isLastQuestion = currentIndex === session.questions.length - 1;

  return (
    <div className="min-h-screen bg-[#0A0A0B] font-sans overflow-x-hidden relative selection:bg-red-500/30">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-600/5 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/5 blur-[100px] pointer-events-none animate-float" />

      <div className="max-w-4xl mx-auto py-24 px-6 relative z-10">
        {/* Header & Progress */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => navigate(-1)} 
              className="text-slate-600 hover:text-white transition-colors flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> TERMINATE SESSION
            </button>
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-red-500 border border-white/5">
                  <BrainCircuit size={20} />
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none">PROGRESS</p>
                  <p className="text-sm font-black text-white mt-1 uppercase tracking-tighter">{currentIndex + 1} OF {session.questions.length}</p>
               </div>
            </div>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / session.questions.length) * 100}%` }} 
              className="h-full bg-red-600 shadow-glow-red transition-all duration-500" 
            />
          </div>
        </div>

        {/* Question Card */}
        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#141415]/60 backdrop-blur-xl border border-white/5 p-16 rounded-[3rem] shadow-2xl mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
             <BrainCircuit size={120} className="text-white" />
          </div>
          
          <h2 className="text-3xl font-black text-white mb-16 leading-[1.2] tracking-tight relative z-10">
            {question.questionText}
          </h2>

          <div className="space-y-4 relative z-10">
            {question.options && question.options.length > 0 ? (
              question.options.map((opt, i) => {
                let btnClass = "w-full text-left px-8 py-6 rounded-[1.5rem] border transition-all duration-300 font-bold text-lg ";
                
                if (!feedback) {
                  btnClass += selectedAnswer === opt 
                    ? "border-red-500 bg-red-600 text-white shadow-2xl shadow-red-600/20" 
                    : "border-white/5 bg-white/[0.02] text-slate-500 hover:text-white hover:border-red-500/30 hover:bg-red-500/[0.02]";
                } else {
                  if (opt === question.correctAnswer) {
                    btnClass += "border-red-500 bg-red-600/10 text-red-500 shadow-glow-red/20";
                  } else if (opt === selectedAnswer && !feedback.isCorrect) {
                    btnClass += "border-slate-800 bg-transparent text-slate-700 opacity-40";
                  } else {
                    btnClass += "border-white/5 bg-transparent text-slate-800 opacity-20";
                  }
                }

                return (
                  <motion.button 
                    whileHover={!feedback ? { x: 5 } : {}}
                    key={i} 
                    disabled={!!feedback}
                    onClick={() => setSelectedAnswer(opt)}
                    className={btnClass}
                  >
                    {opt}
                  </motion.button>
                );
              })
            ) : (
              <div className="relative group">
                <input 
                  type="text"
                  className="w-full bg-[#0A0A0B] border border-white/10 rounded-2xl px-8 py-6 text-white text-xl outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/5 transition-all font-bold placeholder:text-slate-800"
                  placeholder="Input your neural response..."
                  value={selectedAnswer}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  disabled={!!feedback}
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Feedback & Actions */}
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className={`p-10 rounded-[2.5rem] border relative overflow-hidden ${feedback.isCorrect ? "bg-red-500/5 border-red-500/20 text-red-500 shadow-glow-red/5" : "bg-[#141415]/40 border-white/5 text-slate-500"}`}>
                <div className="flex items-center gap-4 mb-6">
                  {feedback.isCorrect ? <CheckCircle2 size={24} className="animate-pulse" /> : <XCircle size={24} />}
                  <h3 className="font-black uppercase tracking-[0.3em] text-xs">
                    {feedback.isCorrect ? "PRECISION EVALUATED" : "NEURAL MISMATCH"}
                  </h3>
                </div>
                <p className="text-base leading-relaxed font-medium opacity-80">{feedback.explanation}</p>
                <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                   <Sparkles size={60} />
                </div>
              </div>
              
              {isLastQuestion ? (
                <button 
                  onClick={handleFinish} 
                  disabled={isSubmitting} 
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-red-600/30 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? "FINALIZING UPLOAD..." : "CONCLUDE SESSION"}
                </button>
              ) : (
                <button 
                  onClick={handleNext} 
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-red-600/30 transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  PROCEED TO NEXT MODULE <ChevronRight size={20} />
                </button>
              )}
            </motion.div>
          ) : (
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleAnswerSubmit} 
              disabled={!selectedAnswer || isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-red-600/30 transition-all disabled:opacity-50 disabled:shadow-none active:scale-95"
            >
              {isSubmitting ? "ANALYZING RESPONSE..." : "AUTHORIZE ANSWER"}
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
