import { Waves } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <nav className="flex w-full items-center gap-6 text-lg font-medium md:text-sm">
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-semibold md:text-base"
        >
          <Waves className="h-6 w-6 text-primary" />
          <span className="font-headline">SMC Signals</span>
        </a>
        <div className="ml-auto flex items-center gap-4">
           <div className="text-sm text-muted-foreground">
            Market Scanning...
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
