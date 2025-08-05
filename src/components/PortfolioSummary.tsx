import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PortfolioData, formatCurrency, formatPercentage } from '../utils/mockData';

interface PortfolioSummaryProps {
  portfolio: PortfolioData;
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ portfolio }) => {
  const [isHidden, setIsHidden] = useState(false);

  const toggleVisibility = () => {
    setIsHidden(!isHidden);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1e293b', '#334155', '#475569']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerRow}>
          <Text style={styles.title}>Portfolio Value</Text>
          <TouchableOpacity onPress={toggleVisibility} style={styles.hideButton}>
            <Text style={styles.hideButtonText}>{isHidden ? '👁️' : '🙈'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.valueContainer}>
          <Text style={styles.value}>
            {isHidden ? '****' : formatCurrency(portfolio.totalValue)}
          </Text>
          <View style={[styles.changeContainer, portfolio.totalChange >= 0 ? styles.positive : styles.negative]}>
            <Text style={[styles.changeText, portfolio.totalChange >= 0 ? styles.positiveText : styles.negativeText]}>
              {formatPercentage(portfolio.totalChange)}
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total Invested</Text>
            <Text style={styles.statValue}>{formatCurrency(portfolio.totalInvested)}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total Profit/Loss</Text>
            <Text style={[styles.statValue, portfolio.totalProfit >= 0 ? styles.positiveText : styles.negativeText]}>
              {formatCurrency(portfolio.totalProfit)}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Holdings</Text>
            <Text style={styles.holdingsCount}>{portfolio.holdings.length} cryptocurrencies</Text>
          </View>
        </View>

        {/* Decorative circles */}
        <View style={styles.circle1} />
        <View style={styles.circle2} />
        <View style={styles.circle3} />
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
    minHeight: 160,
    position: 'relative',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  hideButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  hideButtonText: {
    fontSize: 12,
    color: '#ffffff',
  },
  valueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  value: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  changeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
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
    fontSize: 11,
    fontWeight: '600',
  },
  positiveText: {
    color: '#22c55e',
  },
  negativeText: {
    color: '#ef4444',
  },
  statsContainer: {
    marginBottom: 8,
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
  holdingsCount: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  circle1: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  circle2: {
    position: 'absolute',
    bottom: 30,
    right: 40,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  circle3: {
    position: 'absolute',
    top: 60,
    right: 60,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
});

export default PortfolioSummary; 