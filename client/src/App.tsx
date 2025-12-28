import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/Navigation";
import Home from "@/pages/Home";
import History from "@/pages/History";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/history" component={History} />
      <Route path="/dashboard" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <div className="flex min-h-screen bg-background text-foreground font-body selection:bg-primary/30">
        <Navigation />
        <main className="flex-1 w-full overflow-y-auto overflow-x-hidden md:ml-0 h-screen">
          <Router />
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
