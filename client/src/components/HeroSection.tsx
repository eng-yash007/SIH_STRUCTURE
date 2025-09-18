import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Solar_panels_on_rooftop_d3279faf.png";

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Transform Your <span className="text-primary">Solar Surplus</span> Into Profit
          </h1>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            The AI-powered peer-to-peer energy trading platform that turns your solar panels into a profitable digital asset. See your energy, control your surplus, maximize your returns.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="button-get-started"
            >
              Start Trading Energy
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
              data-testid="button-learn-more"
            >
              View Dashboard Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">Real-Time</div>
                <div className="text-white/80">Energy Monitoring</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">AI-Powered</div>
                <div className="text-white/80">Dynamic Pricing</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">P2P</div>
                <div className="text-white/80">Energy Trading</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}