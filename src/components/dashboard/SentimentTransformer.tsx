"use client";

import React, { useState } from 'react';
import { analyzeMarketIntelligence, type AnalyzeMarketIntelligenceOutput } from '@/ai/flows/analyze-market-intelligence';
import { Search, Sparkles, Binary, Activity, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export const SentimentTransformer = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<AnalyzeMarketIntelligenceOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const output = await analyzeMarketIntelligence({ intelligenceText: query });
      setResult(output);
    } catch (e: any) {
      const isRateLimit = e.message?.includes('429') || e.message?.includes('QUOTA_EXHAUSTED') || e.message?.includes('RESOURCE_EXHAUSTED');
      const errorMessage = isRateLimit 
        ? "AI service is cooling down. Please wait a moment." 
        : "Neural analysis failed. Verify intelligence vector.";
      
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: isRateLimit ? "Quota Limit" : "Analysis Error",
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex flex-col h-full space-y-6">
      <div className="flex flex-col space-y-1">
        <h2 className="font-headline text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" strokeWidth={1.5} />
          SENTIMENT_TRANSFORMER_BETA
        </h2>
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Extracting predictive alpha from raw intelligence</p>
      </div>

      <form onSubmit={handleAnalyze} className="relative">
        <Input 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="PASTE INTELLIGENCE STREAM HERE..."
          className="bg-secondary/50 border-white/5 h-12 pr-12 font-mono text-xs placeholder:text-muted-foreground/30 focus:ring-accent/50"
        />
        <Button 
          type="submit" 
          disabled={loading}
          variant="ghost" 
          size="icon" 
          className="absolute right-1 top-1 text-accent hover:bg-accent/10"
        >
          <Search className="w-4 h-4" />
        </Button>
      </form>

      <div className="flex-1 overflow-y-auto terminal-scroll">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex flex-col items-center gap-4">
              <Binary className="w-8 h-8 text-accent animate-pulse" />
              <span className="text-[10px] font-mono animate-pulse uppercase tracking-[0.2em]">Processing_Neurons...</span>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-full flex-col gap-4 text-center px-12 opacity-60">
            <AlertTriangle className="w-12 h-12 text-destructive" strokeWidth={1} />
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-widest font-bold text-destructive">{error}</p>
              <p className="text-[8px] font-mono text-muted-foreground">ERROR_CODE: SYNAPTIC_OVERLOAD</p>
            </div>
          </div>
        ) : result ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="space-y-4">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-2">
                  <Activity className="w-3 h-3 text-accent" /> Sentiment Prediction
                </span>
                <div className="p-4 glass-panel rounded-lg flex items-center justify-between border-accent/20">
                  <div className="flex flex-col">
                    <span className={`text-2xl font-bold uppercase ${result.sentimentImpact.label === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
                      {result.sentimentImpact.label}
                    </span>
                    <span className="text-[10px] font-mono opacity-50">SCORE: {result.sentimentImpact.score.toFixed(2)}</span>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-accent/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">{(result.sentimentImpact.score * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase">Extracted Entities</span>
                 <div className="flex flex-wrap gap-2">
                    {result.extractedEntities.map((entity, i) => (
                      <span key={i} className="px-2 py-1 bg-primary/10 border border-primary/20 text-primary rounded text-[10px] font-bold">
                        {entity}
                      </span>
                    ))}
                 </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Clustered Topics</span>
              <div className="flex flex-col gap-2">
                {result.clusteredTopics.map((topic, i) => (
                  <div key={i} className="p-3 bg-white/5 border border-white/5 rounded text-xs flex justify-between group">
                    <span className="font-medium group-hover:text-accent transition-colors">{topic}</span>
                    <span className="text-[10px] opacity-40 font-mono">0{i+1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full opacity-20 flex-col gap-4 text-center px-12">
             <Binary className="w-12 h-12" strokeWidth={1} />
             <p className="text-[10px] uppercase tracking-widest font-bold">Input intelligence vector to begin predictive analysis</p>
          </div>
        )}
      </div>
    </div>
  );
};