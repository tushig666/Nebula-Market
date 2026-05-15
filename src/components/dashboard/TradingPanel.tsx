"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';
import { ArrowUpRight, ArrowDownRight, Wallet, BadgeDollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TradingPanelProps {
  currentPrice: number | undefined;
}

export function TradingPanel({ currentPrice }: TradingPanelProps) {
  const user = useUser();
  const { toast } = useToast();
  const [amount, setAmount] = useState<string>("100");
  const [loading, setLoading] = useState(false);

  const handleTrade = (type: 'BUY' | 'SELL') => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Please sign in to execute trades on the NEBULA network.",
      });
      return;
    }

    setLoading(true);
    // Simulate a brief delay for "execution"
    setTimeout(() => {
      toast({
        title: `${type} Order Executed`,
        description: `Successfully ${type === 'BUY' ? 'purchased' : 'sold'} $${amount} worth of assets at $${currentPrice?.toLocaleString()}.`,
        className: type === 'BUY' ? 'border-green-500/50' : 'border-red-500/50',
      });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="flex flex-col space-y-4 p-4 glass-panel rounded-lg border-white/5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-headline text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
          <BadgeDollarSign className="w-3 h-3 text-accent" />
          Quick Trade
        </h3>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
          <Wallet className="w-3 h-3" />
          $50,000.00
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[9px] uppercase font-bold text-muted-foreground tracking-tighter">Amount (USD)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">$</span>
          <Input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-background/50 border-white/10 pl-7 font-mono text-xs h-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button 
          onClick={() => handleTrade('BUY')}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white font-headline uppercase text-[10px] h-10 gap-2"
        >
          <ArrowUpRight className="w-3 h-3" />
          Buy
        </Button>
        <Button 
          onClick={() => handleTrade('SELL')}
          disabled={loading}
          variant="outline"
          className="border-red-500/50 text-red-500 hover:bg-red-500/10 font-headline uppercase text-[10px] h-10 gap-2"
        >
          <ArrowDownRight className="w-3 h-3" />
          Sell
        </Button>
      </div>

      <p className="text-[8px] text-center text-muted-foreground uppercase tracking-widest pt-2 border-t border-white/5">
        Execution via Nebula Synthetic liquidity
      </p>
    </div>
  );
}
