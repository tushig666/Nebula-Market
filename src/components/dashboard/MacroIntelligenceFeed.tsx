"use client";

import React, { useState, useEffect } from 'react';
import { viewRealtimeMacroIntelligence, type ViewRealtimeMacroIntelligenceOutput } from '@/ai/flows/view-realtime-macro-intelligence';
import { Terminal, ShieldAlert, Cpu, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

const INITIAL_PROMPT = "Market opening updates for SP500 and Crypto. Focus on whale movements.";

export const MacroIntelligenceFeed = () => {
  const [data, setData] = useState<ViewRealtimeMacroIntelligenceOutput | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchIntelligence = async () => {
    setLoading(true);
    try {
      const result = await viewRealtimeMacroIntelligence({
        intelligenceStream: "BTC is testing 100k levels. Federal Reserve suggests cautious rate cuts. Institutional volume up 25%. Whale moved 4000 BTC to Coinbase.",
        userQuery: "Current high impact events"
      });
      setData(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntelligence();
    const interval = setInterval(fetchIntelligence, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-card/20">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-accent" strokeWidth={1.25} />
          <h3 className="font-headline text-xs font-bold uppercase tracking-widest">MACRO_STREAM_v2.0</h3>
        </div>
        {data && (
          <Badge variant="outline" className="text-[10px] h-5 border-accent/30 text-accent bg-accent/5">
            CONFIDENCE: {data.aiConfidenceScore}%
          </Badge>
        )}
      </div>

      <div className="flex-1 overflow-y-auto terminal-scroll p-4 space-y-6">
        {loading && !data ? (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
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
            <div className={`w-2 h-2 rounded-full animate-pulse ${data && data.impactScore > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-tight">
              MARKET IMPACT: {data?.impactScore || 0}%
            </span>
         </div>
         <button onClick={fetchIntelligence} className="text-[10px] font-bold uppercase tracking-widest hover:text-accent transition-colors">
           Refresh_Link
         </button>
      </div>
    </div>
  );
};