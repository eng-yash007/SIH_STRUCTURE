import { Zap, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="font-bold text-xl text-foreground">EnergyNexus</div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Button variant="ghost" data-testid="link-dashboard">Dashboard</Button>
          <Button variant="ghost" data-testid="link-marketplace">Marketplace</Button>
          <Button variant="ghost" data-testid="link-transactions">Transactions</Button>
          <Button variant="ghost" data-testid="link-profile">Profile</Button>
        </nav>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" data-testid="button-notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-profile">
            <User className="h-5 w-5" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}