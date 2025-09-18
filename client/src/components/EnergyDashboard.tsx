import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Sun, Home, TrendingUp, Battery, DollarSign } from "lucide-react";
import { EnergyChart } from "./EnergyChart";

// Mock data - todo: remove mock functionality
const mockEnergyData = {
  generating: 8.5,
  consuming: 4.2,
  surplus: 4.3,
  pricePerKwh: 6.50,
  todayEarnings: 28.5,
  batteryLevel: 85,
};

export function EnergyDashboard() {
  return (
    <div className="space-y-6">
      {/* Main Energy Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solar Generation</CardTitle>
            <Sun className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-2">{mockEnergyData.generating} kW</div>
            <p className="text-xs text-muted-foreground">
              +12% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Home Consumption</CardTitle>
            <Home className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-3">{mockEnergyData.consuming} kW</div>
            <p className="text-xs text-muted-foreground">
              -5% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Surplus</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{mockEnergyData.surplus} kW</div>
            <p className="text-xs text-muted-foreground">
              Ready to sell
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Chart and Trading Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Real-Time Energy Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <EnergyChart />
          </CardContent>
        </Card>

        <div className="space-y-4">
          {/* Current Pricing */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI-Powered Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-3xl font-bold text-primary font-mono">
                  ₹{mockEnergyData.pricePerKwh}/kWh
                </div>
                <p className="text-sm text-muted-foreground">Current market rate</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Today's Earnings</span>
                  <span className="font-semibold text-chart-2">₹{mockEnergyData.todayEarnings}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Battery Level</span>
                  <div className="flex items-center space-x-2">
                    <Battery className="h-4 w-4" />
                    <span className="font-semibold">{mockEnergyData.batteryLevel}%</span>
                  </div>
                </div>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                data-testid="button-sell-energy"
                onClick={() => console.log('Sell surplus energy triggered')}
              >
                <DollarSign className="mr-2 h-4 w-4" />
                Sell Surplus Energy
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                data-testid="button-view-marketplace"
                onClick={() => console.log('View marketplace triggered')}
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Browse Marketplace
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                data-testid="button-view-history"
                onClick={() => console.log('View transaction history triggered')}
              >
                <Zap className="mr-2 h-4 w-4" />
                Transaction History
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}