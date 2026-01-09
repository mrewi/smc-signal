"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { activeSignals } from "@/lib/data";
import { SignalCard } from "./signal-card";
import { SignalDetailsDrawer } from "./signal-details-drawer";
import type { Signal } from "@/lib/types";

export function ActiveSignals() {
  const [selectedSignal, setSelectedSignal] = React.useState<Signal | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  const handleViewDetails = (signal: Signal) => {
    setSelectedSignal(signal);
    setIsDrawerOpen(true);
  };

  const handleDrawerOpenChange = (open: boolean) => {
    setIsDrawerOpen(open);
    if (!open) {
      setSelectedSignal(null);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Active Signals</CardTitle>
          <CardDescription>Live and pending SMC-based trade setups.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {activeSignals.length > 0 ? (
            activeSignals.map((signal) => (
              <SignalCard key={signal.id} signal={signal} onViewDetails={handleViewDetails} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
              <div className="text-3xl">🧐</div>
              <h3 className="mt-4 text-lg font-semibold">No Valid Setups</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                There are no valid SMC setups at the moment. The market is being scanned.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      <SignalDetailsDrawer
        signal={selectedSignal}
        isOpen={isDrawerOpen}
        onOpenChange={handleDrawerOpenChange}
      />
    </>
  );
}
