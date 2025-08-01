import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { formatCurrency, formatPercentage } from '../utils/mockData';

interface PortfolioAnalyticsProps {
  portfolio: {
    totalValue: number;
    totalChange: number;
    totalChangePercent: number;
    totalProfit: number;
    totalProfitPercent: number;
    totalInvested: number;
    holdings: Array<{
      name: string;
      symbol: string;
      amount: number;
      value: number;
      changePercent: number;
      profit: number;
    }>;
  };
}

const PortfolioAnalytics: React.FC<PortfolioAnalyticsProps> = ({ portfolio }) => {
  const getTopPerformer = () => {
    return portfolio.holdings.reduce((top, current) => 
      current.changePercent > top.changePercent ? current : top
    );
  };

  const getWorstPerformer = () => {
    return portfolio.holdings.reduce((worst, current) => 
      current.changePercent < worst.changePercent ? current : worst
    );
  };

  const topPerformer = getTopPerformer();
  const worstPerformer = getWorstPerformer();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Portfolio Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Portfolio Overview</Text>
        <View style={styles.overviewGrid}>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewLabel}>Total Value</Text>
            <Text style={styles.overviewValue}>{formatCurrency(portfolio.totalValue)}</Text>
            <Text style={[
              styles.overviewChange,
              portfolio.totalChangePercent >= 0 ? styles.positive : styles.negative
            ]}>
              {formatPercentage(portfolio.totalChangePercent)}
            </Text>
          </View>
          
          <View style={styles.overviewCard}>
            <Text style={styles.overviewLabel}>Total Profit</Text>
            <Text style={styles.overviewValue}>{formatCurrency(portfolio.totalProfit)}</Text>
            <Text style={[
              styles.overviewChange,
              portfolio.totalProfitPercent >= 0 ? styles.positive : styles.negative
            ]}>
              {formatPercentage(portfolio.totalProfitPercent)}
            </Text>
          </View>
          
          <View style={styles.overviewCard}>
            <Text style={styles.overviewLabel}>Total Invested</Text>
            <Text style={styles.overviewValue}>{formatCurrency(portfolio.totalInvested)}</Text>
          </View>
          
          <View style={styles.overviewCard}>
            <Text style={styles.overviewLabel}>ROI</Text>
            <Text style={styles.overviewValue}>{formatPercentage(portfolio.totalProfitPercent)}</Text>
          </View>
        </View>
      </View>

      {/* Performance Analysis */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Performance Analysis</Text>
        
        <View style={styles.performanceContainer}>
          <View style={styles.performanceCard}>
            <Text style={styles.performanceTitle}>Top Performer</Text>
            <Text style={styles.performanceSymbol}>{topPerformer.symbol}</Text>
            <Text style={styles.performanceName}>{topPerformer.name}</Text>
            <Text style={[styles.performanceChange, styles.positive]}>
              {formatPercentage(topPerformer.changePercent)}
            </Text>
            <Text style={styles.performanceValue}>
              {formatCurrency(topPerformer.value)}
            </Text>
          </View>
          
          <View style={styles.performanceCard}>
            <Text style={styles.performanceTitle}>Worst Performer</Text>
            <Text style={styles.performanceSymbol}>{worstPerformer.symbol}</Text>
            <Text style={styles.performanceName}>{worstPerformer.name}</Text>
            <Text style={[styles.performanceChange, styles.negative]}>
              {formatPercentage(worstPerformer.changePercent)}
            </Text>
            <Text style={styles.performanceValue}>
              {formatCurrency(worstPerformer.value)}
            </Text>
          </View>
        </View>
      </View>

      {/* Holdings Breakdown */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Holdings Breakdown</Text>
        
        <View style={styles.holdingsContainer}>
          {portfolio.holdings.map((holding, index) => (
            <View key={index} style={styles.holdingItem}>
              <View style={styles.holdingInfo}>
                <Text style={styles.holdingSymbol}>{holding.symbol}</Text>
                <Text style={styles.holdingName}>{holding.name}</Text>
                <Text style={styles.holdingAmount}>
                  {holding.amount.toFixed(4)} {holding.symbol}
                </Text>
              </View>
              
              <View style={styles.holdingValues}>
                <Text style={styles.holdingValue}>
                  {formatCurrency(holding.value)}
                </Text>
                <Text style={[
                  styles.holdingChange,
                  holding.changePercent >= 0 ? styles.positive : styles.negative
                ]}>
                  {formatPercentage(holding.changePercent)}
                </Text>
                <Text style={[
                  styles.holdingProfit,
                  holding.profit >= 0 ? styles.positive : styles.negative
                ]}>
                  {formatCurrency(holding.profit)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Risk Analysis */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Risk Analysis</Text>
        
        <View style={styles.riskContainer}>
          <View style={styles.riskCard}>
            <Text style={styles.riskTitle}>Portfolio Diversity</Text>
            <Text style={styles.riskValue}>{portfolio.holdings.length} Assets</Text>
            <Text style={styles.riskDescription}>
              {portfolio.holdings.length >= 5 ? 'Well diversified' : 'Consider adding more assets'}
            </Text>
          </View>
          
          <View style={styles.riskCard}>
            <Text style={styles.riskTitle}>Volatility</Text>
            <Text style={styles.riskValue}>
              {portfolio.totalChangePercent > 10 ? 'High' : 
               portfolio.totalChangePercent > 5 ? 'Medium' : 'Low'}
            </Text>
            <Text style={styles.riskDescription}>
              {portfolio.totalChangePercent > 10 ? 'High volatility detected' : 
               portfolio.totalChangePercent > 5 ? 'Moderate risk level' : 'Stable portfolio'}
            </Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionText}>Rebalance</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📈</Text>
            <Text style={styles.actionText}>Add Funds</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📋</Text>
            <Text style={styles.actionText}>Export Data</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>⚙️</Text>
            <Text style={styles.actionText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  overviewCard: {
    width: '47%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  overviewLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  overviewValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  overviewChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  positive: {
    color: '#22c55e',
  },
  negative: {
    color: '#ef4444',
  },
  performanceContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  performanceCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  performanceTitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  performanceSymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  performanceName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  performanceChange: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  performanceValue: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  holdingsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  holdingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  holdingInfo: {
    flex: 1,
  },
  holdingSymbol: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  holdingName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  holdingAmount: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  holdingValues: {
    alignItems: 'flex-end',
  },
  holdingValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  holdingChange: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  holdingProfit: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  riskContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  riskCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  riskTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  riskValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 4,
  },
  riskDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    width: '47%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
});

export default PortfolioAnalytics; 