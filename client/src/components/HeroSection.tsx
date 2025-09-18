import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiveEnergyWidget } from "./LiveEnergyWidget";
import heroImage from "@assets/generated_images/Solar_panels_on_rooftop_d3279faf.png";

export function HeroSection() {
  return (
    <section className="relative min-h-[800px] flex flex-col justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Don't Just Generate Power.<br />
            <span className="text-primary bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">
              Monetize Every Ray of Sunshine.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-4xl mx-auto">
            Watch your solar energy transform into profit in real-time. The AI-powered platform that turns your rooftop into a revenue stream.
          </p>
        </div>

        {/* Live Energy Dashboard Demo */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-primary/20 rounded-full backdrop-blur-sm border border-primary/30 mb-4">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2" />
              <span className="text-white font-medium text-sm">LIVE DEMO</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Your Energy Dashboard - Live in Action
            </h2>
            <p className="text-white/80 text-lg">
              See exactly how much surplus energy you can monetize right now
            </p>
          </div>
          <LiveEnergyWidget />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6"
            data-testid="button-get-started"
          >
            Start Trading Energy
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm text-lg px-8 py-6"
            data-testid="button-learn-more"
          >
            Explore Full Platform
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white max-w-4xl mx-auto">
          <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-lg backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-xl font-bold">Real-Time</div>
              <div className="text-white/80">Energy Monitoring</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-lg backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-xl font-bold">AI-Powered</div>
              <div className="text-white/80">Dynamic Pricing</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-lg backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-xl font-bold">P2P</div>
              <div className="text-white/80">Energy Trading</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}