export interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  marketCap: number;
  volume24h: number;
  image: string;
  high24h: number;
  low24h: number;
  circulatingSupply: number;
  totalSupply: number;
  rank: number;
}

export interface PortfolioData {
  totalValue: number;
  totalChange: number;
  totalChangePercent: number;
  holdings: CryptoData[];
  totalProfit: number;
  totalProfitPercent: number;
  totalInvested: number;
}

export interface ChartData {
  timestamp: number;
  price: number;
  volume: number;
}

export interface TradeData {
  id: string;
  type: 'buy' | 'sell';
  crypto: string;
  amount: number;
  price: number;
  total: number;
  date: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface NewsData {
  id: string;
  title: string;
  summary: string;
  source: string;
  date: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export const mockCryptoData: CryptoData[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 43250.67,
    change24h: 1250.45,
    changePercent24h: 2.98,
    marketCap: 845000000000,
    volume24h: 28500000000,
    image: '🟡',
    high24h: 43500.00,
    low24h: 42000.00,
    circulatingSupply: 19500000,
    totalSupply: 21000000,
    rank: 1,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 2650.34,
    change24h: -45.67,
    changePercent24h: -1.69,
    marketCap: 318000000000,
    volume24h: 15200000000,
    image: '🔷',
    high24h: 2700.00,
    low24h: 2600.00,
    circulatingSupply: 120000000,
    totalSupply: 120000000,
    rank: 2,
  },
  {
    id: 'binance-coin',
    name: 'BNB',
    symbol: 'BNB',
    price: 312.45,
    change24h: 8.23,
    changePercent24h: 2.71,
    marketCap: 48000000000,
    volume24h: 890000000,
    image: '🟡',
    high24h: 315.00,
    low24h: 305.00,
    circulatingSupply: 155000000,
    totalSupply: 200000000,
    rank: 3,
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.485,
    change24h: 0.025,
    changePercent24h: 5.42,
    marketCap: 17000000000,
    volume24h: 450000000,
    image: '🔵',
    high24h: 0.490,
    low24h: 0.460,
    circulatingSupply: 35000000000,
    totalSupply: 45000000000,
    rank: 4,
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 98.76,
    change24h: -2.34,
    changePercent24h: -2.31,
    marketCap: 42000000000,
    volume24h: 1200000000,
    image: '🟣',
    high24h: 102.00,
    low24h: 97.00,
    circulatingSupply: 425000000,
    totalSupply: 533000000,
    rank: 5,
  },
  {
    id: 'polkadot',
    name: 'Polkadot',
    symbol: 'DOT',
    price: 6.78,
    change24h: 0.23,
    changePercent24h: 3.51,
    marketCap: 8500000000,
    volume24h: 320000000,
    image: '🟣',
    high24h: 6.85,
    low24h: 6.60,
    circulatingSupply: 1250000000,
    totalSupply: 1250000000,
    rank: 6,
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    price: 0.52,
    change24h: 0.03,
    changePercent24h: 6.12,
    marketCap: 28000000000,
    volume24h: 1800000000,
    image: '🔵',
    high24h: 0.53,
    low24h: 0.49,
    circulatingSupply: 54000000000,
    totalSupply: 100000000000,
    rank: 7,
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.078,
    change24h: -0.002,
    changePercent24h: -2.50,
    marketCap: 11000000000,
    volume24h: 450000000,
    image: '🟡',
    high24h: 0.080,
    low24h: 0.077,
    circulatingSupply: 140000000000,
    totalSupply: 140000000000,
    rank: 8,
  },
  {
    id: 'avalanche',
    name: 'Avalanche',
    symbol: 'AVAX',
    price: 23.45,
    change24h: 1.23,
    changePercent24h: 5.52,
    marketCap: 8500000000,
    volume24h: 320000000,
    image: '🔴',
    high24h: 24.00,
    low24h: 22.50,
    circulatingSupply: 362000000,
    totalSupply: 720000000,
    rank: 9,
  },
  {
    id: 'chainlink',
    name: 'Chainlink',
    symbol: 'LINK',
    price: 15.67,
    change24h: -0.45,
    changePercent24h: -2.79,
    marketCap: 9200000000,
    volume24h: 280000000,
    image: '🔵',
    high24h: 16.20,
    low24h: 15.40,
    circulatingSupply: 587000000,
    totalSupply: 1000000000,
    rank: 10,
  },
  {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'MATIC',
    price: 0.89,
    change24h: 0.05,
    changePercent24h: 5.95,
    marketCap: 8200000000,
    volume24h: 180000000,
    image: '🟣',
    high24h: 0.92,
    low24h: 0.85,
    circulatingSupply: 9200000000,
    totalSupply: 10000000000,
    rank: 11,
  },
  {
    id: 'uniswap',
    name: 'Uniswap',
    symbol: 'UNI',
    price: 7.23,
    change24h: 0.12,
    changePercent24h: 1.69,
    marketCap: 4300000000,
    volume24h: 95000000,
    image: '🟡',
    high24h: 7.35,
    low24h: 7.10,
    circulatingSupply: 600000000,
    totalSupply: 1000000000,
    rank: 12,
  },
  {
    id: 'litecoin',
    name: 'Litecoin',
    symbol: 'LTC',
    price: 68.45,
    change24h: 2.34,
    changePercent24h: 3.54,
    marketCap: 4800000000,
    volume24h: 280000000,
    image: '🔵',
    high24h: 69.20,
    low24h: 66.80,
    circulatingSupply: 70000000,
    totalSupply: 84000000,
    rank: 13,
  },
  {
    id: 'stellar',
    name: 'Stellar',
    symbol: 'XLM',
    price: 0.123,
    change24h: 0.008,
    changePercent24h: 6.96,
    marketCap: 3200000000,
    volume24h: 85000000,
    image: '🟣',
    high24h: 0.125,
    low24h: 0.115,
    circulatingSupply: 26000000000,
    totalSupply: 50000000000,
    rank: 14,
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    symbol: 'ATOM',
    price: 8.76,
    change24h: -0.23,
    changePercent24h: -2.56,
    marketCap: 3400000000,
    volume24h: 120000000,
    image: '🔵',
    high24h: 9.00,
    low24h: 8.60,
    circulatingSupply: 390000000,
    totalSupply: 390000000,
    rank: 15,
  },
  {
    id: 'monero',
    name: 'Monero',
    symbol: 'XMR',
    price: 165.34,
    change24h: 4.56,
    changePercent24h: 2.84,
    marketCap: 3000000000,
    volume24h: 65000000,
    image: '🟠',
    high24h: 167.00,
    low24h: 161.20,
    circulatingSupply: 18000000,
    totalSupply: 18000000,
    rank: 16,
  },
  {
    id: 'ethereum-classic',
    name: 'Ethereum Classic',
    symbol: 'ETC',
    price: 23.45,
    change24h: -0.67,
    changePercent24h: -2.78,
    marketCap: 3400000000,
    volume24h: 75000000,
    image: '🟢',
    high24h: 24.20,
    low24h: 23.10,
    circulatingSupply: 145000000,
    totalSupply: 145000000,
    rank: 17,
  },
  {
    id: 'filecoin',
    name: 'Filecoin',
    symbol: 'FIL',
    price: 5.67,
    change24h: 0.23,
    changePercent24h: 4.23,
    marketCap: 2800000000,
    volume24h: 45000000,
    image: '🔵',
    high24h: 5.80,
    low24h: 5.45,
    circulatingSupply: 490000000,
    totalSupply: 2000000000,
    rank: 18,
  },
  {
    id: 'vechain',
    name: 'VeChain',
    symbol: 'VET',
    price: 0.023,
    change24h: 0.001,
    changePercent24h: 4.55,
    marketCap: 1700000000,
    volume24h: 35000000,
    image: '🟢',
    high24h: 0.024,
    low24h: 0.022,
    circulatingSupply: 72500000000,
    totalSupply: 86700000000,
    rank: 19,
  },
  {
    id: 'internet-computer',
    name: 'Internet Computer',
    symbol: 'ICP',
    price: 12.34,
    change24h: -0.45,
    changePercent24h: -3.52,
    marketCap: 5600000000,
    volume24h: 120000000,
    image: '🟣',
    high24h: 12.80,
    low24h: 12.20,
    circulatingSupply: 450000000,
    totalSupply: 450000000,
    rank: 20,
  },
];

export const mockPortfolioData: PortfolioData = {
  totalValue: 12500.67,
  totalChange: 450.23,
  totalChangePercent: 3.73,
  totalProfit: 1250.45,
  totalProfitPercent: 11.11,
  totalInvested: 11250.22,
  holdings: [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 43250.67,
      change24h: 1250.45,
      changePercent24h: 2.98,
      marketCap: 845000000000,
      volume24h: 28500000000,
      image: '🟡',
      high24h: 43500.00,
      low24h: 42000.00,
      circulatingSupply: 19500000,
      totalSupply: 21000000,
      rank: 1,
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      price: 2650.34,
      change24h: -45.67,
      changePercent24h: -1.69,
      marketCap: 318000000000,
      volume24h: 15200000000,
      image: '🔷',
      high24h: 2700.00,
      low24h: 2600.00,
      circulatingSupply: 120000000,
      totalSupply: 120000000,
      rank: 2,
    },
  ],
};

