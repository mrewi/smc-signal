"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Signal } from "@/lib/types";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type SignalCardProps = {
  signal: Signal;
  onViewDetails: (signal: Signal) => void;
};

export function SignalCard({ signal, onViewDetails }: SignalCardProps) {
  const isBuy = signal.direction === "BUY";
  
  return (
    <div className="grid items-start gap-4 rounded-lg border p-4 transition-all hover:bg-card/60 sm:grid-cols-2 md:grid-cols-4">
      <div className="flex items-center gap-4">
        {isBuy ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[hsl(var(--chart-2))]/20">
            <ArrowUpRight className="h-5 w-5 text-[hsl(var(--chart-2))]" />
          </div>
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/20">
            <ArrowDownRight className="h-5 w-5 text-destructive" />
          </div>
        )}
        <div>
          <p className="font-semibold">{signal.pair}</p>
          <p className="text-sm text-muted-foreground">{signal.timeframe}</p>
        </div>
      </div>
      <div className="grid gap-1">
        <p className="text-sm font-medium">Entry</p>
        <p className="text-sm text-muted-foreground">{signal.entry.toLocaleString()}</p>
      </div>
      <div className="grid gap-1 sm:grid-cols-2 sm:col-span-2 md:col-span-1 md:grid-cols-1">
        <div className="grid gap-1">
          <p className="text-sm font-medium">Stop Loss</p>
          <p className="text-sm text-muted-foreground">{signal.stopLoss.toLocaleString()}</p>
        </div>
        <div className="grid gap-1">
          <p className="text-sm font-medium">Take Profit</p>
          <p className="text-sm text-muted-foreground">{signal.takeProfit.toLocaleString()}</p>
        </div>
      </div>
      <div className="flex flex-col items-start gap-2 sm:items-end sm:flex-row sm:col-span-2 md:col-span-1 md:flex-col md:items-start">
         <div className="flex items-center gap-2">
            <Badge variant={signal.status === "Active" ? "default" : "secondary"}>{signal.status}</Badge>
            <Badge variant="outline">{signal.riskRewardRatio.toFixed(1)}R</Badge>
         </div>
        <div className="flex items-center gap-2 sm:ml-auto md:ml-0">
          <Button variant="outline" size="sm" onClick={() => onViewDetails(signal)}>
            View Details
          </Button>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(signal.timestamp), { addSuffix: true })}
          </p>
        </div>
      </div>
    </div>
  );
}
