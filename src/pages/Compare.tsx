import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { careers, Career } from "@/data/careers";
import { Button } from "@/components/ui/button";
import { Compass, ArrowLeft, Plus, X, Scale } from "lucide-react";
import { CareerSelector } from "@/components/CareerSelector";
import { ComparisonTable } from "@/components/ComparisonTable";

export default function Compare() {
  const navigate = useNavigate();
  const [selectedCareers, setSelectedCareers] = useState<[Career | null, Career | null]>([null, null]);
  const [selectorOpen, setSelectorOpen] = useState<0 | 1 | null>(null);

  const handleSelectCareer = (career: Career) => {
    if (selectorOpen !== null) {
      const newSelection = [...selectedCareers] as [Career | null, Career | null];
      newSelection[selectorOpen] = career;
      setSelectedCareers(newSelection);
      setSelectorOpen(null);
    }
  };

  const handleRemoveCareer = (index: 0 | 1) => {
    const newSelection = [...selectedCareers] as [Career | null, Career | null];
    newSelection[index] = null;
    setSelectedCareers(newSelection);
  };

  const availableCareers = careers.filter(
    (c) => !selectedCareers.some((selected) => selected?.id === c.id)
  );

  const bothSelected = selectedCareers[0] && selectedCareers[1];

  return (
    <div className="min-h-screen gradient-hero">
      <div className="container max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => navigate(-1)} className="-ml-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-primary" />
            <span className="font-bold text-foreground">Career Compass</span>
          </div>
          <div className="w-20" />
        </div>

        {/* Page Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-4">
            <Scale className="w-4 h-4" />
            <span className="font-semibold text-sm">Compare Careers</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Side-by-Side Comparison
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Select two careers to compare their requirements, growth outlook, and more.
          </p>
        </div>

        {/* Career Selection Cards */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {[0, 1].map((index) => {
            const career = selectedCareers[index as 0 | 1];
            return (
              <div
                key={index}
                className="relative rounded-2xl border-2 border-dashed border-border bg-card/50 p-6 min-h-[180px] flex flex-col items-center justify-center transition-all hover:border-primary/50"
              >
                {career ? (
                  <>
                    <button
                      onClick={() => handleRemoveCareer(index as 0 | 1)}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-muted hover:bg-destructive/10 hover:text-destructive transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <span className="text-5xl mb-3">{career.emoji}</span>
                    <h3 className="text-xl font-bold text-foreground text-center">
                      {career.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-center mt-1">
                      {career.shortDescription}
                    </p>
                  </>
                ) : (
                  <button
                    onClick={() => setSelectorOpen(index as 0 | 1)}
                    className="flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                      <Plus className="w-8 h-8" />
                    </div>
                    <span className="font-medium">Select Career {index + 1}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        {bothSelected && (
          <ComparisonTable
            career1={selectedCareers[0]!}
            career2={selectedCareers[1]!}
          />
        )}

        {!bothSelected && (
          <div className="text-center py-12 text-muted-foreground">
            <Scale className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>Select two careers above to see a detailed comparison</p>
          </div>
        )}

        {/* Career Selector Modal */}
        {selectorOpen !== null && (
          <CareerSelector
            careers={availableCareers}
            onSelect={handleSelectCareer}
            onClose={() => setSelectorOpen(null)}
          />
        )}
      </div>
    </div>
  );
}
