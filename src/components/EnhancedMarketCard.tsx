import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

interface MarketCardProps {
  crypto: {
    symbol: string;
    name: string;
    price: number;
    change24h: number;
    marketCap: number;
    volume24h: number;
    rank: number;
    icon: string;
  };
  onPress?: () => void;
}

const EnhancedMarketCard: React.FC<MarketCardProps> = ({ crypto, onPress }) => {
  const isPositive = crypto.change24h >= 0;
  const marketCapFormatted = crypto.marketCap >= 1e9 
    ? `$${(crypto.marketCap / 1e9).toFixed(2)}B`
    : `$${(crypto.marketCap / 1e6).toFixed(2)}M`;
  
  const volumeFormatted = crypto.volume24h >= 1e9
    ? `$${(crypto.volume24h / 1e9).toFixed(2)}B`
    : `$${(crypto.volume24h / 1e6).toFixed(2)}M`;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.rankContainer}>
            <Text style={styles.rankText}>#{crypto.rank}</Text>
          </View>
          <View style={styles.symbolContainer}>
            <View style={styles.symbolRow}>
              <Text style={styles.cryptoIcon}>{crypto.icon}</Text>
              <Text style={styles.symbolText}>{crypto.symbol}</Text>
            </View>
            <Text style={styles.nameText}>{crypto.name}</Text>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>${crypto.price.toLocaleString()}</Text>
            <Text style={[
              styles.changeText,
              { color: isPositive ? '#00d4aa' : '#ff6b6b' }
            ]}>
              {isPositive ? '+' : ''}{crypto.change24h.toFixed(2)}%
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Market Cap</Text>
            <Text style={styles.statValue}>{marketCapFormatted}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Volume (24h)</Text>
            <Text style={styles.statValue}>{volumeFormatted}</Text>
          </View>
        </View>

        {/* Trend Indicator */}
        <View style={styles.trendContainer}>
          <View style={[
            styles.trendBar,
            { backgroundColor: isPositive ? 'rgba(0, 212, 170, 0.3)' : 'rgba(255, 107, 107, 0.3)' }
          ]}>
            <View style={[
              styles.trendFill,
              { 
                backgroundColor: isPositive ? '#00d4aa' : '#ff6b6b',
                width: `${Math.min(Math.abs(crypto.change24h) * 2, 100)}%`
              }
            ]} />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradient: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rankContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#f7931a',
  },
  symbolContainer: {
    flex: 1,
    marginLeft: 12,
  },
  symbolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  cryptoIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  symbolText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  nameText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 4,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  trendContainer: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  trendBar: {
    flex: 1,
    borderRadius: 2,
  },
  trendFill: {
    height: '100%',
    borderRadius: 2,
  },
});

export default EnhancedMarketCard; 