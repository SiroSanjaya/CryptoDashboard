import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import CryptoLogo from './CryptoLogo';
import { CryptoData, formatCurrency, formatPercentage } from '../utils/mockData';

interface MarketCryptoCardProps {
  crypto: CryptoData;
  onPress?: () => void;
}

const MarketCryptoCard: React.FC<MarketCryptoCardProps> = ({ crypto, onPress }) => {
  const isPositive = crypto.changePercent24h >= 0;

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.rankContainer}>
        <Text style={styles.rankText}>#{crypto.rank}</Text>
      </View>
      
      <View style={styles.cryptoInfo}>
        <CryptoLogo symbol={crypto.symbol} name={crypto.name} size={24} />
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

      <View style={styles.marketCapContainer}>
        <Text style={styles.marketCapLabel}>Market Cap</Text>
        <Text style={styles.marketCapValue}>${(crypto.marketCap / 1e9).toFixed(1)}B</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  rankContainer: {
    width: 30,
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  cryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  nameContainer: {
    marginLeft: 12,
    flex: 1,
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
  priceContainer: {
    alignItems: 'flex-end',
    marginRight: 16,
    minWidth: 80,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  changeContainer: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    minWidth: 50,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  changeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  positiveText: {
    color: '#22c55e',
  },
  negativeText: {
    color: '#ef4444',
  },
  marketCapContainer: {
    alignItems: 'flex-end',
    minWidth: 60,
  },
  marketCapLabel: {
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 2,
  },
  marketCapValue: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default MarketCryptoCard; 