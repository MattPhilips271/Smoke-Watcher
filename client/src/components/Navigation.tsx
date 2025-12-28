import { Link, useLocation } from "wouter";
import { LayoutDashboard, History, Cigarette } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Cigarette, label: "Tracker" },
    { href: "/history", icon: History, label: "History" },
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/80 backdrop-blur-lg border-t border-border md:static md:w-64 md:h-screen md:border-r md:border-t-0 md:flex md:flex-col md:bg-card">
      <div className="hidden md:flex items-center gap-3 px-6 py-8 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center shadow-lg shadow-primary/20">
          <Cigarette className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-display font-bold text-foreground">Ash<span className="text-primary">Tray</span></h1>
      </div>

      <div className="flex justify-around md:flex-col md:space-y-2 md:px-4">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col md:flex-row items-center md:gap-4 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <item.icon className={cn(
                "w-6 h-6 mb-1 md:mb-0 transition-transform duration-200",
                isActive ? "scale-110" : "group-hover:scale-105"
              )} />
              <span className="text-xs md:text-base font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
