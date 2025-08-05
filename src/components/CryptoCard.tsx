import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CryptoLogo from './CryptoLogo';
import { CryptoData, formatCurrency, formatPercentage } from '../utils/mockData';

interface CryptoCardProps {
  crypto: CryptoData;
  onPress?: () => void;
  onLongPress?: () => void;
}

const CryptoCard: React.FC<CryptoCardProps> = ({ crypto, onPress, onLongPress }) => {
  const isPositive = crypto.changePercent24h >= 0;

  const getGradientColors = () => {
    if (isPositive) {
      return ['#1e293b', '#334155', '#475569'];
    } else {
      return ['#374151', '#4b5563', '#6b7280'];
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.container}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={getGradientColors()}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>#{crypto.rank}</Text>
          </View>
          <CryptoLogo symbol={crypto.symbol} name={crypto.name} size={32} />
          <View style={styles.cryptoInfo}>
            <Text style={styles.cryptoName}>{crypto.name}</Text>
            <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
          </View>
        </View>

        <View style={styles.priceSection}>
          <Text style={styles.price}>{formatCurrency(crypto.price)}</Text>
          <View style={[styles.changeContainer, isPositive ? styles.positive : styles.negative]}>
            <Text style={[styles.changeText, isPositive ? styles.positiveText : styles.negativeText]}>
              {formatPercentage(crypto.changePercent24h)}
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Market Cap</Text>
            <Text style={styles.statValue}>${(crypto.marketCap / 1e9).toFixed(1)}B</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Volume (24h)</Text>
            <Text style={styles.statValue}>${(crypto.volume24h / 1e6).toFixed(1)}M</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Circulating Supply</Text>
            <Text style={styles.statValue}>{crypto.circulatingSupply.toLocaleString()}</Text>
          </View>
        </View>

        <View style={styles.supplyContainer}>
          <Text style={styles.supplyLabel}>Total Supply</Text>
          <Text style={styles.supplyValue}>
            {crypto.totalSupply ? crypto.totalSupply.toLocaleString() : 'N/A'}
          </Text>
        </View>

        <View style={styles.changeBar}>
          <View
            style={[
              styles.changeBarFill,
              {
                width: `${Math.min(Math.abs(crypto.changePercent24h) * 2, 100)}%`,
                backgroundColor: isPositive ? '#10b981' : '#ef4444',
              },
            ]}
          />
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
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  gradient: {
    padding: 16,
    borderRadius: 12,
    minHeight: 180,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rankBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  rankText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ffffff',
  },
  cryptoInfo: {
    flex: 1,
    marginLeft: 10,
  },
  cryptoName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  cryptoSymbol: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  changeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    minWidth: 60,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  changeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  positiveText: {
    color: '#10b981',
  },
  negativeText: {
    color: '#ef4444',
  },
  statsContainer: {
    marginBottom: 10,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  supplyContainer: {
    marginBottom: 8,
  },
  supplyLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 2,
  },
  supplyValue: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  changeBar: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  changeBarFill: {
    height: '100%',
    borderRadius: 2,
  },
});

export default CryptoCard; 