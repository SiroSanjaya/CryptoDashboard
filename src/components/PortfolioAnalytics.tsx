import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

interface PortfolioAnalyticsProps {
  portfolio: {
    totalValue: number;
    totalInvested: number;
    totalProfit: number;
    profitPercentage: number;
    bestPerformer: {
      symbol: string;
      profit: number;
      percentage: number;
    };
    worstPerformer: {
      symbol: string;
      loss: number;
      percentage: number;
    };
    riskScore: number;
    diversificationScore: number;
    monthlyPerformance: number[];
  };
}

const PortfolioAnalytics: React.FC<PortfolioAnalyticsProps> = ({ portfolio }) => {
  const isPositive = portfolio.totalProfit >= 0;
  const riskLevel = portfolio.riskScore < 30 ? 'Low' : portfolio.riskScore < 70 ? 'Medium' : 'High';
  const riskColor = portfolio.riskScore < 30 ? '#00d4aa' : portfolio.riskScore < 70 ? '#f7931a' : '#ff6b6b';
  
  const diversificationLevel = portfolio.diversificationScore < 30 ? 'Poor' : 
                             portfolio.diversificationScore < 70 ? 'Good' : 'Excellent';
  const diversificationColor = portfolio.diversificationScore < 30 ? '#ff6b6b' : 
                              portfolio.diversificationScore < 70 ? '#f7931a' : '#00d4aa';

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)']}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Portfolio Analytics</Text>
          <TouchableOpacity style={styles.refreshButton}>
            <Text style={styles.refreshIcon}>🔄</Text>
          </TouchableOpacity>
        </View>

        {/* Main Stats */}
        <View style={styles.mainStats}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Value</Text>
            <Text style={styles.statValue}>${portfolio.totalValue.toLocaleString()}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Invested</Text>
            <Text style={styles.statValue}>${portfolio.totalInvested.toLocaleString()}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Profit/Loss</Text>
            <Text style={[
              styles.statValue,
              { color: isPositive ? '#00d4aa' : '#ff6b6b' }
            ]}>
              {isPositive ? '+' : ''}${portfolio.totalProfit.toLocaleString()}
            </Text>
            <Text style={[
              styles.statPercentage,
              { color: isPositive ? '#00d4aa' : '#ff6b6b' }
            ]}>
              {isPositive ? '+' : ''}{portfolio.profitPercentage.toFixed(2)}%
            </Text>
          </View>
        </View>

        {/* Performance Metrics */}
        <View style={styles.metricsContainer}>
          <Text style={styles.sectionTitle}>Performance Metrics</Text>
          
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Best Performer</Text>
              <Text style={styles.metricSymbol}>{portfolio.bestPerformer.symbol}</Text>
              <Text style={[styles.metricValue, { color: '#00d4aa' }]}>
                +${portfolio.bestPerformer.profit.toLocaleString()}
              </Text>
              <Text style={[styles.metricPercentage, { color: '#00d4aa' }]}>
                +{portfolio.bestPerformer.percentage.toFixed(2)}%
              </Text>
            </View>
            
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Worst Performer</Text>
              <Text style={styles.metricSymbol}>{portfolio.worstPerformer.symbol}</Text>
              <Text style={[styles.metricValue, { color: '#ff6b6b' }]}>
                -${Math.abs(portfolio.worstPerformer.loss).toLocaleString()}
              </Text>
              <Text style={[styles.metricPercentage, { color: '#ff6b6b' }]}>
                -{Math.abs(portfolio.worstPerformer.percentage).toFixed(2)}%
              </Text>
            </View>
          </View>
        </View>

        {/* Risk & Diversification */}
        <View style={styles.riskContainer}>
          <Text style={styles.sectionTitle}>Risk Analysis</Text>
          
          <View style={styles.riskGrid}>
            <View style={styles.riskCard}>
              <Text style={styles.riskLabel}>Risk Score</Text>
              <View style={styles.riskBar}>
                <View style={[
                  styles.riskFill,
                  { 
                    width: `${portfolio.riskScore}%`,
                    backgroundColor: riskColor
                  }
                ]} />
              </View>
              <Text style={[styles.riskValue, { color: riskColor }]}>
                {riskLevel} ({portfolio.riskScore}/100)
              </Text>
            </View>
            
            <View style={styles.riskCard}>
              <Text style={styles.riskLabel}>Diversification</Text>
              <View style={styles.riskBar}>
                <View style={[
                  styles.riskFill,
                  { 
                    width: `${portfolio.diversificationScore}%`,
                    backgroundColor: diversificationColor
                  }
                ]} />
              </View>
              <Text style={[styles.riskValue, { color: diversificationColor }]}>
                {diversificationLevel} ({portfolio.diversificationScore}/100)
              </Text>
            </View>
          </View>
        </View>

        {/* Monthly Performance */}
        <View style={styles.monthlyContainer}>
          <Text style={styles.sectionTitle}>Monthly Performance</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.monthlyChart}>
              {portfolio.monthlyPerformance.map((performance, index) => (
                <View key={index} style={styles.monthlyBar}>
                  <View style={[
                    styles.monthlyBarFill,
                    { 
                      height: `${Math.abs(performance) * 2}%`,
                      backgroundColor: performance >= 0 ? '#00d4aa' : '#ff6b6b'
                    }
                  ]} />
                  <Text style={styles.monthlyLabel}>
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionText}>Detailed Analysis</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📈</Text>
            <Text style={styles.actionText}>Performance Report</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>⚖️</Text>
            <Text style={styles.actionText}>Rebalance</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradient: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  refreshButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  refreshIcon: {
    fontSize: 16,
  },
  mainStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    marginHorizontal: 4,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  statPercentage: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  metricsContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  metricCard: {
    flex: 1,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  metricSymbol: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  metricPercentage: {
    fontSize: 10,
    fontWeight: '500',
  },
  riskContainer: {
    marginBottom: 24,
  },
  riskGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  riskCard: {
    flex: 1,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  riskLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
  },
  riskBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  riskFill: {
    height: '100%',
    borderRadius: 3,
  },
  riskValue: {
    fontSize: 10,
    fontWeight: '600',
  },
  monthlyContainer: {
    marginBottom: 24,
  },
  monthlyChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    paddingHorizontal: 8,
  },
  monthlyBar: {
    alignItems: 'center',
    marginHorizontal: 4,
    flex: 1,
  },
  monthlyBarFill: {
    width: 20,
    borderRadius: 2,
    marginBottom: 8,
  },
  monthlyLabel: {
    fontSize: 8,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  actionIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
});

export default PortfolioAnalytics; 