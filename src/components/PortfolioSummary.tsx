import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PortfolioData, formatCurrency, formatPercentage } from '../utils/mockData';

interface PortfolioSummaryProps {
  portfolio: PortfolioData;
}

const { width } = Dimensions.get('window');

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ portfolio }) => {
  const [isHidden, setIsHidden] = useState(false);
  const isPositive = portfolio.totalChangePercent >= 0;
  const isProfitPositive = portfolio.totalProfitPercent >= 0;

  const toggleHidden = () => {
    setIsHidden(!isHidden);
  };

  const formatHiddenValue = (value: number) => {
    if (isHidden) {
      return '••••••••';
    }
    return formatCurrency(value);
  };

  const formatHiddenPercentage = (value: number) => {
    if (isHidden) {
      return '•••';
    }
    return formatPercentage(value);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Portfolio Value</Text>
            <TouchableOpacity onPress={toggleHidden} style={styles.hideButton}>
              <Text style={styles.hideButtonText}>{isHidden ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{formatHiddenValue(portfolio.totalValue)}</Text>
            <View style={[styles.changeContainer, isPositive ? styles.positive : styles.negative]}>
              <Text style={[styles.changeText, isPositive ? styles.positiveText : styles.negativeText]}>
                {formatHiddenPercentage(portfolio.totalChangePercent)}
              </Text>
            </View>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>24h Change</Text>
                <Text style={[styles.statValue, isPositive ? styles.positiveText : styles.negativeText]}>
                  {isHidden ? '••••' : (isPositive ? '+' : '') + formatCurrency(portfolio.totalChange)}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Total Profit</Text>
                <Text style={[styles.statValue, isProfitPositive ? styles.positiveText : styles.negativeText]}>
                  {isHidden ? '••••' : (isProfitPositive ? '+' : '') + formatCurrency(portfolio.totalProfit)}
                </Text>
              </View>
            </View>

            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Total Invested</Text>
                <Text style={styles.statValue}>{formatHiddenValue(portfolio.totalInvested)}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Profit %</Text>
                <Text style={[styles.statValue, isProfitPositive ? styles.positiveText : styles.negativeText]}>
                  {formatHiddenPercentage(portfolio.totalProfitPercent)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.holdingsContainer}>
            <Text style={styles.holdingsLabel}>Holdings</Text>
            <Text style={styles.holdingsCount}>{portfolio.holdings.length} assets</Text>
          </View>
        </View>

        <View style={styles.decoration}>
          <View style={styles.circle1} />
          <View style={styles.circle2} />
          <View style={styles.circle3} />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  gradient: {
    padding: 24,
    borderRadius: 20,
    minHeight: 200,
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    zIndex: 2,
    position: 'relative',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  hideButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  hideButtonText: {
    fontSize: 16,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  value: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
  },
  changeContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    minWidth: 70,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.3)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
  },
  changeText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  positiveText: {
    color: '#22c55e',
  },
  negativeText: {
    color: '#ef4444',
  },
  statsContainer: {
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  holdingsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  holdingsLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  holdingsCount: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
  },
  decoration: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1,
  },
  circle1: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  circle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  circle3: {
    position: 'absolute',
    top: 50,
    right: 50,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default PortfolioSummary; 