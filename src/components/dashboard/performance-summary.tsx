import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { performanceSummaryData } from "@/lib/data";
import { Target, TrendingUp, TrendingDown, Ratio, ListChecks } from "lucide-react";

export function PerformanceSummary() {
  const { totalSignals, winCount, lossCount, winRate, averageRR } = performanceSummaryData;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Summary</CardTitle>
        <CardDescription>A quick look at historical performance.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
         <div className="flex items-center space-x-4 rounded-md border p-4">
            <ListChecks />
            <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">Total Signals</p>
                <p className="text-sm text-muted-foreground">{totalSignals}</p>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-4 rounded-md border p-4">
                <TrendingUp className="text-[hsl(var(--chart-2))]"/>
                <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Wins</p>
                    <p className="text-sm text-muted-foreground">{winCount}</p>
                </div>
            </div>
            <div className="flex items-center space-x-4 rounded-md border p-4">
                <TrendingDown className="text-destructive"/>
                <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Losses</p>
                    <p className="text-sm text-muted-foreground">{lossCount}</p>
                </div>
            </div>
        </div>
        <div className="flex items-center space-x-4 rounded-md border p-4">
            <Target />
            <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">Win Rate</p>
                <p className="text-sm text-muted-foreground">{winRate.toFixed(1)}%</p>
            </div>
        </div>
        <div className="flex items-center space-x-4 rounded-md border p-4">
            <Ratio />
            <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">Average R:R</p>
                <p className="text-sm text-muted-foreground">{averageRR.toFixed(1)}R</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
