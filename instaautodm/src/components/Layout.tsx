import React from "react";
import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  BarChart3, 
  Zap, 
  LogOut,
  Menu,
  X,
  Instagram,
  Moon,
  Sun
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

import { auth } from "../lib/firebase";
import { signOut } from "firebase/auth";
import { toast } from "sonner";

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Layout({ children, activePage, setActivePage }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  const handleConnectInstagram = async () => {
    try {
      const response = await fetch("/api/auth/instagram/url");
      if (!response.ok) throw new Error("Failed to get auth URL");
      const { url } = await response.json();

      const authWindow = window.open(url, "instagram_oauth", "width=600,height=700");
      if (!authWindow) {
        toast.error("Popup blocked! Please allow popups for this site.");
      }
    } catch (error) {
      console.error("Instagram connect error:", error);
      toast.error("Failed to connect Instagram");
    }
  };

  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.origin.endsWith(".run.app") && !event.origin.includes("localhost")) return;
      
      if (event.data?.type === "OAUTH_AUTH_SUCCESS") {
        toast.success("Instagram account connected successfully!");
        // Here you would typically refresh the account data
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "auto-dm", label: "Auto DM", icon: Zap },
    { id: "inbox", label: "Inbox", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className={cn("min-h-screen flex transition-colors duration-300", isDarkMode ? "dark bg-slate-950 text-slate-50" : "bg-slate-50 text-slate-900")}>
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 transform lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
              <Instagram size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">
              InstaAuto
            </h1>
          </div>

          <ScrollArea className="flex-1 px-4">
            <nav className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                    activePage === item.id 
                      ? "bg-purple-600 text-white shadow-md shadow-purple-500/20" 
                      : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
                  )}
                >
                  <item.icon size={20} className={cn(activePage === item.id ? "text-white" : "group-hover:text-purple-500")} />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </ScrollArea>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <Avatar>
                <AvatarImage src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/40/40`} />
                <AvatarFallback>{user?.displayName?.[0] || "U"}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{user?.displayName || "User"}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-slate-500" onClick={handleLogout}>
                <LogOut size={18} />
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            <h2 className="text-lg font-semibold capitalize">{activePage.replace("-", " ")}</h2>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="rounded-full"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            <Button 
              className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white border-none rounded-full px-6"
              onClick={handleConnectInstagram}
            >
              Connect Instagram
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <ScrollArea className="flex-1 p-6">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-7xl mx-auto"
          >
            {children}
          </motion.div>
        </ScrollArea>
      </main>
    </div>
  );
}
