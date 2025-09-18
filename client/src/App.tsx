import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProblemInfographic } from "@/components/ProblemInfographic";
import { AIPriceOracle } from "@/components/AIPriceOracle";
import { CommunityEnergyMap } from "@/components/CommunityEnergyMap";
import { BlockchainTransparencyHub } from "@/components/BlockchainTransparencyHub";
import { ImpactCounter } from "@/components/ImpactCounter";
import { UrjaAdvisor } from "@/components/UrjaAdvisor";
import { EnergyForecast } from "@/components/EnergyForecast";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function Home() {
  return (
    <>
      <HeroSection />
      <ProblemInfographic />
      <AIPriceOracle />
      <CommunityEnergyMap />
      <BlockchainTransparencyHub />
      <ImpactCounter />
      <UrjaAdvisor />
      <EnergyForecast />
      <div className="bg-muted/30">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Experience the Complete Platform</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Interact with the full EnergyNexus dashboard to see all features in action.
            </p>
          </div>
          <Dashboard />
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Header />
            <main>
              <Router />
            </main>
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
