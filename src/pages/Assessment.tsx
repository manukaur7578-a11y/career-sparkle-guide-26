import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "@/data/questions";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { Compass } from "lucide-react";

export default function Assessment() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (traits: string[]) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: traits,
    };
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Navigate to results with answers
      navigate("/results", { state: { answers: newAnswers } });
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="min-h-screen gradient-hero">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Compass className="w-6 h-6 text-primary" />
          <span className="font-bold text-foreground">Career Compass</span>
        </div>

        {/* Progress */}
        <ProgressBar
          current={currentIndex + 1}
          total={questions.length}
          className="mb-8"
        />

        {/* Question */}
        <div className="bg-card rounded-3xl p-6 md:p-8 shadow-elevated">
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            onAnswer={handleAnswer}
            isFirst={currentIndex === 0}
            isLast={currentIndex === questions.length - 1}
            onBack={handleBack}
          />
        </div>

        {/* Encouragement */}
        <p className="text-center text-muted-foreground text-sm mt-6">
          {currentIndex < 3
            ? "Take your time – there are no wrong answers! 🌟"
            : currentIndex < 7
            ? "You're doing great! Keep going! 💪"
            : "Almost there! Just a few more questions! 🎯"}
        </p>
      </div>
    </div>
  );
}
