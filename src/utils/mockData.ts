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
  icon: string;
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
  content: string;
  source: string;
  date: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  author: string;
  readTime: number;
  tags: string[];
  marketImpact: {
    btc: number;
    eth: number;
    total: number;
  };
  relatedCoins: string[];
  analysis: {
    technical: string;
    fundamental: string;
    sentiment: string;
  };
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
    icon: '₿',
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
    icon: 'Ξ',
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
    icon: '🟡',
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
    icon: '₳',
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
    icon: '◎',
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
    icon: '●',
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
    icon: '✕',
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
    icon: 'Ð',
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
    icon: '❄',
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
    icon: '🔗',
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
    icon: '⬡',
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
    icon: '🦄',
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
    icon: 'Ł',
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
    icon: '★',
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
    icon: '⚛',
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
    icon: 'ɱ',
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
    icon: '⟠',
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
    icon: '📁',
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
    icon: '⚡',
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
    icon: '🌐',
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
      icon: '₿',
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
      icon: 'Ξ',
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
    title: 'Bitcoin Surges Past $50,000 as Institutional Adoption Grows',
    summary: 'Bitcoin has reached a new milestone, crossing the $50,000 mark for the first time since 2021. Major institutional investors are increasingly allocating funds to cryptocurrency, driving the price surge.',
    content: 'Bitcoin has achieved a significant milestone by crossing the $50,000 threshold for the first time since 2021. This surge is primarily driven by increased institutional adoption, with major financial institutions and corporations allocating substantial funds to cryptocurrency investments.\n\nThe price movement reflects growing confidence in Bitcoin as a store of value and hedge against inflation. Analysts attribute this rally to several factors including institutional buying pressure, regulatory clarity in certain jurisdictions, and the upcoming halving event.\n\nMarket experts suggest that this could be the beginning of a new bullish cycle, with potential targets reaching $60,000-$70,000 in the coming months. However, investors are advised to remain cautious as cryptocurrency markets are known for their volatility.',
    source: 'CryptoNews',
    date: '2024-01-15T10:30:00Z',
    sentiment: 'positive',
    author: 'Sarah Johnson',
    readTime: 5,
    tags: ['Bitcoin', 'Institutional', 'Adoption', 'Price Analysis'],
    marketImpact: {
      btc: 3.2,
      eth: 2.1,
      total: 2.8,
    },
    relatedCoins: ['BTC', 'ETH', 'SOL'],
    analysis: {
      technical: 'Bitcoin shows strong bullish momentum with RSI at 65 and MACD indicating continued upward movement. Key resistance at $52,000.',
      fundamental: 'Institutional adoption is driving demand while supply remains constrained. ETF inflows and corporate treasury allocations are major catalysts.',
      sentiment: 'Market sentiment is overwhelmingly positive with fear & greed index at 75. Social media mentions increased by 40%.',
    },
  },
  {
    id: '2',
    title: 'Ethereum Layer 2 Solutions Show Promising Growth',
    summary: 'Ethereum Layer 2 scaling solutions like Polygon and Arbitrum are experiencing unprecedented growth, with transaction volumes increasing by 300% in the last quarter.',
    content: 'Ethereum Layer 2 scaling solutions have demonstrated remarkable growth in the last quarter, with platforms like Polygon and Arbitrum seeing transaction volumes increase by 300%. This surge in activity highlights the growing demand for scalable blockchain solutions.\n\nThe Layer 2 ecosystem is becoming increasingly sophisticated, with new solutions emerging regularly. These platforms offer significantly lower transaction fees and faster processing times compared to the main Ethereum network.\n\nDevelopers and users are migrating to these solutions in droves, attracted by the improved user experience and cost-effectiveness. This trend is expected to continue as more applications are built on Layer 2 networks.',
    source: 'BlockchainDaily',
    date: '2024-01-14T15:45:00Z',
    sentiment: 'positive',
    author: 'Michael Chen',
    readTime: 4,
    tags: ['Ethereum', 'Layer 2', 'Scaling', 'DeFi'],
    marketImpact: {
      btc: 0.8,
      eth: 4.5,
      total: 1.2,
    },
    relatedCoins: ['ETH', 'MATIC', 'ARB'],
    analysis: {
      technical: 'ETH showing consolidation pattern with support at $2,600. Volume increasing on Layer 2 activity.',
      fundamental: 'Layer 2 adoption is driving ETH utility and reducing network congestion. TVL in L2s growing rapidly.',
      sentiment: 'Developer sentiment very positive. GitHub activity for L2 projects increased 200%.',
    },
  },
  {
    id: '3',
    title: 'DeFi Protocol Suffers $50M Exploit',
    summary: 'A major DeFi protocol has been exploited, resulting in the loss of approximately $50 million in user funds. Security experts are investigating the vulnerability.',
    content: 'A significant DeFi protocol has fallen victim to a sophisticated exploit, resulting in the loss of approximately $50 million in user funds. The attack exploited a vulnerability in the protocol\'s smart contract code.\n\nSecurity experts are currently investigating the incident to determine the exact nature of the vulnerability and prevent similar attacks in the future. The protocol team has temporarily paused operations while conducting a thorough security audit.\n\nThis incident serves as a reminder of the importance of thorough security audits and the risks associated with DeFi protocols. Users are advised to exercise caution and only invest funds they can afford to lose.',
    source: 'CryptoInsider',
    date: '2024-01-13T09:20:00Z',
    sentiment: 'negative',
    author: 'David Wilson',
    readTime: 3,
    tags: ['DeFi', 'Security', 'Exploit', 'Risk'],
    marketImpact: {
      btc: -1.2,
      eth: -2.8,
      total: -1.5,
    },
    relatedCoins: ['ETH', 'UNI', 'AAVE'],
    analysis: {
      technical: 'DeFi tokens showing bearish pressure. Support levels being tested across major protocols.',
      fundamental: 'Security concerns may temporarily reduce DeFi adoption. Insurance protocols gaining attention.',
      sentiment: 'Fear spreading in DeFi community. Social sentiment negative with increased security discussions.',
    },
  },
  {
    id: '4',
    title: 'Central Bank Digital Currency (CBDC) Trials Expand Globally',
    summary: 'More than 20 countries are now actively testing Central Bank Digital Currencies, with China leading the way in large-scale implementation.',
    content: 'The global landscape for Central Bank Digital Currencies (CBDCs) is rapidly evolving, with more than 20 countries now actively testing various implementations. China has emerged as a leader in this space, having already conducted large-scale trials of its digital yuan.\n\nOther major economies including the European Union, United States, and Japan are also exploring CBDC development. These digital currencies represent a significant evolution in monetary policy and financial infrastructure.\n\nThe implementation of CBDCs could have profound implications for the cryptocurrency market, potentially affecting everything from cross-border payments to monetary policy effectiveness.',
    source: 'FinanceTimes',
    date: '2024-01-12T14:15:00Z',
    sentiment: 'neutral',
    author: 'Emma Rodriguez',
    readTime: 6,
    tags: ['CBDC', 'Regulation', 'Central Banks', 'Digital Currency'],
    marketImpact: {
      btc: 0.3,
      eth: 0.1,
      total: 0.2,
    },
    relatedCoins: ['BTC', 'ETH', 'XRP'],
    analysis: {
      technical: 'Market showing minimal reaction to CBDC news. Volume remains stable with slight bullish bias.',
      fundamental: 'CBDCs may compete with cryptocurrencies but also legitimize digital currency concept.',
      sentiment: 'Mixed reactions from crypto community. Some see competition, others see validation.',
    },
  },
  {
    id: '5',
    title: 'NFT Market Shows Signs of Recovery',
    summary: 'The NFT market is showing signs of recovery with trading volumes increasing by 40% in the last month, driven by new gaming and metaverse projects.',
    content: 'The NFT market is experiencing a notable recovery, with trading volumes increasing by 40% in the last month. This resurgence is primarily driven by new gaming and metaverse projects that are attracting both new and returning investors.\n\nGaming NFTs, in particular, are seeing strong demand as major gaming companies integrate blockchain technology into their platforms. Metaverse projects are also contributing to the recovery, with virtual real estate and digital assets gaining popularity.\n\nAnalysts suggest that this recovery could signal a new phase of growth for the NFT market, with more sophisticated use cases emerging beyond simple digital art.',
    source: 'NFTNews',
    date: '2024-01-11T11:30:00Z',
    sentiment: 'positive',
    author: 'Alex Thompson',
    readTime: 4,
    tags: ['NFT', 'Gaming', 'Metaverse', 'Recovery'],
    marketImpact: {
      btc: 0.5,
      eth: 1.8,
      total: 0.7,
    },
    relatedCoins: ['ETH', 'MANA', 'SAND'],
    analysis: {
      technical: 'NFT-related tokens showing bullish momentum. Volume increasing across major NFT platforms.',
      fundamental: 'Gaming and metaverse adoption driving NFT utility beyond art. New use cases emerging.',
      sentiment: 'NFT community optimistic about recovery. Social media engagement increasing.',
    },
  },
  {
    id: '6',
    title: 'Crypto Mining Regulations Tighten in Europe',
    summary: 'European Union introduces stricter regulations on cryptocurrency mining, requiring environmental impact assessments for all mining operations.',
    content: 'The European Union has introduced stricter regulations on cryptocurrency mining operations, requiring comprehensive environmental impact assessments for all mining activities. These new regulations aim to address concerns about the environmental impact of cryptocurrency mining.\n\nThe regulations include requirements for energy efficiency standards, carbon footprint reporting, and the use of renewable energy sources where possible. Mining operations that fail to meet these standards may face penalties or restrictions.\n\nThis regulatory development reflects the growing focus on environmental sustainability in the cryptocurrency industry and may influence mining operations worldwide.',
    source: 'EuroCrypto',
    date: '2024-01-10T16:45:00Z',
    sentiment: 'negative',
    author: 'Lisa Wang',
    readTime: 5,
    tags: ['Mining', 'Regulation', 'Environment', 'EU'],
    marketImpact: {
      btc: -0.8,
      eth: -0.5,
      total: -0.6,
    },
    relatedCoins: ['BTC', 'ETH'],
    analysis: {
      technical: 'Mining stocks and related tokens showing bearish pressure. Hash rate may be affected.',
      fundamental: 'Regulatory uncertainty may impact mining profitability and network security.',
      sentiment: 'Mining community concerned about regulatory impact. Environmental discussions increasing.',
    },
  },
  {
    id: '7',
    title: 'Solana Network Achieves 100,000 TPS Milestone',
    summary: 'Solana blockchain has successfully processed 100,000 transactions per second in a recent stress test, demonstrating its scalability potential.',
    content: 'The Solana blockchain has achieved a significant milestone by successfully processing 100,000 transactions per second during a recent stress test. This achievement demonstrates the network\'s impressive scalability potential and positions it as a serious competitor to other high-performance blockchains.\n\nThe test was conducted under controlled conditions and included various types of transactions to simulate real-world usage. The results exceeded expectations and have generated significant interest from developers and investors alike.\n\nThis milestone could attract more developers and applications to the Solana ecosystem, potentially driving increased adoption and value for the SOL token.',
    source: 'TechCrypto',
    date: '2024-01-09T13:20:00Z',
    sentiment: 'positive',
    author: 'Robert Kim',
    readTime: 3,
    tags: ['Solana', 'Scalability', 'Performance', 'Technology'],
    marketImpact: {
      btc: 0.2,
      eth: 0.3,
      total: 0.2,
    },
    relatedCoins: ['SOL', 'ETH', 'ADA'],
    analysis: {
      technical: 'SOL showing strong momentum with increased volume. Key resistance at $100.',
      fundamental: 'Technical achievement validates Solana\'s scalability claims. Developer interest increasing.',
      sentiment: 'Solana community very bullish. Social sentiment extremely positive.',
    },
  },
  {
    id: '8',
    title: 'Major Bank Announces Crypto Custody Services',
    summary: 'A leading global bank has announced plans to offer cryptocurrency custody services to institutional clients, signaling mainstream adoption.',
    content: 'A major global bank has announced plans to offer cryptocurrency custody services to institutional clients, marking a significant step toward mainstream adoption of digital assets. This development represents a major milestone in the integration of traditional finance and cryptocurrency.\n\nThe bank\'s decision to enter the cryptocurrency custody space reflects growing institutional demand for secure digital asset storage solutions. This move could encourage other traditional financial institutions to follow suit.\n\nThe announcement has been met with positive reactions from the cryptocurrency community, as it signals increasing acceptance of digital assets by traditional financial institutions.',
    source: 'BankingNews',
    date: '2024-01-08T10:10:00Z',
    sentiment: 'positive',
    author: 'Jennifer Lee',
    readTime: 4,
    tags: ['Institutional', 'Custody', 'Adoption', 'Banking'],
    marketImpact: {
      btc: 2.1,
      eth: 1.5,
      total: 1.8,
    },
    relatedCoins: ['BTC', 'ETH', 'COIN'],
    analysis: {
      technical: 'Institutional adoption news driving bullish momentum. Volume increasing across major exchanges.',
      fundamental: 'Traditional finance integration accelerating. Custody services reduce institutional barriers.',
      sentiment: 'Institutional adoption news very positive. Mainstream media coverage increasing.',
    },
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