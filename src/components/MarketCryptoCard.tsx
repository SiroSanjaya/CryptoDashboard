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
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.7}>
      <View style={styles.rankContainer}>
        <Text style={styles.rankText}>#{crypto.rank}</Text>
      </View>
      
      <View style={styles.cryptoInfo}>
        <CryptoLogo symbol={crypto.symbol} name={crypto.name} size={20} />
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
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  rankContainer: {
    width: 24,
    alignItems: 'center',
    marginRight: 10,
  },
  rankText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.5)',
  },
  cryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  nameContainer: {
    marginLeft: 10,
    flex: 1,
  },
  cryptoName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 1,
  },
  cryptoSymbol: {
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '500',
  },
  priceContainer: {
    alignItems: 'flex-end',
    marginRight: 12,
    minWidth: 70,
  },
  price: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  changeContainer: {
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
    minWidth: 40,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  changeText: {
    fontSize: 8,
    fontWeight: '600',
  },
  positiveText: {
    color: '#10b981',
  },
  negativeText: {
    color: '#ef4444',
  },
  marketCapContainer: {
    alignItems: 'flex-end',
    minWidth: 50,
  },
  marketCapLabel: {
    fontSize: 7,
    color: 'rgba(255, 255, 255, 0.4)',
    marginBottom: 1,
  },
  marketCapValue: {
    fontSize: 9,
    color: '#ffffff',
    fontWeight: '500',
  },
});

export default MarketCryptoCard; 