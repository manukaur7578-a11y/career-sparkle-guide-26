import { useState } from "react";
import { Career } from "@/data/careers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Search } from "lucide-react";

interface CareerSelectorProps {
  careers: Career[];
  onSelect: (career: Career) => void;
  onClose: () => void;
}

export function CareerSelector({ careers, onSelect, onClose }: CareerSelectorProps) {
  const [search, setSearch] = useState("");

  const filteredCareers = careers.filter(
    (career) =>
      career.title.toLowerCase().includes(search.toLowerCase()) ||
      career.shortDescription.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[80vh] bg-card rounded-2xl shadow-xl border border-border overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-4 z-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-foreground">Select a Career</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search careers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Career List */}
        <div className="overflow-y-auto max-h-[calc(80vh-120px)] p-4">
          {filteredCareers.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No careers found matching "{search}"
            </p>
          ) : (
            <div className="space-y-2">
              {filteredCareers.map((career) => (
                <button
                  key={career.id}
                  onClick={() => onSelect(career)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all text-left"
                >
                  <span className="text-3xl">{career.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">
                      {career.title}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {career.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
