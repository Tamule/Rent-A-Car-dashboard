import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAiInsights } from "@/data/mock-data";

export default function AiInsightsCard() {
  const aiInsights = getAiInsights();

  return (
    <Card className="rounded-3xl border border-sky-100 bg-white/80 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-sky-100 p-2 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <CardTitle className="text-base font-semibold">AI Insights</CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {aiInsights.map((insight, index) => (
            <div
              key={index}
              className="rounded-2xl border border-sky-100 bg-linear-to-r from-sky-50 to-cyan-50 p-3 text-sm text-slate-700 dark:border-sky-950 dark:from-slate-900 dark:to-sky-950/50 dark:text-slate-200"
            >
              {insight}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}