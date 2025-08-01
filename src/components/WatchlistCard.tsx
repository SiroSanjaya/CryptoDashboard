import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { CryptoData, formatCurrency, formatPercentage } from '../utils/mockData';

interface WatchlistCardProps {
  watchlist: CryptoData[];
  onCryptoPress: (crypto: CryptoData) => void;
  onAddToWatchlist: () => void;
}

const WatchlistCard: React.FC<WatchlistCardProps> = ({
  watchlist,
  onCryptoPress,
  onAddToWatchlist,
}) => {
  const renderWatchlistItem = (crypto: CryptoData) => {
    const isPositive = crypto.changePercent24h >= 0;
    
    return (
      <TouchableOpacity
        key={crypto.id}
        style={styles.watchlistItem}
        onPress={() => onCryptoPress(crypto)}
      >
        <View style={styles.cryptoInfo}>
          <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
          <Text style={styles.cryptoName}>{crypto.name}</Text>
        </View>
        
        <View style={styles.priceInfo}>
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
      <View style={styles.header}>
        <Text style={styles.title}>Watchlist</Text>
        <TouchableOpacity onPress={onAddToWatchlist} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      
      {watchlist.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>⭐</Text>
          <Text style={styles.emptyTitle}>No cryptocurrencies in watchlist</Text>
          <Text style={styles.emptySubtitle}>
            Add cryptocurrencies to your watchlist to track them easily
          </Text>
          <TouchableOpacity onPress={onAddToWatchlist} style={styles.addFirstButton}>
            <Text style={styles.addFirstButtonText}>Add to Watchlist</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {watchlist.map(renderWatchlistItem)}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.3)',
  },
  addButtonText: {
    fontSize: 18,
    color: '#667eea',
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  addFirstButton: {
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.3)',
  },
  addFirstButtonText: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
  },
  scrollContent: {
    paddingRight: 16,
  },
  watchlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    minWidth: 160,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  cryptoInfo: {
    flex: 1,
  },
  cryptoSymbol: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  cryptoName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  changeContainer: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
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
});

export default WatchlistCard; 