import { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { calculateCareerMatches, Career } from "@/data/careers";
import { CareerCard } from "@/components/CareerCard";
import { CareerDetail } from "@/components/CareerDetail";
import { Button } from "@/components/ui/button";
import { Compass, RotateCcw, Share2, Sparkles } from "lucide-react";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  // Get answers from navigation state
  const answers = location.state?.answers as Record<string, string[]> | undefined;

  // Redirect if no answers
  if (!answers) {
    return <Navigate to="/" replace />;
  }

  const matchedCareers = calculateCareerMatches(answers);

  const handleViewDetails = (career: Career) => {
    setSelectedCareer(career);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToResults = () => {
    setSelectedCareer(null);
  };

  const handleRetake = () => {
    navigate("/assessment");
  };

  if (selectedCareer) {
    return (
      <div className="min-h-screen gradient-hero">
        <div className="container max-w-3xl mx-auto px-4 py-8">
          <CareerDetail career={selectedCareer} onBack={handleBackToResults} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Compass className="w-6 h-6 text-primary" />
          <span className="font-bold text-foreground">Career Compass</span>
        </div>

        {/* Results Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 text-success rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold text-sm">Assessment Complete!</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Your Top Career Matches
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Based on your interests, personality, and values, here are the careers
            that align best with who you are.
          </p>
        </div>

        {/* Career Cards */}
        <div className="space-y-4 mb-8">
          {matchedCareers.map((career, index) => (
            <CareerCard
              key={career.id}
              career={career}
              rank={index + 1}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" size="lg" onClick={handleRetake}>
            <RotateCcw className="w-4 h-4" />
            Retake Assessment
          </Button>
          <Button variant="soft" size="lg">
            <Share2 className="w-4 h-4" />
            Share Results
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-muted-foreground text-xs mt-8 max-w-md mx-auto">
          These recommendations are based on your assessment responses and are meant
          to guide, not limit, your career exploration. Always explore multiple paths!
        </p>
      </div>
    </div>
  );
}
