"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

type InstitutionalChartProps = {
  data: any[];
};

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--primary))",
  },
  confidence: {
    label: "Confidence",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export const InstitutionalChart = ({ data }: InstitutionalChartProps) => {
  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <AreaChart 
        data={data}
        margin={{
          left: 12,
          right: 12,
          top: 12,
          bottom: 12,
        }}
      >
        <defs>
          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-price)" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="var(--color-price)" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorConf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-confidence)" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="var(--color-confidence)" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
        <XAxis 
          dataKey="time" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
          minTickGap={30}
        />
        <YAxis 
          yAxisId="left"
          orientation="left"
          domain={['auto', 'auto']}
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
        />
        <YAxis 
          yAxisId="right"
          orientation="right"
          domain={[0, 100]}
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
        />
        <ChartTooltip 
          content={<ChartTooltipContent indicator="line" />}
        />
        <Area 
          yAxisId="left"
          type="monotone" 
          dataKey="price" 
          stroke="var(--color-price)" 
          strokeWidth={2}
          fillOpacity={1} 
          fill="url(#colorPrice)" 
          animationDuration={1500}
        />
        <Area 
          yAxisId="right"
          type="monotone" 
          dataKey="confidence" 
          stroke="var(--color-confidence)" 
          strokeWidth={1}
          strokeDasharray="5 5"
          fillOpacity={1} 
          fill="url(#colorConf)" 
          animationDuration={2000}
        />
      </AreaChart>
    </ChartContainer>
  );
};
