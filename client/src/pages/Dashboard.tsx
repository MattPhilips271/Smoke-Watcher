import { useStats } from "@/hooks/use-smoking-logs";
import { Loader2, TrendingUp, DollarSign, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, parseISO } from "date-fns";

export default function Dashboard() {
  const { data: stats, isLoading } = useStats();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const totalCount = stats?.reduce((sum, day) => sum + day.count, 0) || 0;
  const totalCost = stats?.reduce((sum, day) => sum + day.totalCost, 0) || 0;
  const avgPerDay = stats && stats.length > 0 ? Math.round(totalCount / stats.length) : 0;

  // Prepare chart data (last 7 days typically, or all available)
  const chartData = stats?.slice(-14).map(day => ({
    date: format(parseISO(day.date), 'MMM d'),
    count: day.count,
    cost: day.totalCost
  }));

  return (
    <div className="max-w-6xl mx-auto pt-8 pb-24 md:pb-8 px-4">
      <header className="mb-8">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
          Dashboard
        </h2>
        <p className="text-muted-foreground">
          Visualize your habits and spending.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Total Smoked" 
          value={totalCount} 
          icon={Activity}
          subtitle="All time logs"
        />
        <StatCard 
          title="Total Cost" 
          value={`$${totalCost.toFixed(2)}`} 
          icon={DollarSign}
          subtitle="Money burned"
          highlight
        />
        <StatCard 
          title="Daily Average" 
          value={avgPerDay} 
          icon={TrendingUp}
          subtitle="Cigarettes per day"
        />
      </div>

      <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-xl shadow-black/20">
        <h3 className="text-xl font-bold mb-6 text-foreground">Daily Activity</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis 
                dataKey="date" 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                dy={10}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                dx={-10}
              />
              <Tooltip 
                cursor={{ fill: 'hsl(var(--muted)/0.3)' }}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
                labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
                itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
              />
              <Bar 
                dataKey="count" 
                fill="url(#barGradient)" 
                radius={[6, 6, 0, 0]} 
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, subtitle, highlight = false }: any) {
  return (
    <div className={`p-6 rounded-2xl border ${highlight ? 'bg-primary/10 border-primary/20' : 'bg-card border-border/50'} shadow-lg transition-all hover:translate-y-[-2px]`}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
        <div className={`p-2 rounded-full ${highlight ? 'bg-primary/20 text-primary' : 'bg-secondary text-foreground'}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="space-y-1">
        <span className={`text-4xl font-display font-bold ${highlight ? 'text-primary' : 'text-foreground'}`}>
          {value}
        </span>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}
