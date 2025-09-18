import { Cloud, IndianRupee, Battery, Zap, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ProblemInfographic() {
  const problems = [
    {
      icon: (
        <div className="relative">
          <Zap className="w-12 h-12 text-orange-400" />
          <Cloud className="absolute -top-2 -right-2 w-8 h-8 text-gray-400 opacity-70" />
        </div>
      ),
      title: "No Visibility",
      description: "You don't know how much surplus energy you have.",
      color: "orange"
    },
    {
      icon: (
        <div className="relative">
          <IndianRupee className="w-12 h-12 text-red-400" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-1 bg-red-500 rotate-45 opacity-70" />
          </div>
        </div>
      ),
      title: "Financial Loss",
      description: "You're forced to sell it for a low, fixed price.",
      color: "red"
    },
    {
      icon: (
        <div className="relative">
          <Battery className="w-12 h-12 text-gray-400" />
          <div className="absolute top-1 left-1 w-8 h-8">
            <div className="w-full h-full bg-gray-500 rounded opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-4 bg-red-400 animate-pulse" />
            </div>
          </div>
        </div>
      ),
      title: "Wasted Potential",
      description: "Every unused unit of green energy is a loss for the nation.",
      color: "gray"
    }
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-destructive/10 rounded-full border border-destructive/20 mb-4">
            <AlertCircle className="w-4 h-4 text-destructive mr-2" />
            <span className="text-destructive font-medium text-sm">THE PROBLEM</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Prosumer's Dilemma: <span className="text-destructive">Wasted Potential</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Every day, thousands of solar panel owners face the same frustrating challenges that prevent them from maximizing their investment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <Card 
              key={index} 
              className="hover-elevate text-center p-6 transition-all duration-300"
              data-testid={`problem-card-${index}`}
            >
              <CardContent className="p-6">
                <div className="flex justify-center mb-6">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
                    problem.color === 'orange' 
                      ? 'bg-orange-100 dark:bg-orange-900/20' 
                      : problem.color === 'red'
                        ? 'bg-red-100 dark:bg-red-900/20'
                        : 'bg-gray-100 dark:bg-gray-900/20'
                  }`}>
                    {problem.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground" data-testid={`problem-title-${index}`}>
                  {problem.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`problem-description-${index}`}>
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="max-w-2xl mx-auto p-6 bg-gradient-to-r from-primary/10 to-green-500/10 rounded-lg border border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-2">
              This is where EnergyNexus steps in.
            </h3>
            <p className="text-muted-foreground">
              Our AI-powered platform transforms these pain points into opportunities for profit and sustainability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}