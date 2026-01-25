import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Career } from "@/data/careers";
import { ArrowLeft, BookOpen, Briefcase, Clock, DollarSign, Star, TrendingUp } from "lucide-react";

interface CareerDetailProps {
  career: Career;
  onBack: () => void;
}

export function CareerDetail({ career, onBack }: CareerDetailProps) {
  const colorClasses = {
    primary: "from-primary/20 to-primary/5",
    accent: "from-accent/20 to-accent/5",
    success: "from-success/20 to-success/5",
  };

  return (
    <div className="animate-fade-in">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 -ml-2"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Results
      </Button>

      <div className={cn(
        "rounded-3xl p-6 md:p-8 mb-8 bg-gradient-to-br",
        colorClasses[career.color]
      )}>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{career.emoji}</span>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              {career.title}
            </h1>
            <p className="text-muted-foreground mt-1">{career.shortDescription}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-card/80 backdrop-blur rounded-xl p-4">
            <Clock className="w-5 h-5 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">Duration</p>
            <p className="font-semibold text-foreground">{career.duration}</p>
          </div>
          <div className="bg-card/80 backdrop-blur rounded-xl p-4">
            <TrendingUp className="w-5 h-5 text-success mb-2" />
            <p className="text-sm text-muted-foreground">Growth</p>
            <p className="font-semibold text-foreground">{career.growthOutlook}</p>
          </div>
          <div className="bg-card/80 backdrop-blur rounded-xl p-4">
            <DollarSign className="w-5 h-5 text-accent mb-2" />
            <p className="text-sm text-muted-foreground">Salary Range</p>
            <p className="font-semibold text-foreground">{career.salaryRange}</p>
          </div>
          <div className="bg-card/80 backdrop-blur rounded-xl p-4">
            <Star className="w-5 h-5 text-warning mb-2" />
            <p className="text-sm text-muted-foreground">Match</p>
            <p className="font-semibold text-foreground">Excellent</p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </span>
            About This Career
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {career.fullDescription}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">
            🎓 Recommended Courses
          </h2>
          <div className="flex flex-wrap gap-2">
            {career.courses.map((course) => (
              <span
                key={course}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
              >
                {course}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">
            💪 Skills You'll Develop
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {career.skills.map((skill) => (
              <div
                key={skill}
                className="px-4 py-3 bg-muted rounded-xl text-sm font-medium text-foreground"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            Career Paths
          </h2>
          <div className="space-y-2">
            {career.jobRoles.map((role, index) => (
              <div
                key={role}
                className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl"
              >
                <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <span className="font-medium text-foreground">{role}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
