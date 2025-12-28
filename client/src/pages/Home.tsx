import { useState } from "react";
import { useCreateLog, useStats } from "@/hooks/use-smoking-logs";
import { Loader2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function Home() {
  const [name, setName] = useState("Marlboro Red");
  const [price, setPrice] = useState("1.50");
  const { toast } = useToast();
  
  const createLog = useCreateLog();
  const { data: stats } = useStats();

  // Calculate today's count optimistically or from stats
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayStats = stats?.find(s => s.date === todayStr);
  const todayCount = todayStats?.count || 0;

  const handleSmoke = async () => {
    try {
      await createLog.mutateAsync({
        cigaretteName: name || "Generic",
        price: parseFloat(price) || 0,
      });
      
      toast({
        title: "Logged",
        description: "Your smoke break has been recorded.",
        duration: 2000,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to log smoke.",
      });
    }
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto pt-8 pb-24 md:pb-8 px-4">
      <header className="mb-12">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
          Ready to track?
        </h2>
        <p className="text-muted-foreground text-lg">
          Log your daily intake efficiently.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-card border border-border/50">
          <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">
            Brand / Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border-none p-0 text-xl font-medium text-foreground focus:ring-0 placeholder:text-muted-foreground/50"
            placeholder="e.g. Marlboro"
          />
        </div>
        <div className="p-4 rounded-2xl bg-card border border-border/50">
          <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">
            Cost per Unit
          </label>
          <div className="flex items-center">
            <span className="text-xl text-muted-foreground mr-1">$</span>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-transparent border-none p-0 text-xl font-medium text-foreground focus:ring-0 placeholder:text-muted-foreground/50"
              placeholder="0.00"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
        <button
          onClick={handleSmoke}
          disabled={createLog.isPending}
          className="smoke-btn relative group w-64 h-64 rounded-full bg-gradient-to-b from-primary to-orange-700 flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(234,88,12,0.3)] hover:shadow-[0_20px_60px_rgba(234,88,12,0.5)] border-4 border-orange-500/20 disabled:opacity-80 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {createLog.isPending ? (
            <Loader2 className="w-16 h-16 text-white animate-spin" />
          ) : (
            <>
              <div className="bg-white/20 p-4 rounded-full mb-4 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                <Plus className="w-10 h-10 text-white" />
              </div>
              <span className="text-3xl font-display font-bold text-white tracking-wide">
                SMOKE ONE
              </span>
            </>
          )}
        </button>
        
        <p className="mt-8 text-sm text-muted-foreground font-medium">
          Tap to increment counter
        </p>
      </div>

      <div className="mt-auto pt-8">
        <div className="glass-card rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Logged Today</p>
            <p className="text-xs text-muted-foreground/50">Keep it under control</p>
          </div>
          <div className="text-right">
            <span className="block text-4xl font-display font-bold text-foreground">
              {todayCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
