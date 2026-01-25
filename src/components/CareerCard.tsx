import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Career } from "@/data/careers";
import { ChevronRight, Clock, TrendingUp } from "lucide-react";

interface CareerCardProps {
  career: Career;
  rank: number;
  onViewDetails: (career: Career) => void;
}

export function CareerCard({ career, rank, onViewDetails }: CareerCardProps) {
  const colorClasses = {
    primary: "border-primary/20 bg-primary/5",
    accent: "border-accent/20 bg-accent/5",
    success: "border-success/20 bg-success/5",
  };

  const badgeClasses = {
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent text-accent-foreground",
    success: "bg-success text-success-foreground",
  };

  return (
    <div
      className={cn(
        "rounded-2xl border-2 p-5 md:p-6 transition-all duration-300",
        "hover:shadow-elevated hover:-translate-y-1 cursor-pointer",
        "animate-fade-in",
        colorClasses[career.color]
      )}
      style={{ animationDelay: `${rank * 100}ms` }}
      onClick={() => onViewDetails(career)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{career.emoji}</span>
          <div>
            <h3 className="text-xl font-bold text-foreground">{career.title}</h3>
            <span
              className={cn(
                "inline-block px-2 py-0.5 rounded-full text-xs font-semibold mt-1",
                badgeClasses[career.color]
              )}
            >
              #{rank} Match
            </span>
          </div>
        </div>
      </div>

      <p className="text-muted-foreground mb-4">{career.shortDescription}</p>

      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{career.duration}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <TrendingUp className="w-4 h-4" />
          <span>{career.growthOutlook} Growth</span>
        </div>
      </div>

      <Button variant="soft" size="sm" className="w-full group">
        Explore This Career
        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
}
