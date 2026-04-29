import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Search, Filter, MoreHorizontal, CreditCard, Repeat, ArrowUpDown, ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

const INITIAL_BILLS = [
  { id: '1', title: "Internet", amount: 65, frequency: "monthly", date: "2026-05-03", color: "bg-blue-500" },
  { id: '2', title: "Car Insurance", amount: 120, frequency: "monthly", date: "2026-05-12", color: "bg-emerald-500" },
  { id: '3', title: "Spotify Family", amount: 16.99, frequency: "monthly", date: "2026-05-15", color: "bg-green-500" },
  { id: '4', title: "Cloud Storage", amount: 1.99, frequency: "monthly", date: "2026-05-18", color: "bg-indigo-500" },
];

function WalletItem({ title, amount, frequency, date, color }: any) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  return (
    <motion.div 
      layout
      className="bg-slate-900/40 p-4 rounded-2xl border border-border flex items-center gap-4"
    >
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", color)}>
        <CreditCard size={24} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold truncate">{title}</h3>
        <p className="text-xs text-muted-foreground font-medium">Next: {formattedDate}</p>
      </div>
      <div className="text-right flex flex-col items-end">
        <span className="text-sm font-bold text-foreground">${amount.toFixed(2)}</span>
        <div className="flex items-center gap-1 text-[10px] text-primary font-bold uppercase mt-1">
          <Repeat size={10} />
          {frequency}
        </div>
      </div>
    </motion.div>
  );
}

export default function WalletManager() {
  const [bills, setBills] = useState(INITIAL_BILLS);
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [isAdding, setIsAdding] = useState(false);
  const [newBill, setNewBill] = useState({ title: '', amount: '', date: '', frequency: 'monthly' });

  const sortedBills = [...bills].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'date') {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else {
      comparison = a.amount - b.amount;
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const toggleSort = (type: 'date' | 'amount') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('asc');
    }
  };

  const handleAddBill = () => {
    if (!newBill.title || !newBill.amount || !newBill.date) return;
    
    const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-rose-500'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    setBills([
      ...bills,
      {
        id: Date.now().toString(),
        title: newBill.title,
        amount: parseFloat(newBill.amount),
        date: newBill.date,
        frequency: newBill.frequency,
        color: randomColor
      }
    ]);
    setNewBill({ title: '', amount: '', date: '', frequency: 'monthly' });
    setIsAdding(false);
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Wallet</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className={cn(
              "p-2 rounded-xl transition-all",
              isAdding ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-400"
            )}
          >
            <Plus size={20} className={cn(isAdding && "rotate-45 transition-transform")} />
          </button>
          <button className="p-2 bg-slate-800 rounded-xl text-slate-400">
            <Search size={20} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-slate-900 border border-emerald-500/30 p-5 rounded-[32px] space-y-4 mb-4">
              <div className="grid grid-cols-2 gap-3">
                <input 
                  type="text" 
                  placeholder="Bill Name"
                  className="bg-slate-800 border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-emerald-500"
                  value={newBill.title}
                  onChange={e => setNewBill({...newBill, title: e.target.value})}
                />
                <input 
                  type="number" 
                  placeholder="Amount"
                  className="bg-slate-800 border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-emerald-500"
                  value={newBill.amount}
                  onChange={e => setNewBill({...newBill, amount: e.target.value})}
                />
              </div>
              <input 
                type="date" 
                className="w-full bg-slate-800 border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-emerald-500"
                value={newBill.date}
                onChange={e => setNewBill({...newBill, date: e.target.value})}
              />
              
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Frequency</p>
                <div className="grid grid-cols-3 gap-2">
                  {['one-time', 'monthly', 'yearly'].map(f => (
                    <button
                      key={f}
                      onClick={() => setNewBill({...newBill, frequency: f})}
                      className={cn(
                        "py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all",
                        newBill.frequency === f 
                          ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" 
                          : "bg-slate-800 border-transparent text-slate-500"
                      )}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleAddBill}
                className="w-full bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl text-sm shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
              >
                Add Responsibility
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Cards Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6">
        <div className="min-w-[280px] bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[32px] p-6 shadow-xl shadow-blue-200">
          <p className="text-blue-100 text-xs font-bold uppercase tracking-widest">Monthly Commitment</p>
          <h4 className="text-3xl font-bold text-white mt-2">$203.98</h4>
          <div className="mt-8 flex justify-between items-end">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-indigo-600 flex items-center justify-center text-[10px] text-white">N</div>
              <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-indigo-600 flex items-center justify-center text-[10px] text-white">S</div>
              <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-indigo-600 flex items-center justify-center text-[10px] text-white">G</div>
            </div>
            <p className="text-blue-100 text-[10px] font-bold">4 BILLS ACTIVE</p>
          </div>
        </div>
        <div className="min-w-[280px] bg-slate-900 rounded-[32px] p-6 border border-slate-800">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Potential Savings</p>
          <h4 className="text-3xl font-bold text-white mt-2">$15.00</h4>
          <p className="text-emerald-500 text-xs font-bold mt-2">AI detected 1 redundant subscription</p>
          <div className="mt-8 flex justify-between items-center">
             <button className="text-white text-xs font-bold underline underline-offset-4">View Suggestions</button>
          </div>
        </div>
      </div>

      {/* Bill List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
           <div className="flex gap-2">
             <button className="bg-primary text-slate-950 px-4 py-1.5 rounded-full text-xs font-bold">Bills</button>
             <button className="bg-slate-800 text-muted-foreground px-4 py-1.5 rounded-full text-xs font-bold">Subs</button>
           </div>
           
           <div className="flex items-center gap-3">
             <div className="flex bg-slate-900 border border-border p-1 rounded-full overflow-hidden">
               <button 
                 onClick={() => toggleSort('date')}
                 className={cn(
                   "px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-all rounded-full",
                   sortBy === 'date' ? "bg-slate-700 text-white" : "text-muted-foreground"
                 )}
               >
                 Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
               </button>
               <button 
                 onClick={() => toggleSort('amount')}
                 className={cn(
                   "px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-all rounded-full",
                   sortBy === 'amount' ? "bg-slate-700 text-white" : "text-muted-foreground"
                 )}
               >
                 Amt {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
               </button>
             </div>
             <button className="p-1.5 text-muted-foreground hover:text-white transition-colors">
               <Filter size={18} />
             </button>
           </div>
        </div>

        <div className="space-y-3 pb-4">
          <AnimatePresence mode="popLayout">
            {sortedBills.map((bill) => (
              <WalletItem key={bill.id} {...bill} />
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

