import { motion } from "motion/react";
import { Sparkles, TrendingDown, Target, Zap, ArrowRight, BrainCircuit } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const MOCK_CHART_DATA = [
  { month: 'Jan', expense: 1200 },
  { month: 'Feb', expense: 1350 },
  { month: 'Mar', expense: 1100 },
  { month: 'Apr', expense: 1250 },
  { month: 'May', expense: 1400 },
  { month: 'Jun', expense: 1150 },
];

function InsightCard({ icon: Icon, title, desc, color, accentColor }: any) {
  return (
    <div className={cn("p-5 rounded-[32px] border flex flex-col gap-4", color)}>
      <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center", accentColor)}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <h4 className="font-bold text-foreground text-lg">{title}</h4>
        <p className="text-sm text-muted-foreground font-medium leading-relaxed mt-1">{desc}</p>
      </div>
      <button className="flex items-center gap-2 text-xs font-bold text-primary mt-2">
        See Details <ArrowRight size={14} />
      </button>
    </div>
  );
}

export default function Insights() {
  return (
    <div className="space-y-8 pb-8">
       <header className="flex flex-col gap-2">
         <div className="flex items-center gap-2 text-primary font-bold uppercase text-[10px] tracking-widest pl-1">
           <BrainCircuit size={14} />
           Hyper-Intelligent Analysis
         </div>
         <h2 className="text-2xl font-bold">Life Insights</h2>
       </header>

       {/* Chart Section */}
       <section className="bg-card p-6 rounded-[32px] border border-border shadow-sm">
         <div className="flex justify-between items-start mb-6">
           <div>
             <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Monthly Overhead</p>
             <h4 className="text-2xl font-bold">$1,245.80</h4>
           </div>
           <span className="text-emerald-500 text-[10px] font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">-12.5% vs last mon</span>
         </div>
         <div className="h-48 w-full">
           <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={MOCK_CHART_DATA}>
               <defs>
                 <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                   <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                 </linearGradient>
               </defs>
               <Tooltip 
                 contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}
                 cursor={{ stroke: '#10b981', strokeWidth: 2 }}
                 itemStyle={{ color: '#f1f5f9' }}
               />
               <Area type="monotone" dataKey="expense" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
             </AreaChart>
           </ResponsiveContainer>
         </div>
       </section>

       {/* AI Cards Grid */}
       <section className="space-y-4">
         <h3 className="text-lg font-bold px-1">AI Recommendations</h3>
         <div className="grid grid-cols-1 gap-4">
           <InsightCard 
             icon={TrendingDown} 
             title="Subscription Audit" 
             desc="We found two recurring charges from 'CloudPro' ($12/mo) which haven't been used in 90 days. Cancelling could save you $144/year."
             color="bg-indigo-500/5 border-indigo-500/10"
             accentColor="bg-indigo-600"
           />
           <InsightCard 
             icon={Target} 
             title="Utility Optimization" 
             desc="Your electricity usage spikes significantly on Tuesdays. Switching to the Weekend Saver plan could reduce your bill by 15%."
             color="bg-emerald-500/5 border-emerald-500/10"
             accentColor="bg-emerald-600"
           />
           <InsightCard 
             icon={Zap} 
             title="Efficiency Summary" 
             desc="You are handling 85% of your life admin tasks within 24 hours of receiving them. You're in the top 5% of organized users!"
             color="bg-amber-500/5 border-amber-500/10"
             accentColor="bg-amber-600"
           />
         </div>
       </section>
    </div>
  );
}

// Utility import
import { cn } from "../lib/utils";
