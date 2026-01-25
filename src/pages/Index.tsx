import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Compass, 
  Sparkles, 
  Target, 
  Clock, 
  CheckCircle2,
  ChevronRight,
  Heart,
  Brain,
  Briefcase
} from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Heart,
      title: "Discover Your Passions",
      description: "Uncover what truly excites and motivates you",
    },
    {
      icon: Brain,
      title: "Understand Yourself",
      description: "Learn about your personality and work style",
    },
    {
      icon: Briefcase,
      title: "Find Your Path",
      description: "Get personalized career recommendations",
    },
  ];

  const benefits = [
    "Simple questions, no wrong answers",
    "Takes only 5-10 minutes",
    "Personalized career matches",
    "Detailed career information",
    "Completely free to use",
  ];

  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <Compass className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Career Compass</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold text-sm">Find Your Perfect Career Path</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
            Discover the career{" "}
            <span className="text-gradient-primary">meant for you</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "200ms" }}>
            Not sure what to study? Take our quick assessment and find university
            courses that match your interests, personality, and dreams.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: "300ms" }}>
            <Button
              size="xl"
              variant="hero"
              onClick={() => navigate("/assessment")}
              className="group"
            >
              Start Free Assessment
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "400ms" }}>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>5-10 min</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              <span>10 questions</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span>100% Free</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-6 shadow-elevated border border-border text-center animate-fade-in hover:shadow-floating hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${500 + index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="max-w-xl mx-auto mt-20 bg-card rounded-3xl p-8 shadow-elevated border border-border animate-fade-in" style={{ animationDelay: "800ms" }}>
          <h2 className="text-2xl font-bold text-foreground text-center mb-6">
            Why Career Compass?
          </h2>
          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <span className="text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "900ms" }}>
          <p className="text-muted-foreground mb-4">
            Ready to discover your ideal career path?
          </p>
          <Button
            size="lg"
            onClick={() => navigate("/assessment")}
            className="group"
          >
            Take the Assessment
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-muted-foreground text-sm">
        <p>Made with ❤️ to help students find their path</p>
      </footer>
    </div>
  );
}
