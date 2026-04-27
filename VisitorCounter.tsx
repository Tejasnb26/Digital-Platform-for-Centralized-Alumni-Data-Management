import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Eye } from "lucide-react";

interface VisitorCounterProps {
  variant?: "hero" | "badge" | "minimal";
}

const VisitorCounter = ({ variant = "badge" }: VisitorCounterProps) => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const fetchCount = async () => {
      const { count: total, error } = await supabase
        .from("site_visits")
        .select("id", { count: "exact", head: true });
      if (!error) setCount(total ?? 0);
    };
    fetchCount();

    const interval = setInterval(fetchCount, 15000);
    return () => clearInterval(interval);
  }, []);

  if (count === null) return null;

  const formatted = count.toLocaleString();

  if (variant === "hero") {
    return (
      <div className="inline-flex items-center gap-3 bg-primary/90 backdrop-blur-md border-2 border-primary-foreground/30 rounded-full px-6 py-3 animate-fade-in shadow-lg">
        <div className="relative">
          <Eye className="h-6 w-6 text-primary-foreground" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 bg-green-400 rounded-full animate-pulse" />
        </div>
        <span className="text-2xl font-extrabold text-primary-foreground">{formatted}</span>
        <span className="text-sm font-semibold text-primary-foreground/80">Total Visits</span>
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-lg px-3 py-1.5">
        <Eye className="h-4 w-4 text-primary" />
        <span className="text-sm font-bold text-primary">{formatted}</span>
        <span className="text-xs text-muted-foreground">visits</span>
      </div>
    );
  }

  // badge variant (default)
  return (
    <div className="inline-flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2 shadow-sm animate-fade-in">
      <div className="relative">
        <Eye className="h-4 w-4 text-primary" />
        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 bg-green-400 rounded-full animate-pulse" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold text-foreground">{formatted}</span>
        <span className="text-[10px] text-muted-foreground font-medium">Total Visits</span>
      </div>
    </div>
  );
};

export default VisitorCounter;