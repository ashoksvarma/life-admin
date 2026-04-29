import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, DollarSign, Tag, ListChecks, Sparkles, ChevronLeft, Save, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";

import { generateTaskBreakdown } from "../lib/gemini";

export default function AddTask() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'details' | 'breakdown'>('details');
  const [isGenerating, setIsGenerating] = useState(false);
  const [steps, setSteps] = useState<string[]>([]);
  const [taskData, setTaskData] = useState({
    title: "",
    category: "bill",
    dueDate: "",
    amount: "",
    isRecurring: false,
    recurrenceFrequency: 'monthly' as 'monthly' | 'yearly' | 'one-time'
  });

  const handleGenerateSteps = async () => {
    if (!taskData.title) return;
    setIsGenerating(true);
    const result = await generateTaskBreakdown(taskData.title);
    setSteps(result);
    setIsGenerating(false);
  };

  const CATEGORIES = [
    { id: 'bill', label: 'Bill' },
    { id: 'subscription', label: 'Subscription' },
    { id: 'document', label: 'License/Doc' },
    { id: 'general', label: 'Other Task' },
  ];

  const handleSave = () => {
    if (!taskData.title) return;
    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      isCompleted: false,
      steps: steps.map((s, i) => ({ id: i.toString(), text: s, isCompleted: false })),
      priority: 'medium',
      tags: []
    };
    
    try {
      const existing = JSON.parse(localStorage.getItem('tasks') || '[]');
      localStorage.setItem('tasks', JSON.stringify([newTask, ...existing]));
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8 bg-background -mx-6 px-6 py-6 min-h-screen rounded-t-[40px] shadow-[0_-20px_40px_rgba(0,0,0,0.2)]">
       <header className="flex items-center justify-between">
         <button onClick={() => navigate(-1)} className="p-2 bg-slate-800 rounded-xl text-slate-400">
           <ChevronLeft size={20} />
         </button>
         <h2 className="text-xl font-bold">New Responsibility</h2>
         <button className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl font-bold text-xs uppercase tracking-widest">
           Draft
         </button>
       </header>

       {/* Form Tabs */}
       <div className="flex bg-slate-900 border border-border p-1.5 rounded-2xl">
         <button 
           onClick={() => setActiveTab('details')}
           className={cn("flex-1 py-3 rounded-xl text-sm font-bold transition-all", activeTab === 'details' ? "bg-slate-800 shadow-sm text-foreground" : "text-muted-foreground")}
         >
           Basic Info
         </button>
         <button 
           onClick={() => setActiveTab('breakdown')}
           className={cn("flex-1 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2", activeTab === 'breakdown' ? "bg-slate-800 shadow-sm text-foreground" : "text-muted-foreground")}
         >
           <Sparkles size={16} className="text-emerald-500" />
           AI Steps
         </button>
       </div>

       <AnimatePresence mode="wait">
         {activeTab === 'details' ? (
           <motion.div 
             key="details"
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: 20 }}
             className="space-y-6"
           >
             <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">What is it?</label>
               <input 
                 type="text" 
                 placeholder="e.g. Renew Passport"
                 className="w-full text-xl font-bold bg-slate-900 border border-border rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-700 transition-all text-foreground"
                 value={taskData.title}
                 onChange={(e) => setTaskData({...taskData, title: e.target.value})}
               />
             </div>

             <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Category</label>
               <div className="grid grid-cols-2 gap-3">
                 {CATEGORIES.map(cat => (
                   <button 
                     key={cat.id}
                     onClick={() => setTaskData({...taskData, category: cat.id})}
                     className={cn(
                       "py-4 rounded-2xl border transition-all text-sm font-bold",
                       taskData.category === cat.id ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" : "bg-slate-900 border-border text-muted-foreground"
                     )}
                   >
                     {cat.label}
                   </button>
                 ))}
               </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Due Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                      type="date"
                      className="w-full bg-slate-900 border border-border rounded-2xl p-4 pl-12 text-sm font-bold focus:ring-2 focus:ring-primary/20 text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Amount ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                      type="number"
                      placeholder="0.00"
                      className="w-full bg-slate-900 border border-border rounded-2xl p-4 pl-12 text-sm font-bold focus:ring-2 focus:ring-primary/20 text-foreground"
                    />
                  </div>
                </div>
             </div>

             <div className="flex items-center justify-between bg-slate-900 border border-border p-4 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center border border-border">
                    <Tag size={20} className="text-slate-500" />
                  </div>
                  <span className="font-bold text-sm">Recurring Responsibility</span>
                </div>
                <button 
                  onClick={() => setTaskData({...taskData, isRecurring: !taskData.isRecurring})}
                  className={cn("w-12 h-6 rounded-full transition-all relative p-1", taskData.isRecurring ? "bg-emerald-500" : "bg-slate-700")}
                >
                   <div className={cn("w-4 h-4 bg-white rounded-full transition-all", taskData.isRecurring ? "translate-x-6" : "")}></div>
                </button>
             </div>

             <AnimatePresence>
               {taskData.isRecurring && (
                 <motion.div 
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: 'auto', opacity: 1 }}
                   exit={{ height: 0, opacity: 0 }}
                   className="overflow-hidden space-y-2"
                 >
                   <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Frequency</label>
                   <div className="grid grid-cols-3 gap-2">
                     {['one-time', 'monthly', 'yearly'].map((freq) => (
                       <button
                         key={freq}
                         onClick={() => setTaskData({...taskData, recurrenceFrequency: freq as any})}
                         className={cn(
                           "py-3 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all",
                           taskData.isRecurring && (taskData as any).recurrenceFrequency === freq 
                             ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" 
                             : "bg-slate-900 border-border text-muted-foreground"
                         )}
                       >
                         {freq}
                       </button>
                     ))}
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>
           </motion.div>
         ) : (
           <motion.div 
             key="breakdown"
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
             className="space-y-6"
           >
             <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6 text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h4 className="font-bold flex items-center gap-2 text-emerald-400">
                   <Sparkles size={18} /> Smart Breakdown
                 </h4>
                 <p className="text-slate-300 text-xs mt-2 leading-relaxed font-medium">
                   {isGenerating 
                     ? "Analyzing your task to create a personalized plan..." 
                     : steps.length > 0 
                       ? "Personalized plan generated! You can edit these steps below."
                       : `Our AI will analyze "${taskData.title || 'this task'}" and create a step-by-step plan for you.`}
                 </p>
                 {!isGenerating && steps.length === 0 && (
                   <button 
                     onClick={handleGenerateSteps}
                     className="mt-4 bg-emerald-500 text-slate-950 font-bold px-6 py-2 rounded-xl text-sm hover:bg-emerald-400 active:scale-95 transition-all"
                   >
                      Generate Steps
                   </button>
                 )}
               </div>
               <Sparkles className={cn("absolute -bottom-4 -right-4 text-emerald-500/10 w-24 h-24", isGenerating && "animate-pulse")} />
             </div>

             <div className="space-y-4">
               {isGenerating && (
                 <div className="space-y-3 opacity-50">
                    {[1,2,3].map(i => (
                      <div key={i} className="h-14 bg-slate-900 rounded-2xl animate-pulse"></div>
                    ))}
                 </div>
               )}
               
               {steps.map((step, i) => (
                 <div key={i} className="flex items-start gap-4 bg-slate-900/40 p-4 rounded-2xl border border-border">
                   <div className="w-6 h-6 border-2 border-emerald-500 rounded-lg shrink-0 mt-0.5"></div>
                   <p className="text-sm font-medium text-foreground">{step}</p>
                 </div>
               ))}

               {steps.length === 0 && !isGenerating && (
                 <div className="text-center py-10">
                   <p className="text-muted-foreground text-sm">Enter a title and click generate to see steps.</p>
                 </div>
               )}

               {!isGenerating && (
                 <button className="w-full py-4 border-2 border-dashed border-border rounded-2xl text-muted-foreground text-xs font-bold flex items-center justify-center gap-2 hover:border-emerald-500 hover:text-emerald-500 transition-all">
                   <Plus size={16} /> Add custom step
                 </button>
               )}
             </div>
           </motion.div>
         )}
       </AnimatePresence>

       <div className="pt-4">
         <button 
           onClick={handleSave}
           className="w-full bg-emerald-500 text-slate-950 font-bold py-5 rounded-[24px] flex items-center justify-center gap-2 shadow-2xl shadow-emerald-500/20 active:scale-95 transition-all"
         >
           <Save size={20} />
           Save Responsibility
         </button>
       </div>
    </div>
  );
}
