import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Meetings from "@/pages/meetings";
import Schemes from "@/pages/schemes";
import Projects from "@/pages/projects";
import Complaints from "@/pages/complaints";
import Records from "@/pages/records";
import Contacts from "@/pages/contacts";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/meetings" component={Meetings} />
          <Route path="/schemes" component={Schemes} />
          <Route path="/projects" component={Projects} />
          <Route path="/complaints" component={Complaints} />
          <Route path="/records" component={Records} />
          <Route path="/contacts" component={Contacts} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
