export type MarketDataPoint = {
  time: string;
  price: number;
  confidence: number;
  volatility: number;
};

export class SyntheticAlphaEngine {
  private basePrice: number;
  private drift: number;
  private volatility: number;
  private history: MarketDataPoint[] = [];

  constructor(basePrice = 50000, drift = 0.0001, volatility = 0.02) {
    this.basePrice = basePrice;
    this.drift = drift;
    this.volatility = volatility;
    this.initializeHistory();
  }

  private initializeHistory() {
    let currentPrice = this.basePrice;
    const now = new Date();
    for (let i = 50; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 5000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const change = currentPrice * (this.drift + (Math.random() - 0.5) * this.volatility);
      currentPrice += change;
      this.history.push({
        time,
        price: currentPrice,
        confidence: 60 + Math.random() * 30,
        volatility: 0.1 + Math.random() * 0.4
      });
    }
  }

  public next(): MarketDataPoint {
    const lastPoint = this.history[this.history.length - 1];
    const change = lastPoint.price * (this.drift + (Math.random() - 0.5) * this.volatility);
    const newPrice = lastPoint.price + change;
    const newPoint = {
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      price: newPrice,
      confidence: Math.max(0, Math.min(100, lastPoint.confidence + (Math.random() - 0.5) * 5)),
      volatility: Math.max(0.05, Math.min(1, lastPoint.volatility + (Math.random() - 0.5) * 0.1))
    };
    this.history.shift();
    this.history.push(newPoint);
    return newPoint;
  }

  public getHistory() {
    return this.history;
  }

  public getLatestIntelligence(): string {
    const newsPool = [
      "Institutional whale moved 5000 BTC to cold storage.",
      "Federal Reserve Chair indicates potential for Q3 pivot.",
      "Major exchange liquidity depth improves by 12% across majors.",
      "Sentiment Shift: Retail accumulation hitting yearly highs.",
      "Synthetic Alpha detected in high-frequency cross-chain pairs.",
      "Volatility index expanding as quarterly options expiry nears.",
      "ETF inflow volumes reaching record levels for consecutive sessions.",
      "New regulatory framework proposed for decentralized compute markets.",
      "Global macro uncertainty driving flight to synthetic safe havens.",
      "Network hash rate achieves new all-time high amid efficiency gains."
    ];
    return newsPool.sort(() => 0.5 - Math.random()).slice(0, 4).join(" ");
  }
}

export const SECTOR_PERFORMANCE = [
  { name: "Techno", value: 2.4, sentiment: 82 },
  { name: "Financ", value: -1.2, sentiment: 45 },
  { name: "Energ", value: 0.8, sentiment: 61 },
  { name: "Health", value: 1.5, sentiment: 74 },
  { name: "Consum", value: -0.5, sentiment: 52 },
  { name: "Indust", value: 0.2, sentiment: 58 },
  { name: "Basic", value: -2.1, sentiment: 31 },
  { name: "Utility", value: 0.5, sentiment: 65 },
  { name: "Estate", value: -0.8, sentiment: 48 },
  { name: "Comm", value: 3.1, sentiment: 89 },
];
