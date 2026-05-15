"use client";

import React, { useState, useEffect } from 'react';
import { InstitutionalChart } from '@/components/dashboard/InstitutionalChart';
import { GlobalAssetHeatmap } from '@/components/dashboard/GlobalAssetHeatmap';
import { FearGreedOscillator } from '@/components/dashboard/FearGreedOscillator';
import { MacroIntelligenceFeed } from '@/components/dashboard/MacroIntelligenceFeed';
import { SentimentTransformer } from '@/components/dashboard/SentimentTransformer';
import { TradingPanel } from '@/components/dashboard/TradingPanel';
import { SyntheticAlphaEngine, type MarketDataPoint } from '@/app/lib/market-engine';
import { AuthDialog } from '@/components/auth/AuthDialog';
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import { useUser } from '@/firebase';
import { Activity, Zap, Cpu, Compass, Globe, Box, Bell, Search, User as UserIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const engine = new SyntheticAlphaEngine();

type TickerData = {
  symbol: string;
  change: string;
  isPositive: boolean;
};

type NavigationTab = 'explorer' | 'analytics' | 'global' | 'compute' | 'vault';

export default function Dashboard() {
  const user = useUser();
  const [data, setData] = useState<MarketDataPoint[]>([]);
  const [currentPoint, setCurrentPoint] = useState<MarketDataPoint | null>(null);
  const [tickers, setTickers] = useState<TickerData[]>([]);
  const [activeTab, setActiveTab] = useState<NavigationTab>('explorer');
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const initialTickers = ['BTC/USD', 'ETH/USD', 'SPX500', 'GOLD'].map(symbol => ({
      symbol,
      change: (Math.random() * 2).toFixed(2),
      isPositive: Math.random() > 0.5
    }));
    setTickers(initialTickers);

    setData(engine.getHistory());
    
    const interval = setInterval(() => {
      const next = engine.next();
      setCurrentPoint(next);
      setData(prev => [...prev.slice(1), next]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleTabChange = (tab: NavigationTab) => {
    setActiveTab(tab);
    toast({
      title: `Navigation: ${tab.toUpperCase()}`,
      description: `Switching workspace to ${tab}.`,
    });
  };

  const handleUserAction = () => {
    if (user) {
      setIsProfileOpen(true);
    } else {
      setIsAuthOpen(true);
    }
  };

  const handleUtilityAction = (action: string) => {
    toast({
      title: `${action}`,
      description: "This feature is coming soon.",
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    toast({
      title: "Searching",
      description: `Looking for: ${searchQuery}`,
    });
    setSearchQuery("");
  };

  return (
    <TooltipProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground selection:bg-primary/30 font-body">
        {/* Sidebar - Fixed Position */}
        <aside className="w-16 border-r flex flex-col items-center py-6 space-y-8 bg-card/20 z-50 sticky top-0 h-screen">
          <button 
            onClick={() => handleTabChange('explorer')}
            className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30 transition-all hover:scale-105 active:scale-95 glow-indigo group"
          >
            <Zap className="w-6 h-6 text-primary group-hover:text-white transition-colors" fill="currentColor" />
          </button>
          
          <nav className="flex flex-col gap-6">
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => handleTabChange('explorer')}
                  className={cn(
                    "transition-all duration-300 p-2 rounded-md",
                    activeTab === 'explorer' ? "text-primary bg-primary/10 shadow-[0_0_15px_-5px_hsl(var(--primary))]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Compass className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">Explorer</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => handleTabChange('analytics')}
                  className={cn(
                    "transition-all duration-300 p-2 rounded-md",
                    activeTab === 'analytics' ? "text-primary bg-primary/10 shadow-[0_0_15px_-5px_hsl(var(--primary))]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Activity className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">Analytics</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => handleTabChange('global')}
                  className={cn(
                    "transition-all duration-300 p-2 rounded-md",
                    activeTab === 'global' ? "text-primary bg-primary/10 shadow-[0_0_15px_-5px_hsl(var(--primary))]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Globe className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">Global</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => handleTabChange('compute')}
                  className={cn(
                    "transition-all duration-300 p-2 rounded-md",
                    activeTab === 'compute' ? "text-primary bg-primary/10 shadow-[0_0_15px_-5px_hsl(var(--primary))]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Cpu className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">Compute</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => handleTabChange('vault')}
                  className={cn(
                    "transition-all duration-300 p-2 rounded-md",
                    activeTab === 'vault' ? "text-primary bg-primary/10 shadow-[0_0_15px_-5px_hsl(var(--primary))]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Box className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">Vault</p></TooltipContent>
            </Tooltip>
          </nav>

          <div className="mt-auto flex flex-col gap-6 pb-6">
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => handleUtilityAction('Notifications')}
                  className="text-muted-foreground hover:text-white transition-colors p-2 hover:bg-white/5 rounded-md"
                >
                  <Bell className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">Alerts</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={handleUserAction}
                  className={cn(
                    "transition-all duration-300 p-2 rounded-md",
                    user ? "text-accent bg-accent/10 shadow-[0_0_15px_-5px_hsl(var(--accent))]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <UserIcon className="w-5 h-5" strokeWidth={1.25}/>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p className="text-[10px] uppercase tracking-widest">{user ? 'My Profile' : 'Sign In'}</p></TooltipContent>
            </Tooltip>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
          <header className="h-14 border-b flex items-center justify-between px-6 bg-card/10 backdrop-blur-sm z-40 sticky top-0">
            <div className="flex items-center gap-4">
              <h1 className="font-headline font-bold text-sm tracking-[0.2em] uppercase">NEBULA_MARKETS</h1>
              <div className="h-4 w-px bg-border mx-2" />
              <div className="flex gap-4">
                {tickers.map(ticker => (
                  <div key={ticker.symbol} className="flex items-center gap-2 group cursor-pointer" onClick={() => handleUtilityAction(`Ticker: ${ticker.symbol}`)}>
                    <span className="text-[10px] font-bold text-muted-foreground group-hover:text-foreground transition-colors">{ticker.symbol}</span>
                    <span className={`text-[10px] font-mono font-medium ${ticker.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {ticker.isPositive ? '+' : '-'}{ticker.change}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-[10px] font-mono text-accent border-accent/20 bg-accent/5">
                {user ? `User: ${user.email}` : 'Signed Out'}
              </Badge>
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" strokeWidth={1.25} />
                <input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-64 bg-secondary/50 border border-white/5 rounded-md pl-9 pr-4 text-[10px] focus:outline-none focus:border-accent/50 transition-colors uppercase tracking-widest font-mono" 
                  placeholder="Search Markets..." 
                />
              </form>
            </div>
          </header>

          <div className="grid grid-cols-12 gap-px bg-border p-px">
            {/* Top Row: Main Chart & Trading Panel */}
            <section className="col-span-12 lg:col-span-9 bg-background flex flex-col relative group min-h-[600px]">
              <div className="absolute top-4 left-6 z-20 flex flex-col space-y-1">
                <span className="text-[10px] font-headline font-bold tracking-[0.3em] uppercase opacity-50">
                  {activeTab.toUpperCase()}_WORKSPACE
                </span>
                <div className="flex items-baseline gap-3">
                  <h2 className="text-4xl font-headline font-bold">
                    ${currentPoint?.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </h2>
                  <span className="text-sm font-mono text-green-400 font-bold">+1.24%</span>
                </div>
              </div>
              <div className="flex-1 pt-24 pb-8 px-4">
                <InstitutionalChart data={data} />
              </div>
            </section>

            <section className="col-span-12 lg:col-span-3 bg-background border-l flex flex-col p-6 space-y-6 min-h-[600px]">
              <div className="flex flex-col space-y-1">
                <h3 className="font-headline text-xs font-bold uppercase tracking-widest">Market Context</h3>
                <p className="text-[10px] text-muted-foreground uppercase">Real-time sentiment and operations</p>
              </div>
              
              <div className="flex-1 flex flex-col space-y-6">
                <FearGreedOscillator />
                <TradingPanel currentPrice={currentPoint?.price} />
              </div>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                <div className="p-3 glass-panel rounded-lg flex flex-col gap-1">
                  <span className="text-[8px] text-muted-foreground uppercase font-bold tracking-tighter">AI CONFIDENCE</span>
                  <span className="text-sm font-headline font-bold text-accent">{currentPoint?.confidence.toFixed(1)}%</span>
                </div>
                <div className="p-3 glass-panel rounded-lg flex flex-col gap-1">
                  <span className="text-[8px] text-muted-foreground uppercase font-bold tracking-tighter">VOLATILITY</span>
                  <span className="text-sm font-headline font-bold text-primary">{currentPoint?.volatility.toFixed(2)}σ</span>
                </div>
              </div>
            </section>

            {/* Bottom Row: Heatmap, Sentiment, Macro */}
            <section className="col-span-12 xl:col-span-5 bg-background border-t p-6 flex flex-col min-h-[450px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headline text-xs font-bold uppercase tracking-widest">Global Heatmap</h3>
                <span className="text-[10px] opacity-40 uppercase tracking-tighter font-mono">Live Data...</span>
              </div>
              <div className="flex-1">
                <GlobalAssetHeatmap />
              </div>
            </section>

            <section className="col-span-12 md:col-span-6 xl:col-span-4 bg-background border-t border-l flex flex-col min-h-[450px]">
              <SentimentTransformer />
            </section>

            <section className="col-span-12 md:col-span-6 xl:col-span-3 bg-background border-t border-l flex flex-col min-h-[450px]">
              <MacroIntelligenceFeed />
            </section>
          </div>
        </main>

        <AuthDialog isOpen={isAuthOpen} onOpenChange={setIsAuthOpen} />
        <ProfileDialog isOpen={isProfileOpen} onOpenChange={setIsProfileOpen} />
      </div>
    </TooltipProvider>
  );
}
