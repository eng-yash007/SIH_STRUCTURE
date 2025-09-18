import { useState, useEffect } from "react";
import { Sun, Home, Zap, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EnergyData {
  generated: number;
  consumed: number;
  surplus: number;
}

export function LiveEnergyWidget() {
  const [energyData, setEnergyData] = useState<EnergyData>({
    generated: 4.5,
    consumed: 1.2,
    surplus: 3.3
  });

  // Simulate live data updates - todo: remove mock functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setEnergyData(prev => {
        const newGenerated = Math.max(0, Number((prev.generated + (Math.random() - 0.5) * 0.2).toFixed(1)));
        const newConsumed = Math.max(0, Number((prev.consumed + (Math.random() - 0.5) * 0.1).toFixed(1)));
        const newSurplus = Math.max(0, Number((newGenerated - newConsumed).toFixed(1)));
        
        return {
          generated: newGenerated,
          consumed: newConsumed,
          surplus: newSurplus
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
      {/* Energy Generated */}
      <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover-elevate" data-testid="card-energy-generated">
        <CardContent className="p-6 text-center">
          <div className="relative mb-4">
            <Sun className="w-12 h-12 text-yellow-400 mx-auto animate-pulse" />
            <div className="absolute -inset-2 bg-yellow-400/20 rounded-full animate-ping" />
          </div>
          <div className="text-3xl font-bold text-white font-mono mb-2" data-testid="text-generated-kwh">
            {energyData.generated} kWh
          </div>
          <div className="text-white/80 text-sm font-medium">Energy Generated</div>
          <div className="flex items-center justify-center mt-2 text-green-400 text-xs">
            <TrendingUp className="w-3 h-3 mr-1" />
            Live
          </div>
        </CardContent>
      </Card>

      {/* Energy Consumed */}
      <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover-elevate" data-testid="card-energy-consumed">
        <CardContent className="p-6 text-center">
          <div className="relative mb-4">
            <Home className="w-12 h-12 text-blue-400 mx-auto" />
            <div className="absolute -inset-1 bg-blue-400/20 rounded-full animate-pulse" />
          </div>
          <div className="text-3xl font-bold text-white font-mono mb-2" data-testid="text-consumed-kwh">
            {energyData.consumed} kWh
          </div>
          <div className="text-white/80 text-sm font-medium">Energy Consumed</div>
          <div className="flex items-center justify-center mt-2 text-blue-400 text-xs">
            <TrendingUp className="w-3 h-3 mr-1" />
            Live
          </div>
        </CardContent>
      </Card>

      {/* Surplus Available */}
      <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30 backdrop-blur-sm hover-elevate transform hover:scale-105 transition-all duration-300" data-testid="card-surplus">
        <CardContent className="p-6 text-center">
          <div className="relative mb-4">
            <Zap className="w-12 h-12 text-green-400 mx-auto animate-bounce" />
            <div className="absolute -inset-3 bg-green-400/30 rounded-full animate-ping" />
          </div>
          <div className="text-4xl font-bold text-green-400 font-mono mb-2" data-testid="text-surplus-kwh">
            {energyData.surplus} kWh
          </div>
          <div className="text-white font-medium">Available to Sell!</div>
          <div className="flex items-center justify-center mt-2 text-green-400 text-xs font-bold">
            <Zap className="w-3 h-3 mr-1 animate-pulse" />
            READY TO MONETIZE
          </div>
        </CardContent>
      </Card>
    </div>
  );
}