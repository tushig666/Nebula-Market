"use client";

import React, { useState, useEffect } from 'react';
import { viewRealtimeMacroIntelligence, type ViewRealtimeMacroIntelligenceOutput } from '@/ai/flows/view-realtime-macro-intelligence';
import { Terminal, ShieldAlert, Cpu, Layers, AlertCircle, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { SyntheticAlphaEngine } from '@/app/lib/market-engine';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const engine = new SyntheticAlphaEngine();

export const MacroIntelligenceFeed = () => {
  const [data, setData] = useState<ViewRealtimeMacroIntelligenceOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchIntelligence = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await viewRealtimeMacroIntelligence({
        intelligenceStream: engine.getLatestIntelligence(),
        userQuery: "Current high impact events"
      });
      setData(result);
    } catch (e: any) {
      const isRateLimit = e.message?.includes('429') || e.message?.includes('QUOTA_EXHAUSTED') || e.message?.includes('RESOURCE_EXHAUSTED');
      const errorMessage = isRateLimit 
        ? "AI Rate Limit Reached. Retrying soon..." 
        : "Failed to connect to intelligence stream.";
      
      setError(errorMessage);
      
      if (isRateLimit) {
        toast({
          variant: "destructive",
          title: "Service Throttled",
          description: "NEBULA AI is currently processing high volume. Automated refresh paused.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntelligence();
    const interval = setInterval(fetchIntelligence, 120000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-card/20">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-accent" strokeWidth={1.25} />
          <h3 className="font-headline text-xs font-bold uppercase tracking-widest">MACRO_STREAM_v2.0</h3>
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="w-3 h-3 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-[10px] uppercase font-mono">Source: NEBULA Synthetic Intelligence</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="flex-1 overflow-y-auto terminal-scroll p-4 space-y-6">
        {loading && !data ? (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-60">
            <AlertCircle className="w-8 h-8 text-destructive" />
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase font-bold text-destructive">{error}</p>
              <p className="text-[10px] text-muted-foreground uppercase">LINK_INTERRUPTED: SYSTEM_COOLDOWN</p>
            </div>
            <button 
              onClick={fetchIntelligence}
              className="px-4 py-2 border border-white/10 rounded-md text-[10px] font-bold uppercase hover:bg-white/5 transition-colors"
            >
              Manual_Reconnect
            </button>
          </div>
        ) : data ? (
          <>
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                <ShieldAlert className="w-3 h-3 text-red-400" strokeWidth={1.25} />
                Critical Whale Alerts
              </div>
              {data.whaleAlertSummaries.map((alert, i) => (
                <div key={i} className="p-3 bg-red-500/5 border border-red-500/20 rounded-md text-sm leading-relaxed border-l-2 border-l-red-500">
                  {alert}
                </div>
              ))}
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                <Cpu className="w-3 h-3 text-accent" strokeWidth={1.25} />
                Semantic Extractions
              </div>
              <ul className="space-y-2">
                {data.semanticSnippets.map((snippet, i) => (
                  <li key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed border-b border-white/5 pb-2">
                    <span className="text-accent font-mono text-xs pt-1">0{i+1}</span>
                    {snippet}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                <Layers className="w-3 h-3 text-primary" strokeWidth={1.25} />
                Ranked Focus
              </div>
              <div className="flex flex-wrap gap-2">
                {data.rankedTopics.map((topic, i) => (
                  <Badge key={i} variant="secondary" className="bg-white/5 hover:bg-white/10 transition-colors cursor-default text-[10px] font-medium py-0 px-2 rounded-sm border-white/5">
                    {topic}
                  </Badge>
                ))}
              </div>
            </section>
          </>
        ) : null}
      </div>
      
      <div className="p-4 border-t bg-card/40 flex justify-between items-center">
         <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${loading ? 'animate-pulse bg-yellow-500' : (data && data.impactScore > 0 ? 'bg-green-500' : 'bg-red-500')}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-tight">
              {loading ? 'Decrypting...' : `MARKET IMPACT: ${data?.impactScore || 0}%`}
            </span>
         </div>
         <button 
           onClick={fetchIntelligence} 
           disabled={loading}
           className="text-[10px] font-bold uppercase tracking-widest hover:text-accent transition-colors disabled:opacity-30"
         >
           Refresh_Link
         </button>
      </div>
    </div>
  );
};
