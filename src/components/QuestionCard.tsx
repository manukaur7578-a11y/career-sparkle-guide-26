import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Question } from "@/data/questions";

interface QuestionCardProps {
  question: Question;
  onAnswer: (traits: string[]) => void;
  isFirst: boolean;
  isLast: boolean;
  onBack?: () => void;
}

export function QuestionCard({ question, onAnswer, isFirst, isLast, onBack }: QuestionCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = (optionId: string) => {
    setSelectedId(optionId);
  };

  const handleContinue = () => {
    if (!selectedId) return;
    const selected = question.options.find(o => o.id === selectedId);
    if (selected) {
      onAnswer(selected.traits);
      setSelectedId(null);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          {question.question}
        </h2>
        {question.subtitle && (
          <p className="text-muted-foreground">{question.subtitle}</p>
        )}
      </div>

      <div className="grid gap-3 mb-8">
        {question.options.map((option, index) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={cn(
              "w-full p-4 md:p-5 rounded-2xl border-2 text-left transition-all duration-200",
              "hover:border-primary hover:shadow-elevated",
              "animate-fade-in",
              selectedId === option.id
                ? "border-primary bg-primary/5 shadow-glow"
                : "border-border bg-card"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">{option.emoji}</span>
              <span className="text-base md:text-lg font-medium text-foreground">
                {option.text}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        {!isFirst && (
          <Button
            variant="outline"
            size="lg"
            onClick={onBack}
            className="flex-1"
          >
            Back
          </Button>
        )}
        <Button
          size="lg"
          onClick={handleContinue}
          disabled={!selectedId}
          className={cn("flex-1", isFirst && "w-full")}
        >
          {isLast ? "See My Results" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
