import { motion } from "motion/react";
import { Shield, Lock, FileText, Search, CreditCard, Heart, Plane, Folder } from "lucide-react";
import { cn } from "../lib/utils";

function VaultSection({ icon: Icon, title, count, color }: any) {
  return (
    <div className="bg-slate-900/40 p-4 rounded-3xl border border-border flex flex-col gap-3 group cursor-pointer hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all">
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", color)}>
        <Icon size={24} className="text-white" />
      </div>
      <div>
        <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-xs text-muted-foreground font-medium">{count} items</p>
      </div>
    </div>
  );
}

export default function DocumentVault() {
  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Secure Vault</h2>
          <div className="flex items-center gap-1.5 mt-1 text-accent font-bold uppercase text-[10px] tracking-widest">
            <Shield size={12} fill="currentColor" />
            End-to-end encrypted
          </div>
        </div>
        <button className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400">
           <Lock size={20} />
        </button>
      </header>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 gap-4">
        <VaultSection icon={CreditCard} title="IDs & Identity" count={4} color="bg-indigo-600" />
        <VaultSection icon={Heart} title="Health & Insurance" count={12} color="bg-rose-500" />
        <VaultSection icon={FileText} title="Utility & Finance" count={8} color="bg-amber-500" />
        <VaultSection icon={Plane} title="Travel & Visa" count={3} color="bg-blue-500" />
      </div>

      {/* Recent Activity */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Recently Added</h3>
          <button className="p-2 bg-slate-800/10 rounded-xl text-slate-400">
             <Search size={18} />
          </button>
        </div>
        <div className="space-y-3">
          {[
            { name: "Passport_Scan_2026.pdf", date: "added yesterday", icon: FileText },
            { name: "House_Insurance_Policy.pdf", date: "added 3 days ago", icon: Shield },
            { name: "Birth_Certificate.jpg", date: "added 1 week ago", icon: FileText }
          ].map((doc, i) => (
             <div key={i} className="flex items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-border">
               <div className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-500">
                 <doc.icon size={20} />
               </div>
               <div className="flex-1 min-w-0">
                 <h4 className="font-semibold text-sm truncate">{doc.name}</h4>
                 <p className="text-[10px] text-muted-foreground font-bold uppercase trackling-tight mt-0.5">{doc.date}</p>
               </div>
               <div className="flex items-center gap-1 bg-emerald-500/10 py-1 px-3 rounded-full">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                  <span className="text-[10px] font-bold text-emerald-500">SECURE</span>
               </div>
             </div>
          ))}
        </div>
      </section>

      {/* Storage Plan */}
      <div className="bg-slate-900 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <h4 className="text-white font-bold">Cloud Backup</h4>
            <span className="text-indigo-400 text-xs font-bold uppercase">72% Used</span>
          </div>
          <div className="mt-4 h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: '72%' }}></div>
          </div>
          <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-2xl transition-all shadow-lg shadow-indigo-600/20">
             Upgrade Storage
          </button>
        </div>
      </div>
    </div>
  );
}
