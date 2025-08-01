import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface PortfolioAnalyticsProps {
  portfolio: any;
}

const PortfolioAnalytics: React.FC<PortfolioAnalyticsProps> = ({ portfolio }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('1M');
  const [selectedMetric, setSelectedMetric] = useState('performance');

  const periods = ['1W', '1M', '3M', '6M', '1Y', 'ALL'];
  const metrics = ['performance', 'allocation', 'risk', 'insights'];

  const performanceData = [
    { label: 'Total Return', value: '+15.2%', color: '#22c55e' },
    { label: 'Best Performer', value: 'ETH +28.4%', color: '#22c55e' },
    { label: 'Worst Performer', value: 'ADA -5.2%', color: '#ef4444' },
    { label: 'Volatility', value: '12.4%', color: '#f59e0b' },
  ];

  const allocationData = [
    { asset: 'Bitcoin', percentage: 45, value: '$12,450', change: '+8.2%' },
    { asset: 'Ethereum', percentage: 30, value: '$8,300', change: '+12.4%' },
    { asset: 'Cardano', percentage: 15, value: '$4,150', change: '-2.1%' },
    { asset: 'Others', percentage: 10, value: '$2,767', change: '+5.7%' },
  ];

  const riskMetrics = [
    { metric: 'Sharpe Ratio', value: '1.24', status: 'Good' },
    { metric: 'Max Drawdown', value: '-8.5%', status: 'Low' },
    { metric: 'Beta', value: '0.92', status: 'Stable' },
    { metric: 'Correlation', value: '0.78', status: 'High' },
  ];

  const insights = [
    {
      type: 'positive',
      title: 'Strong Performance',
      description: 'Your portfolio outperformed the market by 3.2% this month',
      icon: '📈',
    },
    {
      type: 'warning',
      title: 'High Concentration',
      description: 'Consider diversifying - 75% in top 2 assets',
      icon: '⚠️',
    },
    {
      type: 'info',
      title: 'Rebalancing Due',
      description: 'Your allocation has drifted 5% from target',
      icon: '⚖️',
    },
  ];

  const getMetricColor = (status: string) => {
    switch (status) {
      case 'Good':
        return '#22c55e';
      case 'Low':
        return '#22c55e';
      case 'Stable':
        return '#f59e0b';
      case 'High':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const renderPerformanceMetrics = () => (
    <View style={styles.metricsGrid}>
      {performanceData.map((item, index) => (
        <View key={index} style={styles.metricCard}>
          <Text style={styles.metricLabel}>{item.label}</Text>
          <Text style={[styles.metricValue, { color: item.color }]}>
            {item.value}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderAllocationChart = () => (
    <View style={styles.allocationContainer}>
      {allocationData.map((item, index) => (
        <View key={index} style={styles.allocationItem}>
          <View style={styles.allocationHeader}>
            <Text style={styles.assetName}>{item.asset}</Text>
            <Text style={styles.assetPercentage}>{item.percentage}%</Text>
          </View>
          <View style={styles.allocationBar}>
            <View
              style={[
                styles.allocationFill,
                { width: `${item.percentage}%` },
              ]}
            />
          </View>
          <View style={styles.allocationDetails}>
            <Text style={styles.assetValue}>{item.value}</Text>
            <Text
              style={[
                styles.assetChange,
                { color: item.change.startsWith('+') ? '#22c55e' : '#ef4444' },
              ]}
            >
              {item.change}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );

  const renderRiskMetrics = () => (
    <View style={styles.riskContainer}>
      {riskMetrics.map((item, index) => (
        <View key={index} style={styles.riskItem}>
          <View style={styles.riskHeader}>
            <Text style={styles.riskMetric}>{item.metric}</Text>
            <View
              style={[
                styles.riskStatus,
                { backgroundColor: getMetricColor(item.status) + '20' },
              ]}
            >
              <Text style={[styles.riskStatusText, { color: getMetricColor(item.status) }]}>
                {item.status}
              </Text>
            </View>
          </View>
          <Text style={styles.riskValue}>{item.value}</Text>
        </View>
      ))}
    </View>
  );

  const renderInsights = () => (
    <View style={styles.insightsContainer}>
      {insights.map((insight, index) => (
        <View key={index} style={styles.insightItem}>
          <Text style={styles.insightIcon}>{insight.icon}</Text>
          <View style={styles.insightContent}>
            <Text style={styles.insightTitle}>{insight.title}</Text>
            <Text style={styles.insightDescription}>{insight.description}</Text>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(15, 15, 35, 0.98)', 'rgba(26, 26, 46, 0.98)']}
        style={styles.content}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Portfolio Analytics</Text>
          <TouchableOpacity onPress={() => {}} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.activePeriod,
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period && styles.activePeriodText,
                ]}
              >
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Metric Selector */}
        <View style={styles.metricSelector}>
          {metrics.map((metric) => (
            <TouchableOpacity
              key={metric}
              style={[
                styles.metricButton,
                selectedMetric === metric && styles.activeMetric,
              ]}
              onPress={() => setSelectedMetric(metric)}
            >
              <Text
                style={[
                  styles.metricText,
                  selectedMetric === metric && styles.activeMetricText,
                ]}
              >
                {metric.charAt(0).toUpperCase() + metric.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          {selectedMetric === 'performance' && renderPerformanceMetrics()}
          {selectedMetric === 'allocation' && renderAllocationChart()}
          {selectedMetric === 'risk' && renderRiskMetrics()}
          {selectedMetric === 'insights' && renderInsights()}
        </ScrollView>

        {/* Decorative Elements */}
        <View style={styles.decoration}>
          <View style={styles.circle1} />
          <View style={styles.circle2} />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  activePeriod: {
    backgroundColor: 'rgba(102, 126, 234, 0.3)',
  },
  periodText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activePeriodText: {
    color: '#ffffff',
  },
  metricSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  metricButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeMetric: {
    backgroundColor: 'rgba(102, 126, 234, 0.3)',
  },
  metricText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activeMetricText: {
    color: '#ffffff',
  },
  body: {
    flex: 1,
    padding: 20,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  metricLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  allocationContainer: {
    gap: 16,
  },
  allocationItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  allocationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  assetName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  assetPercentage: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
  },
  allocationBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  allocationFill: {
    height: '100%',
    backgroundColor: '#667eea',
    borderRadius: 4,
  },
  allocationDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  assetValue: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  assetChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  riskContainer: {
    gap: 12,
  },
  riskItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  riskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  riskMetric: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  riskStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  riskStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  riskValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  insightsContainer: {
    gap: 12,
  },
  insightItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  insightIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  insightDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 16,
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
    top: -30,
    right: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
  },
  circle2: {
    position: 'absolute',
    bottom: -40,
    left: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(240, 147, 251, 0.08)',
  },
});

export default PortfolioAnalytics; 