"use client";

import * as React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Signal } from "@/lib/types";
import { CheckCircle, BrainCircuit, Loader2 } from "lucide-react";
import { getSignalExplanation } from "@/app/actions";
import type { ExplainSignalReasoningOutput } from "@/ai/flows/explain-signal-reasoning";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

type SignalDetailsDrawerProps = {
  signal: Signal | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

const MiniChart = ({ signal }: { signal: Signal }) => {
    // Generate some plausible but fake price data around the signal levels
    const data = React.useMemo(() => {
        const priceData = [];
        const range = signal.takeProfit - signal.stopLoss;
        const entryIndex = 50;

        for (let i = 0; i < 100; i++) {
            let price;
            if (i < entryIndex) {
                 price = signal.entry + (Math.random() - 0.4) * range * 0.3;
            } else {
                const progress = (i - entryIndex) / (100 - entryIndex);
                price = signal.entry + (Math.random() - 0.5) * range * 0.2 + (signal.direction === 'BUY' ? 1 : -1) * progress * range;
            }
            priceData.push({ name: `p${i}`, price: parseFloat(price.toFixed(2)) });
        }
        return priceData;
    }, [signal]);
    
    const domain = [
        Math.min(signal.stopLoss, ...data.map(d => d.price)),
        Math.max(signal.takeProfit, ...data.map(d => d.price))
    ];

    return (
        <div className="h-48 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <Line type="monotone" dataKey="price" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
                    <YAxis domain={domain} hide />
                     <XAxis dataKey="name" hide />
                     <Tooltip 
                        contentStyle={{
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))'
                        }}
                     />
                    <ReferenceLine y={signal.entry} label={{ value: "Entry", position: "right", fill: 'hsl(var(--foreground))', fontSize: 10 }} stroke="hsl(var(--primary))" strokeDasharray="3 3" />
                    <ReferenceLine y={signal.takeProfit} label={{ value: "TP", position: "right", fill: 'hsl(var(--foreground))', fontSize: 10 }} stroke="hsl(var(--chart-2))" strokeDasharray="3 3" />
                    <ReferenceLine y={signal.stopLoss} label={{ value: "SL", position: "right", fill: 'hsl(var(--foreground))', fontSize: 10 }} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};


export function SignalDetailsDrawer({ signal, isOpen, onOpenChange }: SignalDetailsDrawerProps) {
  const [aiResponse, setAiResponse] = React.useState<ExplainSignalReasoningOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Reset AI state when the drawer is closed or the signal changes
    if (!isOpen) {
      setAiResponse(null);
      setIsLoading(false);
      setError(null);
    }
  }, [isOpen]);

  const handleExplainSignal = async () => {
    if (!signal) return;
    setIsLoading(true);
    setError(null);
    setAiResponse(null);
    try {
      const response = await getSignalExplanation({
        pair: signal.pair,
        timeframe: signal.timeframe,
        direction: signal.direction,
        marketStructureBreak: signal.confluence.marketStructureBreak,
        liquiditySweep: signal.confluence.liquiditySweep,
        displacement: signal.confluence.displacement,
        orderBlock: signal.confluence.orderBlock,
        premiumDiscount: signal.confluence.premiumDiscount,
      });
      setAiResponse(response);
    } catch (e) {
      setError("Failed to get explanation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const confluenceItems = signal ? Object.entries(signal.confluence).filter(([, value]) => value === true) : [];

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        {signal && (
          <>
            <SheetHeader>
              <SheetTitle>
                {signal.pair} - {signal.direction} Signal
              </SheetTitle>
              <SheetDescription>
                Detailed breakdown of the {signal.timeframe} trade setup.
              </SheetDescription>
            </SheetHeader>
            <div className="py-4 space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <p className="text-sm text-muted-foreground">Entry</p>
                        <p className="font-semibold">{signal.entry.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Stop Loss</p>
                        <p className="font-semibold text-destructive">{signal.stopLoss.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Take Profit</p>
                        <p className="font-semibold text-[hsl(var(--chart-2))]">{signal.takeProfit.toLocaleString()}</p>
                    </div>
                </div>

                <MiniChart signal={signal} />
                
                <Separator />
                <div>
                    <h4 className="text-md font-semibold mb-2">Confluence Checklist</h4>
                    <div className="space-y-2">
                        {confluenceItems.map(([key]) => (
                             <div key={key} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-[hsl(var(--chart-2))]"/>
                                <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <Separator />
                <div>
                    <h4 className="text-md font-semibold mb-2">AI Explanation</h4>
                    {isLoading ? (
                        <div className="flex items-center justify-center rounded-lg border border-dashed p-8">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : error ? (
                         <Alert variant="destructive">
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    ) : aiResponse ? (
                        <Alert>
                           <BrainCircuit className="h-4 w-4" />
                           <AlertTitle>AI Analysis</AlertTitle>
                           <AlertDescription>{aiResponse.explanation}</AlertDescription>
                        </Alert>
                    ) : null}
                    {!aiResponse && (
                       <Button onClick={handleExplainSignal} disabled={isLoading} className="w-full">
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                            Explain with AI
                        </Button>
                    )}
                </div>

            </div>
            <SheetFooter>
               <div className="flex w-full justify-between items-center text-xs text-muted-foreground">
                    <p>R:R Ratio: <Badge variant="secondary">{signal.riskRewardRatio.toFixed(1)}R</Badge></p>
                    <p>Status: <Badge variant={signal.status === "Active" ? "default" : "outline"}>{signal.status}</Badge></p>
                </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
