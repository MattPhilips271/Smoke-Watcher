import { useSmokingLogs } from "@/hooks/use-smoking-logs";
import { format, isToday, isYesterday, parseISO } from "date-fns";
import { Loader2, CigaretteOff } from "lucide-react";

export default function History() {
  const { data: logs, isLoading } = useSmokingLogs();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  // Group logs by date
  const groupedLogs = logs?.reduce((acc, log) => {
    const date = format(parseISO(log.smokedAt), 'yyyy-MM-dd');
    if (!acc[date]) acc[date] = [];
    acc[date].push(log);
    return acc;
  }, {} as Record<string, typeof logs>);

  const sortedDates = Object.keys(groupedLogs || {}).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="max-w-4xl mx-auto pt-8 pb-24 md:pb-8 px-4">
      <header className="mb-8">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
          History
        </h2>
        <p className="text-muted-foreground">
          A complete timeline of your tracking.
        </p>
      </header>

      {!logs || logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <CigaretteOff className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">No logs yet</h3>
          <p className="text-muted-foreground mt-2 max-w-xs">
            Start tracking your habits from the home screen to see your history here.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {sortedDates.map((date) => {
            const dayLogs = groupedLogs![date];
            const dateObj = parseISO(date);
            
            let title = format(dateObj, 'MMMM d, yyyy');
            if (isToday(dateObj)) title = "Today";
            if (isYesterday(dateObj)) title = "Yesterday";

            // Calculate daily total cost
            const dayCost = dayLogs.reduce((sum, log) => sum + (log.price || 0), 0);

            return (
              <div key={date} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-4 sticky top-0 bg-background/95 backdrop-blur py-2 z-10">
                  <h3 className="text-xl font-bold text-primary">{title}</h3>
                  <div className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                    {dayLogs.length} cigarettes • ${dayCost.toFixed(2)}
                  </div>
                </div>

                <div className="grid gap-3">
                  {dayLogs
                    .sort((a, b) => new Date(b.smokedAt).getTime() - new Date(a.smokedAt).getTime())
                    .map((log) => (
                    <div 
                      key={log.id} 
                      className="group bg-card hover:bg-card/80 border border-border/50 hover:border-primary/20 rounded-xl p-4 transition-all duration-200 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                        <div>
                          <p className="font-medium text-foreground">{log.cigaretteName || "Generic"}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(parseISO(log.smokedAt), 'h:mm a')}
                          </p>
                        </div>
                      </div>
                      <div className="font-mono text-sm text-foreground/80">
                        ${log.price?.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
