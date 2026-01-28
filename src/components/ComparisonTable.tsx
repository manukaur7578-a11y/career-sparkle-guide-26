import { Career } from "@/data/careers";
import { cn } from "@/lib/utils";
import {
  Clock,
  TrendingUp,
  DollarSign,
  GraduationCap,
  Briefcase,
  Sparkles,
} from "lucide-react";

interface ComparisonTableProps {
  career1: Career;
  career2: Career;
}

export function ComparisonTable({ career1, career2 }: ComparisonTableProps) {
  const colorClasses = {
    primary: "bg-primary/10 border-primary/20",
    accent: "bg-accent/10 border-accent/20",
    success: "bg-success/10 border-success/20",
  };

  const rows = [
    {
      label: "Duration",
      icon: Clock,
      value1: career1.duration,
      value2: career2.duration,
    },
    {
      label: "Growth Outlook",
      icon: TrendingUp,
      value1: career1.growthOutlook,
      value2: career2.growthOutlook,
      highlight: true,
    },
    {
      label: "Salary Range",
      icon: DollarSign,
      value1: career1.salaryRange,
      value2: career2.salaryRange,
    },
    {
      label: "Key Courses",
      icon: GraduationCap,
      value1: career1.courses.slice(0, 3).join(", "),
      value2: career2.courses.slice(0, 3).join(", "),
    },
    {
      label: "Top Skills",
      icon: Sparkles,
      value1: career1.skills.slice(0, 3).join(", "),
      value2: career2.skills.slice(0, 3).join(", "),
    },
    {
      label: "Job Roles",
      icon: Briefcase,
      value1: career1.jobRoles.slice(0, 2).join(", "),
      value2: career2.jobRoles.slice(0, 2).join(", "),
    },
  ];

  const getGrowthColor = (growth: string) => {
    if (growth === "High" || growth === "Very High") return "text-success";
    if (growth === "Moderate") return "text-warning";
    return "text-muted-foreground";
  };

  return (
    <div className="animate-fade-in">
      {/* Header Row */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="font-semibold text-muted-foreground text-sm uppercase tracking-wide">
          Attribute
        </div>
        <div
          className={cn(
            "rounded-xl p-4 border-2 text-center",
            colorClasses[career1.color]
          )}
        >
          <span className="text-2xl">{career1.emoji}</span>
          <h3 className="font-bold text-foreground mt-1">{career1.title}</h3>
        </div>
        <div
          className={cn(
            "rounded-xl p-4 border-2 text-center",
            colorClasses[career2.color]
          )}
        >
          <span className="text-2xl">{career2.emoji}</span>
          <h3 className="font-bold text-foreground mt-1">{career2.title}</h3>
        </div>
      </div>

      {/* Comparison Rows */}
      <div className="space-y-2">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={cn(
              "grid grid-cols-3 gap-4 items-center py-4 px-4 rounded-xl",
              index % 2 === 0 ? "bg-muted/30" : "bg-transparent"
            )}
          >
            <div className="flex items-center gap-2">
              <row.icon className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground text-sm">
                {row.label}
              </span>
            </div>
            <div
              className={cn(
                "text-center text-sm",
                row.highlight ? getGrowthColor(row.value1) : "text-foreground"
              )}
            >
              {row.value1}
            </div>
            <div
              className={cn(
                "text-center text-sm",
                row.highlight ? getGrowthColor(row.value2) : "text-foreground"
              )}
            >
              {row.value2}
            </div>
          </div>
        ))}
      </div>

      {/* Description Comparison */}
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div
          className={cn(
            "rounded-2xl p-6 border-2",
            colorClasses[career1.color]
          )}
        >
          <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="text-xl">{career1.emoji}</span>
            About {career1.title}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {career1.fullDescription}
          </p>
        </div>
        <div
          className={cn(
            "rounded-2xl p-6 border-2",
            colorClasses[career2.color]
          )}
        >
          <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="text-xl">{career2.emoji}</span>
            About {career2.title}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {career2.fullDescription}
          </p>
        </div>
      </div>
    </div>
  );
}
