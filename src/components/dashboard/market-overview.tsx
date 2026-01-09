import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { marketBiases } from "@/lib/data";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Badge } from "../ui/badge";

export function MarketOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {marketBiases.map((market) => (
        <Card key={market.pair}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {market.pair} - {market.timeframe}
            </CardTitle>
            {market.bias === "Bullish" && <TrendingUp className="h-4 w-4 text-[hsl(var(--chart-2))]" />}
            {market.bias === "Bearish" && <TrendingDown className="h-4 w-4 text-destructive" />}
            {market.bias === "Ranging" && <Minus className="h-4 w-4 text-muted-foreground" />}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{market.bias}</div>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <Badge variant={market.lastStructureEvent === 'BOS' ? 'secondary' : 'outline'} >{market.lastStructureEvent}</Badge>
                <Badge variant={market.lastLiquidityEvent.includes('High') ? 'destructive' : 'default'} className={market.lastLiquidityEvent.includes('High') ? 'bg-destructive/20 text-destructive border-transparent' : 'bg-[hsl(var(--chart-2))]/20 text-[hsl(var(--chart-2))] border-transparent'}>{market.lastLiquidityEvent}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
