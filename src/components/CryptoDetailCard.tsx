import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CryptoData, NewsData } from '../utils/mockData';

interface CryptoDetailCardProps {
  crypto: CryptoData;
  news: NewsData[];
  onClose: () => void;
}

const CryptoDetailCard: React.FC<CryptoDetailCardProps> = ({
  crypto,
  news,
  onClose,
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.cryptoInfo}>
          <Text style={styles.cryptoName}>{crypto.name}</Text>
          <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>#{crypto.rank}</Text>
          </View>
        </View>
        <Text style={styles.price}>{formatCurrency(crypto.price)}</Text>
        <Text style={[
          styles.change,
          { color: crypto.change24h >= 0 ? '#22c55e' : '#ef4444' }
        ]}>
          {formatPercentage(crypto.change24h)}
        </Text>
      </View>

      {/* Key Statistics */}
      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Key Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Market Cap</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.marketCap)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>24h Volume</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.volume24h)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>24h High</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.high24h)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>24h Low</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.low24h)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Circulating Supply</Text>
            <Text style={styles.statValue}>{formatNumber(crypto.circulatingSupply)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Supply</Text>
            <Text style={styles.statValue}>{formatNumber(crypto.totalSupply)}</Text>
          </View>
        </View>
      </View>

      {/* Price Chart Placeholder */}
      <View style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Price Chart</Text>
        <LinearGradient
          colors={['rgba(34, 197, 94, 0.1)', 'rgba(239, 68, 68, 0.1)']}
          style={styles.chartPlaceholder}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.chartPlaceholderText}>Interactive Chart Coming Soon</Text>
        </LinearGradient>
      </View>

      {/* News Section */}
      <View style={styles.newsContainer}>
        <Text style={styles.sectionTitle}>Latest News</Text>
        {news.slice(0, 3).map((item, index) => (
          <View key={index} style={styles.newsItem}>
            <View style={styles.newsHeader}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <View style={[
                styles.sentimentBadge,
                { backgroundColor: item.sentiment === 'positive' ? 'rgba(34, 197, 94, 0.2)' : 
                  item.sentiment === 'negative' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(156, 163, 175, 0.2)' }
              ]}>
                <Text style={[
                  styles.sentimentText,
                  { color: item.sentiment === 'positive' ? '#22c55e' : 
                    item.sentiment === 'negative' ? '#ef4444' : '#9ca3af' }
                ]}>
                  {item.sentiment.charAt(0).toUpperCase() + item.sentiment.slice(1)}
                </Text>
              </View>
            </View>
            <Text style={styles.newsSummary}>{item.summary}</Text>
            <View style={styles.newsFooter}>
              <Text style={styles.newsSource}>{item.source}</Text>
              <Text style={styles.newsDate}>{item.date}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Close Button */}
      <TouchableOpacity onPress={onClose} style={styles.closeButton}>
        <Text style={styles.closeButtonText}>Close</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cryptoInfo: {
    alignItems: 'center',
    marginBottom: 10,
  },
  cryptoName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  cryptoSymbol: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  rankBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  rankText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  change: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  chartContainer: {
    marginBottom: 20,
  },
  chartPlaceholder: {
    height: 150,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  chartPlaceholderText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
  },
  newsContainer: {
    marginBottom: 20,
  },
  newsItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  newsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
    marginRight: 10,
  },
  sentimentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  sentimentText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  newsSummary: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 18,
    marginBottom: 8,
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  newsSource: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  newsDate: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  closeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CryptoDetailCard; 