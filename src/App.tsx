import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { LayoutDashboard, Wallet, ShieldCheck, PieChart, Plus, Bell, Settings, User } from "lucide-react";
import { cn } from "./lib/utils";

// Placeholder Components (will implement in separate files)
import Dashboard from "./components/Dashboard";
import WalletManager from "./components/WalletManager";
import DocumentVault from "./components/DocumentVault";
import Insights from "./components/Insights";
import AddTask from "./components/AddTask";

function NavItem({ to, icon: Icon, label, active }: { to: string; icon: any; label: string; active: boolean }) {
  return (
    <Link to={to} className={cn(
      "flex flex-col items-center justify-center space-y-1 transition-colors duration-200",
      active ? "text-primary" : "text-muted-foreground hover:text-foreground"
    )}>
      <div className={cn(
        "p-2 rounded-xl transition-all duration-300",
        active ? "bg-primary/10" : ""
      )}>
        <Icon size={24} strokeWidth={active ? 2.5 : 2} />
      </div>
      <span className="text-[10px] font-medium tracking-wide uppercase">{label}</span>
    </Link>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-background overflow-hidden border-x border-border shadow-2xl relative">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between bg-background/80 backdrop-blur-md z-10 border-b border-border/50">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-foreground">Life Admin</h1>
          <p className="text-xs text-muted-foreground font-medium">Simplify your responsibilities</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-all">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 border-2 border-background rounded-full"></span>
          </button>
          <button className="p-1 border-2 border-border rounded-full">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 text-xs font-bold">
              AS
            </div>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-6 pb-24 pt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 h-20 bg-background/95 backdrop-blur-lg border-t border-border px-8 flex items-center justify-between pb-4 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
        <NavItem to="/" icon={LayoutDashboard} label="Home" active={location.pathname === "/"} />
        <NavItem to="/wallet" icon={Wallet} label="Wallet" active={location.pathname === "/wallet"} />
        
        {/* Floating Add Button */}
        <Link 
          to="/add" 
          className="w-14 h-14 bg-primary text-slate-950 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 active:scale-95 transition-transform duration-200 -mt-8 border-4 border-background"
        >
          <Plus size={28} />
        </Link>

        <NavItem to="/vault" icon={ShieldCheck} label="Vault" active={location.pathname === "/vault"} />
        <NavItem to="/insights" icon={PieChart} label="Analyze" active={location.pathname === "/insights"} />
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/wallet" element={<WalletManager />} />
          <Route path="/vault" element={<DocumentVault />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/add" element={<AddTask />} />
        </Routes>
      </Layout>
    </Router>
  );
}
