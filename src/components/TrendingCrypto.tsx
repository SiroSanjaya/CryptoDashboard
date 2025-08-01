import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { CryptoData, formatCurrency, formatPercentage } from '../utils/mockData';

interface TrendingCryptoProps {
  gainers: CryptoData[];
  losers: CryptoData[];
  onCryptoPress: (crypto: CryptoData) => void;
}

const TrendingCrypto: React.FC<TrendingCryptoProps> = ({
  gainers,
  losers,
  onCryptoPress,
}) => {
  const renderCryptoItem = (crypto: CryptoData, index: number) => {
    const isPositive = crypto.changePercent24h >= 0;
    
    return (
      <TouchableOpacity
        key={crypto.id}
        style={styles.cryptoItem}
        onPress={() => onCryptoPress(crypto)}
      >
        <View style={styles.rankContainer}>
          <Text style={styles.rankText}>#{index + 1}</Text>
        </View>
        
        <View style={styles.cryptoInfo}>
          <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
          <Text style={styles.cryptoName}>{crypto.name}</Text>
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatCurrency(crypto.price)}</Text>
          <View style={[
            styles.changeContainer,
            isPositive ? styles.positive : styles.negative
          ]}>
            <Text style={[
              styles.changeText,
              isPositive ? styles.positiveText : styles.negativeText
            ]}>
              {formatPercentage(crypto.changePercent24h)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Trending</Text>
      
      <View style={styles.tabsContainer}>
        <View style={styles.tabSection}>
          <Text style={styles.tabTitle}>🔥 Top Gainers</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {gainers.slice(0, 5).map((crypto, index) => renderCryptoItem(crypto, index))}
          </ScrollView>
        </View>
        
        <View style={styles.tabSection}>
          <Text style={styles.tabTitle}>📉 Top Losers</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {losers.slice(0, 5).map((crypto, index) => renderCryptoItem(crypto, index))}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  tabsContainer: {
    gap: 20,
  },
  tabSection: {
    gap: 12,
  },
  tabTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  scrollContent: {
    paddingRight: 16,
  },
  cryptoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    minWidth: 140,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  rankContainer: {
    width: 24,
    alignItems: 'center',
    marginRight: 8,
  },
  rankText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  cryptoInfo: {
    flex: 1,
  },
  cryptoSymbol: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  cryptoName: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  changeContainer: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    minWidth: 40,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  changeText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  positiveText: {
    color: '#22c55e',
  },
  negativeText: {
    color: '#ef4444',
  },
});

export default TrendingCrypto; 