"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { historicalSignals as allSignals } from "@/lib/data";
import type { HistoricalSignal } from "@/lib/types";

export function SignalHistory() {
  const [pairFilter, setPairFilter] = React.useState("all");
  const [timeframeFilter, setTimeframeFilter] = React.useState("all");
  const [outcomeFilter, setOutcomeFilter] = React.useState("all");

  const pairs = ["all", ...Array.from(new Set(allSignals.map((s) => s.pair)))];
  const timeframes = ["all", ...Array.from(new Set(allSignals.map((s) => s.timeframe)))];
  const outcomes = ["all", "TP Hit", "SL Hit", "Breakeven"];

  const filteredSignals = allSignals.filter((signal) => {
    return (
      (pairFilter === "all" || signal.pair === pairFilter) &&
      (timeframeFilter === "all" || signal.timeframe === timeframeFilter) &&
      (outcomeFilter === "all" || signal.outcome === outcomeFilter)
    );
  });
  
  const getOutcomeBadge = (outcome: HistoricalSignal['outcome']) => {
    switch (outcome) {
      case 'TP Hit':
        return <Badge className="border-transparent bg-[hsl(var(--chart-2))]/20 text-[hsl(var(--chart-2))] hover:bg-[hsl(var(--chart-2))]/30">TP Hit</Badge>;
      case 'SL Hit':
        return <Badge className="border-transparent bg-destructive/20 text-destructive hover:bg-destructive/30">SL Hit</Badge>;
      case 'Breakeven':
        return <Badge variant="secondary">Breakeven</Badge>;
      default:
        return <Badge variant="outline">{outcome}</Badge>;
    }
  };
  
  const getDirectionBadge = (direction: "BUY" | "SELL") => {
    const baseClasses = "border-transparent";
    if (direction === "BUY") {
      return (
        <Badge className={`${baseClasses} bg-[hsl(var(--chart-2))]/20 text-[hsl(var(--chart-2))] hover:bg-[hsl(var(--chart-2))]/30`}>
          {direction}
        </Badge>
      );
    }
    return (
      <Badge className={`${baseClasses} bg-destructive/20 text-destructive hover:bg-destructive/30`}>
        {direction}
      </Badge>
    );
  };


  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle>Signal History</CardTitle>
            <CardDescription>Review past performance and outcomes.</CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Select value={pairFilter} onValueChange={setPairFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Pair" />
              </SelectTrigger>
              <SelectContent>
                {pairs.map((p) => <SelectItem key={p} value={p}>{p === 'all' ? 'All Pairs' : p}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={timeframeFilter} onValueChange={setTimeframeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Timeframe" />
              </SelectTrigger>
              <SelectContent>
                {timeframes.map((tf) => <SelectItem key={tf} value={tf}>{tf === 'all' ? 'All Timeframes' : tf}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={outcomeFilter} onValueChange={setOutcomeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Outcome" />
              </SelectTrigger>
              <SelectContent>
                {outcomes.map((o) => <SelectItem key={o} value={o}>{o === 'all' ? 'All Outcomes' : o}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pair</TableHead>
              <TableHead className="hidden sm:table-cell">Timeframe</TableHead>
              <TableHead>Direction</TableHead>
              <TableHead>Entry</TableHead>
              <TableHead>Outcome</TableHead>
              <TableHead className="text-right">R:R</TableHead>
              <TableHead className="text-right hidden sm:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSignals.length > 0 ? (
                filteredSignals.map((signal) => (
                <TableRow key={signal.id}>
                    <TableCell>
                        <div className="font-medium">{signal.pair}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{signal.timeframe}</TableCell>
                    <TableCell>
                       {getDirectionBadge(signal.direction)}
                    </TableCell>
                    <TableCell>{signal.entry.toLocaleString()}</TableCell>
                    <TableCell>{getOutcomeBadge(signal.outcome)}</TableCell>
                    <TableCell className="text-right">{signal.riskRewardRatio.toFixed(1)}R</TableCell>
                    <TableCell className="text-right hidden sm:table-cell">{signal.date}</TableCell>
                </TableRow>
                ))
            ) : (
                <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                        No signals match the current filters.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