export const mockChartData: ChartData[] = [
  { timestamp: 1640995200000, price: 42000, volume: 25000000000 },
  { timestamp: 1641081600000, price: 42500, volume: 28000000000 },
  { timestamp: 1641168000000, price: 41800, volume: 26000000000 },
  { timestamp: 1641254400000, price: 43200, volume: 29000000000 },
  { timestamp: 1641340800000, price: 42800, volume: 27000000000 },
  { timestamp: 1641427200000, price: 43500, volume: 30000000000 },
  { timestamp: 1641513600000, price: 43250, volume: 28500000000 },
];

export const mockTradeHistory: TradeData[] = [
  {
    id: '1',
    type: 'buy',
    crypto: 'BTC',
    amount: 0.5,
    price: 42000,
    total: 21000,
    date: '2024-01-15',
    status: 'completed',
  },
  {
    id: '2',
    type: 'sell',
    crypto: 'ETH',
    amount: 2.5,
    price: 2600,
    total: 6500,
    date: '2024-01-14',
    status: 'completed',
  },
  {
    id: '3',
    type: 'buy',
    crypto: 'BNB',
    amount: 10,
    price: 310,
    total: 3100,
    date: '2024-01-13',
    status: 'completed',
  },
];

export const mockNewsData: NewsData[] = [
  {
    id: '1',
    title: 'Bitcoin Surges Past $43,000 as Institutional Adoption Grows',
    summary: 'Bitcoin has reached new heights as major institutions continue to show interest in cryptocurrency investments.',
    source: 'CryptoNews',
    date: '2024-01-15',
    sentiment: 'positive',
  },
  {
    id: '2',
    title: 'Ethereum 2.0 Update Shows Promising Results',
    summary: 'The latest Ethereum network upgrade demonstrates improved scalability and reduced energy consumption.',
    source: 'BlockchainDaily',
    date: '2024-01-14',
    sentiment: 'positive',
  },
  {
    id: '3',
    title: 'Regulatory Concerns Impact Crypto Market',
    summary: 'New regulations in major markets are causing uncertainty among crypto investors.',
    source: 'FinanceTimes',
    date: '2024-01-13',
    sentiment: 'negative',
  },
];

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  if (value >= 1e9) {
    return (value / 1e9).toFixed(2) + 'B';
  } else if (value >= 1e6) {
    return (value / 1e6).toFixed(2) + 'M';
  } else if (value >= 1e3) {
    return (value / 1e3).toFixed(2) + 'K';
  }
  return value.toFixed(2);
};

export const formatPercentage = (value: number): string => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}; 