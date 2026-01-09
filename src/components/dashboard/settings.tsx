"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const pairs = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "ADAUSDT"];
const timeframes = ["15m", "1h", "4h"];

export function Settings() {
  const [enabledPairs, setEnabledPairs] = React.useState<Record<string, boolean>>({
    BTCUSDT: true,
    ETHUSDT: true,
    SOLUSDT: true,
    ADAUSDT: false,
  });

  const handlePairToggle = (pair: string) => {
    setEnabledPairs((prev) => ({ ...prev, [pair]: !prev[pair] }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <CardDescription>Customize pairs and timeframes to monitor.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
            <h4 className="font-medium">Pairs</h4>
            {pairs.map((pair) => (
                 <div key={pair} className="flex items-center justify-between">
                    <Label htmlFor={`pair-${pair}`} className="font-normal">{pair}</Label>
                    <Switch
                        id={`pair-${pair}`}
                        checked={enabledPairs[pair]}
                        onCheckedChange={() => handlePairToggle(pair)}
                    />
                </div>
            ))}
        </div>
        <div className="space-y-2">
            <h4 className="font-medium">Timeframe</h4>
             <Select defaultValue="15m">
              <SelectTrigger>
                <SelectValue placeholder="Select timeframe" />
              </SelectTrigger>
              <SelectContent>
                {timeframes.map((tf) => (
                  <SelectItem key={tf} value={tf}>{tf}</SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>
        <div className="space-y-2">
            <h4 className="font-medium">Alerts</h4>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                    <Label className="text-base">Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                        Coming soon in a future update.
                    </p>
                </div>
                <Switch disabled />
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
