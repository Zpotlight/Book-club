import { Switch, Route, Router } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

import Dashboard from "@/pages/dashboard";
import Queue from "@/pages/queue";
import CurrentRead from "@/pages/current-read";
import Completed from "@/pages/completed";
import BookDetails from "@/pages/book-details";
import BooksLeaderboard from "@/pages/books-leaderboard";
import BookWormLeaderboard from "@/pages/bookworm-leaderboard";
import Members from "@/pages/members";
import NotFound from "@/pages/not-found";

function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/queue" component={Queue} />
      <Route path="/current" component={CurrentRead} />
      <Route path="/completed" component={Completed} />
      <Route path="/books/:id" component={BookDetails} />
      <Route path="/leaderboard/books" component={BooksLeaderboard} />
      <Route path="/leaderboard/bookworm" component={BookWormLeaderboard} />
      <Route path="/members" component={Members} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router hook={useHashLocation}>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1 min-w-0">
                <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <span className="text-xs font-medium text-muted-foreground/50">Book Club</span>
                </header>
                <main className="flex-1 overflow-auto">
                  <AppRouter />
                </main>
              </div>
            </div>
          </SidebarProvider>
        </Router>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
