import { Header } from '@/components/dashboard/header';
import { MarketOverview } from '@/components/dashboard/market-overview';
import { ActiveSignals } from '@/components/dashboard/active-signals';
import { SignalHistory } from '@/components/dashboard/signal-history';
import { PerformanceSummary } from '@/components/dashboard/performance-summary';
import { Settings } from '@/components/dashboard/settings';
import { Footer } from '@/components/dashboard/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <MarketOverview />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ActiveSignals />
          </div>
          <div className="grid gap-4 md:gap-8">
             <PerformanceSummary />
             <Settings />
          </div>
        </div>
        <SignalHistory />
      </main>
      <Footer />
    </div>
  );
}
