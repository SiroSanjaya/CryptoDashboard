import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface MarketStatsProps {
  totalMarketCap: number;
  totalVolume24h: number;
  btcDominance: number;
  activeCryptocurrencies: number;
}

const MarketStats: React.FC<MarketStatsProps> = ({
  totalMarketCap,
  totalVolume24h,
  btcDominance,
  activeCryptocurrencies,
}) => {
  const formatLargeNumber = (num: number) => {
    if (num >= 1e12) {
      return `$${(num / 1e12).toFixed(1)}T`;
    } else if (num >= 1e9) {
      return `$${(num / 1e9).toFixed(1)}B`;
    } else if (num >= 1e6) {
      return `$${(num / 1e6).toFixed(1)}M`;
    }
    return `$${num.toLocaleString()}`;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1e293b', '#334155', '#475569']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.title}>Market Overview</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Market Cap</Text>
            <Text style={styles.statValue}>{formatLargeNumber(totalMarketCap)}</Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>24h Volume</Text>
            <Text style={styles.statValue}>{formatLargeNumber(totalVolume24h)}</Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>BTC Dominance</Text>
            <Text style={styles.statValue}>{btcDominance.toFixed(1)}%</Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Active Cryptos</Text>
            <Text style={styles.statValue}>{activeCryptocurrencies.toLocaleString()}</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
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
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default MarketStats; 