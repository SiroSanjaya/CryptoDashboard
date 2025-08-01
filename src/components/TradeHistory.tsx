import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { TradeData, formatCurrency, formatDate } from '../utils/mockData';

interface TradeHistoryProps {
  trades: TradeData[];
}

const TradeHistory: React.FC<TradeHistoryProps> = ({ trades }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#22c55e';
      case 'pending':
        return '#f59e0b';
      case 'cancelled':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusBackground = (status: string) => {
    switch (status) {
      case 'completed':
        return 'rgba(34, 197, 94, 0.2)';
      case 'pending':
        return 'rgba(245, 158, 11, 0.2)';
      case 'cancelled':
        return 'rgba(239, 68, 68, 0.2)';
      default:
        return 'rgba(107, 114, 128, 0.2)';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Trade History</Text>
        <Text style={styles.viewAll}>View All</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {trades.map((trade) => (
          <View key={trade.id} style={styles.tradeItem}>
            <View style={styles.tradeHeader}>
              <View style={styles.tradeInfo}>
                <View style={[styles.typeBadge, trade.type === 'buy' ? styles.buyBadge : styles.sellBadge]}>
                  <Text style={[styles.typeText, trade.type === 'buy' ? styles.buyText : styles.sellText]}>
                    {trade.type.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.cryptoName}>{trade.crypto}</Text>
              </View>
              
              <View style={styles.amountContainer}>
                <Text style={styles.amount}>{trade.amount}</Text>
                <Text style={styles.crypto}>{trade.crypto}</Text>
              </View>
            </View>

            <View style={styles.tradeDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Price</Text>
                <Text style={styles.detailValue}>{formatCurrency(trade.price)}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Total</Text>
                <Text style={styles.detailValue}>{formatCurrency(trade.total)}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>{formatDate(trade.date)}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Status</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBackground(trade.status) }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(trade.status) }]}>
                    {trade.status.charAt(0).toUpperCase() + trade.status.slice(1)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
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
  viewAll: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
  },
  scrollView: {
    maxHeight: 300,
  },
  tradeItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  tradeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tradeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 8,
  },
  buyBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  sellBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  buyText: {
    color: '#22c55e',
  },
  sellText: {
    color: '#ef4444',
  },
  cryptoName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  crypto: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  tradeDetails: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default TradeHistory; 