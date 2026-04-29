import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Clock, AlertCircle, ArrowUpRight, CheckCircle2, Wallet, Check, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";

const TASK_CATEGORIES = {
  bill: { color: "text-blue-400", bg: "bg-blue-500/10", label: "Bill" },
  subscription: { color: "text-indigo-400", bg: "bg-indigo-500/10", label: "Subscription" },
  government: { color: "text-amber-400", bg: "bg-amber-500/10", label: "Official" },
  general: { color: "text-slate-400", bg: "bg-slate-500/10", label: "Task" },
};

function TaskCard({ title, category, dueDate, amount, priority, completed, onToggle }: any) {
  const cat = (TASK_CATEGORIES as any)[category] || TASK_CATEGORIES.general;
  
  return (
    <motion.div 
      layout
      initial={false}
      animate={{ opacity: completed ? 0.6 : 1 }}
      className={cn(
        "group bg-slate-900/40 p-4 rounded-2xl border border-border shadow-sm transition-all duration-300 flex items-center gap-4 cursor-pointer",
        completed ? "border-transparent" : "hover:border-primary/30"
      )}
      onClick={onToggle}
    >
      <div className="relative flex items-center justify-center shrink-0" onClick={(e) => { e.stopPropagation(); onToggle(); }}>
        <motion.div 
          initial={false}
          animate={{ 
            scale: completed ? 1.1 : 1,
            backgroundColor: completed ? "var(--primary)" : "transparent",
            borderColor: completed ? "var(--primary)" : "rgb(51 65 85)"
          }}
          className="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors"
        >
          <AnimatePresence>
            {completed && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <Check size={14} className="text-slate-950 font-bold" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", cat.bg, completed && "opacity-50")}>
        {category === 'bill' ? <AlertCircle className={cat.color} size={20} /> : <Clock className={cat.color} size={20} />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className={cn("text-[10px] font-bold uppercase tracking-wider transition-opacity", cat.color, completed && "opacity-50")}>{cat.label}</span>
          {priority === 'high' && !completed && <span className="w-2 h-2 bg-red-500 rounded-full"></span>}
        </div>
        <h3 className={cn(
          "font-semibold text-foreground truncate transition-all duration-300",
          completed && "line-through text-muted-foreground"
        )}>
          {title}
        </h3>
        <p className="text-xs text-muted-foreground font-medium">Due {dueDate}</p>
      </div>

      {amount && (
        <div className="text-right">
          <span className={cn("text-sm font-bold text-foreground transition-all", completed && "text-muted-foreground")}>
            ${amount}
          </span>
        </div>
      )}
      <ChevronRight className="text-slate-600 group-hover:text-primary transition-colors" size={20} />
    </motion.div>
  );
}

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: '1', title: "Electricity Bill", category: "bill", dueDate: "May 02", amount: 84.20, priority: "high", completed: false },
    { id: '2', title: "Netflix Subscription", category: "subscription", dueDate: "May 05", amount: 15.99, priority: "medium", completed: false },
    { id: '3', title: "Renew Passport", category: "government", dueDate: "Jun 12", priority: "low", completed: false },
    { id: '4', title: "Review Insurance", category: "general", dueDate: "May 10", priority: "medium", completed: false },
  ]);

  const [showToast, setShowToast] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'bill' | 'subscription' | 'government' | 'general'>('all');
  const [lastAction, setLastAction] = useState("");

  const toggleTask = (id: string) => {
    setTasks(prev => {
      const updated = prev.map(t => {
        if (t.id === id) {
          const newState = !t.completed;
          if (newState) {
            setLastAction(t.title);
            setShowToast(true);
          }
          return { ...t, completed: newState };
        }
        return t;
      });
      return updated;
    });
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const filteredTasks = tasks.filter(t => activeFilter === 'all' || t.category === activeFilter);
  const completedCount = tasks.filter(t => t.completed).length;

  const FILTER_OPTIONS = [
    { id: 'all', label: 'All' },
    { id: 'bill', label: 'Bills' },
    { id: 'subscription', label: 'Subs' },
    { id: 'government', label: 'Official' },
    { id: 'general', label: 'Tasks' },
  ];

  return (
    <div className="space-y-8 pb-4 relative">
      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-6 right-6 z-50 bg-slate-900 border border-emerald-500/30 p-4 rounded-2xl shadow-2xl flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
              <Sparkles size={16} className="text-slate-950" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">Task Completed!</p>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">{lastAction}</p>
            </div>
            <button onClick={() => setShowToast(false)} className="text-slate-500 hover:text-white">
              <Check size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Greeting */}
      <section>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Hello, Ashok</h2>
        <p className="text-secondary font-medium mt-1 italic">You have {tasks.length - completedCount} priorities today.</p>
      </section>

      {/* Quick Overview Cards */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-5 text-white flex flex-col justify-between aspect-square">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
            <Wallet size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Total Bills</p>
            <h4 className="text-2xl font-bold mt-1 text-slate-100">$1,240</h4>
          </div>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-5 flex flex-col justify-between aspect-square">
          <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
            <CheckCircle2 size={20} className="text-accent" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-emerald-400/60">Done This Week</p>
            <h4 className="text-2xl font-bold mt-1 text-accent">{12 + completedCount} <span className="text-sm font-medium opacity-60">tasks</span></h4>
          </div>
        </div>
      </section>

      {/* AI Suggestion/Reminder Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-indigo-500/5 border border-indigo-500/20 rounded-3xl p-5 relative overflow-hidden"
      >
        <div className="relative z-10 flex items-start gap-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
             <ArrowUpRight strokeWidth={3} className="text-white" size={20} />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-foreground">Smart Reminder</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You usually pay rent on the 1st. Would you like me to set up an automated transfer reminder?
            </p>
            <div className="flex gap-3 mt-4">
              <button className="bg-indigo-600 text-white text-xs font-bold py-2 px-6 rounded-full shadow-lg shadow-indigo-600/20">Remind Me</button>
              <button className="bg-slate-800 border border-slate-700 text-foreground text-xs font-bold py-2 px-6 rounded-full">Later</button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Upcoming Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">Upcoming</h3>
          <button className="text-primary text-sm font-bold">See all</button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-6 px-6">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveFilter(opt.id as any)}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-bold transition-all shrink-0 border",
                activeFilter === opt.id 
                  ? "bg-emerald-500 border-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20" 
                  : "bg-slate-900 border-border text-muted-foreground hover:border-slate-700"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length > 0 ? (
              filteredTasks.map(task => (
                <TaskCard 
                  key={task.id}
                  {...task}
                  onToggle={() => toggleTask(task.id)}
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-3"
              >
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-slate-700 border border-border">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <p className="font-bold text-foreground">All Clear!</p>
                  <p className="text-xs text-muted-foreground">No pending items in this category.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

