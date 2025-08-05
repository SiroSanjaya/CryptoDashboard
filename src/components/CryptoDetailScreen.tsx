import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface CryptoDetailProps {
  visible: boolean;
  crypto: {
    id: string;
    name: string;
    symbol: string;
    price: number;
    change24h: number;
    changePercent24h: number;
    marketCap: number;
    volume24h: number;
    icon: string;
    high24h: number;
    low24h: number;
    circulatingSupply: number;
    totalSupply: number;
    rank: number;
  };
  onClose: () => void;
}

const CryptoDetailScreen: React.FC<CryptoDetailProps> = ({ visible, crypto, onClose }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1H' | '24H' | '7D' | '1M' | '1Y'>('24H');
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(crypto.price);
  const [priceHistory, setPriceHistory] = useState<number[]>([]);

  // Generate mock price history
  useEffect(() => {
    if (visible) {
      const basePrice = crypto.price;
      const history = [];
      const points = 50;
      
      for (let i = 0; i < points; i++) {
        const change = (Math.random() - 0.5) * 0.02; // ±1% change
        const price = basePrice * (1 + change);
        history.push(price);
      }
      
      setPriceHistory(history);
      setCurrentPrice(basePrice);
    }
  }, [visible, crypto.price]);

  // Simulate real-time price updates
  useEffect(() => {
    if (visible) {
      const interval = setInterval(() => {
        const change = (Math.random() - 0.5) * 0.001; // ±0.05% change
        setCurrentPrice(prev => prev * (1 + change));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [visible]);

  const getPriceChangeColor = (change: number) => {
    return change >= 0 ? '#00d4aa' : '#ff6b6b';
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    if (value >= 1e9) {
      return (value / 1e9).toFixed(2) + 'B';
    } else if (value >= 1e6) {
      return (value / 1e6).toFixed(2) + 'M';
    } else if (value >= 1e3) {
      return (value / 1e3).toFixed(2) + 'K';
    }
    return value.toFixed(2);
  };

  const renderPriceChart = () => {
    const maxPrice = Math.max(...priceHistory);
    const minPrice = Math.min(...priceHistory);
    const range = maxPrice - minPrice;
    
    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Price Chart</Text>
          <View style={styles.timeframeContainer}>
            {(['1H', '24H', '7D', '1M', '1Y'] as const).map((timeframe) => (
              <TouchableOpacity
                key={timeframe}
                style={[
                  styles.timeframeButton,
                  selectedTimeframe === timeframe && styles.activeTimeframe
                ]}
                onPress={() => setSelectedTimeframe(timeframe)}
              >
                <Text style={[
                  styles.timeframeText,
                  selectedTimeframe === timeframe && styles.activeTimeframeText
                ]}>
                  {timeframe}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.chartArea}>
          {priceHistory.map((price, index) => {
            const height = range > 0 ? ((price - minPrice) / range) * 100 : 50;
            const isPositive = index > 0 ? price >= priceHistory[index - 1] : true;
            
            return (
              <View
                key={index}
                style={[
                  styles.chartBar,
                  {
                    height: `${height}%`,
                    backgroundColor: isPositive ? '#00d4aa' : '#ff6b6b',
                  }
                ]}
              />
            );
          })}
        </View>
        
        <View style={styles.chartStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>24h High</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.high24h)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>24h Low</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.low24h)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Volume</Text>
            <Text style={styles.statValue}>${formatNumber(crypto.volume24h)}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderMarketData = () => (
    <View style={styles.marketDataContainer}>
      <Text style={styles.sectionTitle}>Market Data</Text>
      
      <View style={styles.dataGrid}>
        <View style={styles.dataItem}>
          <Text style={styles.dataLabel}>Market Cap</Text>
          <Text style={styles.dataValue}>${formatNumber(crypto.marketCap)}</Text>
        </View>
        
        <View style={styles.dataItem}>
          <Text style={styles.dataLabel}>Circulating Supply</Text>
          <Text style={styles.dataValue}>{formatNumber(crypto.circulatingSupply)} {crypto.symbol}</Text>
        </View>
        
        <View style={styles.dataItem}>
          <Text style={styles.dataLabel}>Total Supply</Text>
          <Text style={styles.dataValue}>{formatNumber(crypto.totalSupply)} {crypto.symbol}</Text>
        </View>
        
        <View style={styles.dataItem}>
          <Text style={styles.dataLabel}>Rank</Text>
          <Text style={styles.dataValue}>#{crypto.rank}</Text>
        </View>
      </View>
    </View>
  );

  const renderTradingFeatures = () => (
    <View style={styles.tradingContainer}>
      <Text style={styles.sectionTitle}>Quick Trade</Text>
      
      <View style={styles.tradeButtons}>
        <TouchableOpacity
          style={[styles.tradeButton, styles.buyButton]}
          onPress={() => setShowTradeModal(true)}
        >
          <Text style={styles.tradeButtonText}>Buy {crypto.symbol}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tradeButton, styles.sellButton]}
          onPress={() => setShowTradeModal(true)}
        >
          <Text style={styles.tradeButtonText}>Sell {crypto.symbol}</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.priceAlertContainer}>
        <TouchableOpacity
          style={styles.alertButton}
          onPress={() => Alert.alert('Price Alert', 'Set price alert feature coming soon!')}
        >
          <Text style={styles.alertButtonText}>Set Price Alert</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <LinearGradient
          colors={['#0a0a0a', '#1a1a2e', '#16213e']}
          style={styles.gradient}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={onClose}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            
            <View style={styles.cryptoInfo}>
              <View style={styles.cryptoHeader}>
                <Text style={styles.cryptoIcon}>{crypto.icon}</Text>
                <View style={styles.cryptoDetails}>
                  <Text style={styles.cryptoName}>{crypto.name}</Text>
                  <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
                </View>
              </View>
            </View>
            
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() => Alert.alert('Favorite', 'Added to favorites!')}
            >
              <Text style={styles.favoriteIcon}>★</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Current Price */}
            <View style={styles.priceContainer}>
              <Text style={styles.currentPrice}>{formatCurrency(currentPrice)}</Text>
              <Text style={[
                styles.priceChange,
                { color: getPriceChangeColor(crypto.changePercent24h) }
              ]}>
                {crypto.changePercent24h >= 0 ? '+' : ''}{crypto.changePercent24h.toFixed(2)}%
              </Text>
            </View>

            {/* Price Chart */}
            {renderPriceChart()}

            {/* Market Data */}
            {renderMarketData()}

            {/* Trading Features */}
            {renderTradingFeatures()}

            {/* Additional Info */}
            <View style={styles.additionalInfo}>
              <Text style={styles.sectionTitle}>About {crypto.name}</Text>
              <Text style={styles.description}>
                {crypto.name} is a decentralized cryptocurrency that enables peer-to-peer transactions 
                without the need for intermediaries. It operates on blockchain technology and serves as 
                both a digital currency and a platform for various applications.
              </Text>
            </View>
          </ScrollView>
        </LinearGradient>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: '600',
  },
  cryptoInfo: {
    flex: 1,
    marginHorizontal: 16,
  },
  cryptoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cryptoIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  cryptoDetails: {
    flex: 1,
  },
  cryptoName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  cryptoSymbol: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 18,
    color: '#f7931a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  priceContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  currentPrice: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },
  priceChange: {
    fontSize: 16,
    fontWeight: '600',
  },
  chartContainer: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  timeframeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  timeframeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeTimeframe: {
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  timeframeText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activeTimeframeText: {
    color: '#f7931a',
  },
  chartArea: {
    height: 120,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  chartBar: {
    flex: 1,
    marginHorizontal: 1,
    borderRadius: 2,
  },
  chartStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  marketDataContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  dataGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  dataItem: {
    width: '48%',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  dataLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  tradingContainer: {
    marginBottom: 24,
  },
  tradeButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  tradeButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buyButton: {
    backgroundColor: '#00d4aa',
  },
  sellButton: {
    backgroundColor: '#ff6b6b',
  },
  tradeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  priceAlertContainer: {
    alignItems: 'center',
  },
  alertButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  alertButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f7931a',
  },
  additionalInfo: {
    marginBottom: 24,
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
});

export default CryptoDetailScreen; 