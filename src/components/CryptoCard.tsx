import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CryptoLogo from './CryptoLogo';
import { CryptoData, formatCurrency, formatNumber, formatPercentage } from '../utils/mockData';

interface CryptoCardProps {
  crypto: CryptoData;
  onPress?: () => void;
  onLongPress?: () => void;
}

const { width } = Dimensions.get('window');

const CryptoCard: React.FC<CryptoCardProps> = ({ crypto, onPress, onLongPress }) => {
  const isPositive = crypto.changePercent24h >= 0;

  const getGradientColors = () => {
    if (isPositive) {
      return ['#1a1a2e', '#16213e', '#0f3460'];
    } else {
      return ['#2d1b3d', '#1a1a2e', '#16213e'];
    }
  };

  return (
    <TouchableOpacity 
      onPress={onPress} 
      onLongPress={onLongPress}
      style={styles.container}
    >
      <LinearGradient
        colors={getGradientColors()}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <View style={styles.cryptoInfo}>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>#{crypto.rank}</Text>
            </View>
            <CryptoLogo symbol={crypto.symbol} name={crypto.name} size={32} />
            <View style={styles.nameContainer}>
              <Text style={styles.cryptoName}>{crypto.name}</Text>
              <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
            </View>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{formatCurrency(crypto.price)}</Text>
            <View style={[styles.changeContainer, isPositive ? styles.positive : styles.negative]}>
              <Text style={[styles.changeText, isPositive ? styles.positiveText : styles.negativeText]}>
                {formatPercentage(crypto.changePercent24h)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Market Cap</Text>
              <Text style={styles.statValue}>${formatNumber(crypto.marketCap)}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Volume 24h</Text>
              <Text style={styles.statValue}>${formatNumber(crypto.volume24h)}</Text>
            </View>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>24h High</Text>
              <Text style={styles.statValue}>{formatCurrency(crypto.high24h)}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>24h Low</Text>
              <Text style={styles.statValue}>{formatCurrency(crypto.low24h)}</Text>
            </View>
          </View>

          <View style={styles.supplyContainer}>
            <View style={styles.supplyItem}>
              <Text style={styles.supplyLabel}>Circulating</Text>
              <Text style={styles.supplyValue}>{formatNumber(crypto.circulatingSupply)}</Text>
            </View>
            <View style={styles.supplyItem}>
              <Text style={styles.supplyLabel}>Total Supply</Text>
              <Text style={styles.supplyValue}>{formatNumber(crypto.totalSupply)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.changeBar}>
          <View style={[styles.changeBarFill, { width: `${Math.min(Math.abs(crypto.changePercent24h) * 10, 100)}%` }]} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  gradient: {
    padding: 20,
    borderRadius: 16,
    minHeight: 180,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  rankText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cryptoIcon: {
    marginRight: 12,
  },
  nameContainer: {
    flex: 1,
  },
  cryptoName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  cryptoSymbol: {
    fontSize: 14,
    color: '#a0a0a0',
    fontWeight: '500',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  changeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 60,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  changeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  positiveText: {
    color: '#22c55e',
  },
  negativeText: {
    color: '#ef4444',
  },
  statsContainer: {
    marginBottom: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: '#a0a0a0',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  supplyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  supplyItem: {
    flex: 1,
  },
  supplyLabel: {
    fontSize: 10,
    color: '#a0a0a0',
    marginBottom: 2,
  },
  supplyValue: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
  changeBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  changeBarFill: {
    height: '100%',
    backgroundColor: '#22c55e',
    borderRadius: 2,
  },
});

export default CryptoCard; 