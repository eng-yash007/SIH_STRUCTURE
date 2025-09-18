import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, Brain, DollarSign, Clock } from "lucide-react";

export function AIPriceOracle() {
  const [currentPrice, setCurrentPrice] = useState(7.50);
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('up');
  const [priceHistory, setPriceHistory] = useState<number[]>([7.20, 7.35, 7.50]);

  // Simulate real-time price updates - todo: remove mock functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice(prev => {
        const change = (Math.random() - 0.5) * 0.3;
        const newPrice = Math.max(5.0, Math.min(10.0, Number((prev + change).toFixed(2))));
        
        setPriceHistory(prev => [...prev.slice(-9), newPrice]);
        
        if (newPrice > prev) setTrend('up');
        else if (newPrice < prev) setTrend('down');
        else setTrend('stable');
        
        return newPrice;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-green-500';
      case 'down': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4" />;
      case 'down': return <TrendingUp className="w-4 h-4 rotate-180" />;
      default: return <div className="w-4 h-4 bg-current rounded-full" />;
    }
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Brain className="w-4 h-4 text-primary mr-2" />
            <span className="text-primary font-medium text-sm">AI TECHNOLOGY</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The AI Price Oracle
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our advanced AI analyzes market conditions, weather patterns, and demand fluctuations to get you the best price for your energy.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="hover-elevate bg-gradient-to-br from-primary/5 to-green-500/5 border-primary/20">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-lg font-medium text-muted-foreground">
                What's Your Energy Worth Right Now?
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="relative">
                <div className="text-5xl font-bold text-primary font-mono" data-testid="text-current-price">
                  ₹{currentPrice.toFixed(2)}
                  <span className="text-lg text-muted-foreground">/kWh</span>
                </div>
                <div className={`flex items-center justify-center mt-2 ${getTrendColor()}`}>
                  {getTrendIcon()}
                  <span className="ml-1 text-sm font-medium capitalize" data-testid="text-price-trend">
                    {trend}
                  </span>
                </div>
              </div>

              <Badge variant="secondary" className="bg-primary/10 text-primary px-3 py-1">
                <Brain className="w-3 h-3 mr-1" />
                Powered by EnergyNexus AI
              </Badge>

              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Market Demand</span>
                  <Badge variant="outline" className="text-green-600 border-green-600" data-testid="market-demand-badge">
                    High
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Weather Forecast</span>
                  <Badge variant="outline" className="text-yellow-600 border-yellow-600" data-testid="weather-forecast-badge">
                    Sunny
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Grid Load</span>
                  <Badge variant="outline" className="text-blue-600 border-blue-600" data-testid="grid-load-badge">
                    Moderate
                  </Badge>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button 
                  size="lg" 
                  className="w-full" 
                  disabled
                  data-testid="button-sell-now"
                >
                  <DollarSign className="mr-2 w-4 h-4" />
                  Sell Now (Demo Mode)
                </Button>
                <p className="text-xs text-muted-foreground mt-2 flex items-center justify-center">
                  <Clock className="w-3 h-3 mr-1" />
                  Price updates every 3 minutes
                </p>
              </div>

              <div className="pt-4" data-testid="price-history-section">
                <div className="text-xs text-muted-foreground mb-2">Price History (Last 10 updates)</div>
                <div className="flex items-end space-x-1 h-12 justify-center bg-muted/20 rounded p-2">
                  {priceHistory.slice(-10).map((price, index) => (
                    <div 
                      key={index}
                      className="bg-primary rounded-sm w-3 hover:bg-primary/80 transition-colors relative group"
                      style={{ height: `${Math.max(4, ((price - 5) / 5) * 100)}%` }}
                      data-testid={`price-bar-${index}`}
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        ₹{price.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>₹5.00</span>
                  <span>₹10.00</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}