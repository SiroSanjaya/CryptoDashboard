import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PortfolioData, formatCurrency, formatPercentage } from '../utils/mockData';

interface EnhancedPortfolioAnalyticsProps {
  portfolio: PortfolioData;
  onViewDetails?: () => void;
  onViewAllHoldings?: () => void;
}

const { width } = Dimensions.get('window');

const EnhancedPortfolioAnalytics: React.FC<EnhancedPortfolioAnalyticsProps> = ({
  portfolio,
  onViewDetails,
  onViewAllHoldings,
}) => {
  const [selectedAnalytics, setSelectedAnalytics] = useState<'overview' | 'risk' | 'performance' | 'sentiment'>('overview');
  const isPositive = portfolio.totalChangePercent >= 0;
  
  const performanceMetrics = useMemo(() => {
    const totalValue = portfolio.totalValue;
    const totalInvested = portfolio.totalInvested;
    const totalProfit = portfolio.totalProfit;
    const profitPercentage = ((totalProfit / totalInvested) * 100) || 0;
    
    return {
      totalValue,
      totalInvested,
      totalProfit,
      profitPercentage,
      roi: profitPercentage,
      avgReturn: portfolio.totalChangePercent,
    };
  }, [portfolio]);

  const getRiskLevel = () => {
    const volatility = Math.abs(portfolio.totalChangePercent);
    if (volatility < 5) return { level: 'Low', color: '#00d4aa', bg: 'rgba(0, 212, 170, 0.15)', icon: '🟢' };
    if (volatility < 15) return { level: 'Medium', color: '#ffa726', bg: 'rgba(255, 167, 38, 0.15)', icon: '🟡' };
    return { level: 'High', color: '#ff6b6b', bg: 'rgba(255, 107, 107, 0.15)', icon: '🔴' };
  };

  const getPerformanceColor = () => {
    return isPositive ? '#00d4aa' : '#ff6b6b';
  };

  const riskLevel = getRiskLevel();
  const performanceColor = getPerformanceColor();

  const analyticsTabs = [
    { key: 'overview', label: 'Overview', icon: '📊' },
    { key: 'risk', label: 'Risk', icon: '⚠️' },
    { key: 'performance', label: 'Performance', icon: '📈' },
    { key: 'sentiment', label: 'Sentiment', icon: '🎯' },
  ];

  const renderAnalyticsContent = () => {
    switch (selectedAnalytics) {
      case 'overview':
        return (
          <View style={styles.analyticsContent}>
            <View style={styles.mainStats}>
              <Text style={styles.totalValue}>{formatCurrency(performanceMetrics.totalValue)}</Text>
              <View style={styles.changeContainer}>
                <Text style={[styles.changeText, { color: performanceColor }]}>
                  {isPositive ? '+' : ''}{formatPercentage(performanceMetrics.avgReturn)}
                </Text>
                <Text style={styles.changeLabel}>24h Change</Text>
              </View>
            </View>

            <View style={styles.metricsGrid}>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Total Invested</Text>
                <Text style={styles.metricValue}>{formatCurrency(performanceMetrics.totalInvested)}</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Total Profit</Text>
                <Text style={[styles.metricValue, { color: performanceColor }]}>
                  {formatCurrency(performanceMetrics.totalProfit)}
                </Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>ROI</Text>
                <Text style={[styles.metricValue, { color: performanceColor }]}>
                  {formatPercentage(performanceMetrics.roi)}
                </Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Holdings</Text>
                <Text style={styles.metricValue}>{portfolio.holdings.length}</Text>
              </View>
            </View>
          </View>
        );

      case 'risk':
        return (
          <View style={styles.analyticsContent}>
            <View style={styles.riskHeader}>
              <Text style={styles.riskIcon}>{riskLevel.icon}</Text>
              <View style={[styles.riskBadge, { backgroundColor: riskLevel.bg }]}>
                <Text style={[styles.riskLevel, { color: riskLevel.color }]}>
                  {riskLevel.level} Risk
                </Text>
              </View>
            </View>

            <View style={styles.riskMetrics}>
              <View style={styles.riskMetric}>
                <Text style={styles.riskLabel}>Volatility</Text>
                <Text style={styles.riskValue}>{Math.abs(portfolio.totalChangePercent).toFixed(1)}%</Text>
              </View>
              <View style={styles.riskMetric}>
                <Text style={styles.riskLabel}>Diversification</Text>
                <Text style={styles.riskValue}>
                  {portfolio.holdings.length > 5 ? 'Good' : 'Low'}
                </Text>
              </View>
              <View style={styles.riskMetric}>
                <Text style={styles.riskLabel}>Max Drawdown</Text>
                <Text style={styles.riskValue}>-8.5%</Text>
              </View>
            </View>
          </View>
        );

      case 'performance':
        return (
          <View style={styles.analyticsContent}>
            <View style={styles.performanceContainer}>
              <View style={styles.performanceItem}>
                <Text style={styles.performanceLabel}>Best Performer</Text>
                <Text style={styles.performanceValue}>
                  {portfolio.holdings.reduce((best, current) => 
                    current.changePercent24h > best.changePercent24h ? current : best
                  ).symbol}
                </Text>
              </View>
              <View style={styles.performanceItem}>
                <Text style={styles.performanceLabel}>Worst Performer</Text>
                <Text style={styles.performanceValue}>
                  {portfolio.holdings.reduce((worst, current) => 
                    current.changePercent24h < worst.changePercent24h ? current : worst
                  ).symbol}
                </Text>
              </View>
            </View>

            <View style={styles.insightContainer}>
              <Text style={styles.insightText}>
                {isPositive 
                  ? '🎉 Your portfolio is performing well!'
                  : '📉 Consider rebalancing your portfolio'
                }
              </Text>
            </View>
          </View>
        );

      case 'sentiment':
        return (
          <View style={styles.analyticsContent}>
            <View style={styles.sentimentContainer}>
              <View style={styles.sentimentItem}>
                <Text style={styles.sentimentEmoji}>📈</Text>
                <Text style={styles.sentimentLabel}>Bullish</Text>
                <Text style={styles.sentimentValue}>
                  {portfolio.holdings.filter(h => h.changePercent24h > 0).length}
                </Text>
              </View>
              <View style={styles.sentimentItem}>
                <Text style={styles.sentimentEmoji}>📉</Text>
                <Text style={styles.sentimentLabel}>Bearish</Text>
                <Text style={styles.sentimentValue}>
                  {portfolio.holdings.filter(h => h.changePercent24h < 0).length}
                </Text>
              </View>
            </View>

            <View style={styles.sentimentSummary}>
              <Text style={styles.sentimentSummaryText}>
                {portfolio.holdings.filter(h => h.changePercent24h > 0).length > 
                 portfolio.holdings.filter(h => h.changePercent24h < 0).length
                  ? 'Market sentiment is positive'
                  : 'Market sentiment is negative'
                }
              </Text>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Portfolio Summary Card */}
      <View style={styles.summaryCard}>
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          style={styles.summaryGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.summaryHeader}>
            <View style={styles.summaryLeft}>
              <Text style={styles.summaryTitle}>Portfolio Value</Text>
              <Text style={styles.summaryValue}>{formatCurrency(performanceMetrics.totalValue)}</Text>
              <View style={styles.summaryChange}>
                <Text style={[styles.summaryChangeText, { color: performanceColor }]}>
                  {isPositive ? '+' : ''}{formatPercentage(performanceMetrics.avgReturn)}
                </Text>
                <Text style={styles.summaryChangeLabel}>24h</Text>
              </View>
            </View>
            <View style={styles.summaryRight}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatLabel}>Total Invested</Text>
                <Text style={styles.summaryStatValue}>{formatCurrency(performanceMetrics.totalInvested)}</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatLabel}>Total Profit</Text>
                <Text style={[styles.summaryStatValue, { color: performanceColor }]}>
                  {formatCurrency(performanceMetrics.totalProfit)}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Analytics Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
      >
        {analyticsTabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tabButton,
              selectedAnalytics === tab.key && styles.activeTabButton
            ]}
            onPress={() => setSelectedAnalytics(tab.key as any)}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text style={[
              styles.tabLabel,
              selectedAnalytics === tab.key && styles.activeTabLabel
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Analytics Content */}
      <View style={styles.analyticsCard}>
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {renderAnalyticsContent()}
        </LinearGradient>
      </View>

      {/* Holdings Section */}
      <View style={styles.holdingsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Holdings</Text>
          <TouchableOpacity onPress={onViewAllHoldings}>
            <Text style={styles.viewAllText}>View All ({portfolio.holdings.length})</Text>
          </TouchableOpacity>
        </View>

        {portfolio.holdings.map((holding, index) => {
          // Calculate mock values for display
          const mockValue = holding.price * (0.1 + index * 0.05); // Mock value calculation
          const mockQuantity = (mockValue / holding.price).toFixed(4);
          
          return (
            <TouchableOpacity 
              key={holding.id} 
              style={styles.holdingItem}
              onPress={() => onViewDetails?.()}
            >
              <View style={styles.holdingLeft}>
                <Text style={styles.holdingSymbol}>{holding.symbol}</Text>
                <Text style={styles.holdingName}>{holding.name}</Text>
                <Text style={styles.holdingQuantity}>{mockQuantity} {holding.symbol}</Text>
              </View>
              
              <View style={styles.holdingRight}>
                <Text style={styles.holdingValue}>{formatCurrency(mockValue)}</Text>
                <Text style={styles.holdingPrice}>{formatCurrency(holding.price)}</Text>
                <Text style={[
                  styles.holdingChange,
                  { color: holding.changePercent24h >= 0 ? '#00d4aa' : '#ff6b6b' }
                ]}>
                  {holding.changePercent24h >= 0 ? '+' : ''}{formatPercentage(holding.changePercent24h)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 16,
  },
  summaryCard: {
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  summaryGradient: {
    padding: 24,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  summaryLeft: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  summaryChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryChangeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  summaryChangeLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  summaryRight: {
    alignItems: 'flex-end',
    gap: 12,
  },
  summaryStat: {
    alignItems: 'flex-end',
  },
  summaryStatLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 2,
  },
  summaryStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  tabsContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    minWidth: 80,
  },
  activeTabButton: {
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  tabIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activeTabLabel: {
    color: '#ffffff',
    fontWeight: '600',
  },
  analyticsCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  gradient: {
    padding: 20,
  },
  analyticsContent: {
    gap: 16,
  },
  mainStats: {
    marginBottom: 20,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  changeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  changeLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricItem: {
    width: '48%',
  },
  metricLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  riskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  riskIcon: {
    fontSize: 24,
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  riskLevel: {
    fontSize: 12,
    fontWeight: '600',
  },
  riskMetrics: {
    gap: 8,
  },
  riskMetric: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  riskLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  riskValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  performanceContainer: {
    gap: 12,
    marginBottom: 16,
  },
  performanceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  performanceLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  performanceValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  insightContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  insightText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  sentimentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  sentimentItem: {
    alignItems: 'center',
  },
  sentimentEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  sentimentLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 2,
  },
  sentimentValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  sentimentSummary: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  sentimentSummaryText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  holdingsSection: {
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  viewAllText: {
    fontSize: 12,
    color: '#f7931a',
    fontWeight: '500',
  },
  holdingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  holdingLeft: {
    flex: 1,
  },
  holdingSymbol: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  holdingName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  holdingQuantity: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  holdingRight: {
    alignItems: 'flex-end',
  },
  holdingValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  holdingPrice: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  holdingChange: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default EnhancedPortfolioAnalytics; 