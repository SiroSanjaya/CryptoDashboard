import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PortfolioData, formatCurrency, formatPercentage } from '../utils/mockData';

const { width } = Dimensions.get('window');

interface CollapsiblePortfolioProps {
  portfolio: PortfolioData;
  onViewDetails?: () => void;
  onViewAllHoldings?: () => void;
}

const CollapsiblePortfolio: React.FC<CollapsiblePortfolioProps> = ({
  portfolio,
  onViewDetails,
  onViewAllHoldings,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const animatedHeight = useRef(new Animated.Value(1)).current;
  const animatedOpacity = useRef(new Animated.Value(1)).current;

  const isPositive = portfolio.totalChangePercent >= 0;
  const performanceColor = isPositive ? '#00d4aa' : '#ff6b6b';

  const toggleCollapse = () => {
    const toValue = isCollapsed ? 1 : 0;
    
    Animated.parallel([
      Animated.timing(animatedHeight, {
        toValue,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(animatedOpacity, {
        toValue,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();

    setIsCollapsed(!isCollapsed);
  };

  const hidePortfolio = () => {
    Animated.timing(animatedOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start(() => {
      setIsVisible(false);
    });
  };

  const showPortfolio = () => {
    setIsVisible(true);
    Animated.timing(animatedOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  if (!isVisible) {
    return (
      <View style={styles.hiddenContainer}>
        <Text style={styles.hiddenText}>Portfolio Hidden</Text>
        <TouchableOpacity style={styles.showButton} onPress={showPortfolio}>
          <Text style={styles.showButtonText}>Show Portfolio</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Animated.View 
      style={[
        styles.container,
        {
          opacity: animatedOpacity,
          maxHeight: animatedHeight.interpolate({
            inputRange: [0, 1],
            outputRange: [80, 500],
          }),
        }
      ]}
    >
      {/* Portfolio Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerTitle}>Portfolio</Text>
              <Text style={styles.headerValue}>{formatCurrency(portfolio.totalValue)}</Text>
              <View style={styles.headerChange}>
                <Text style={[styles.headerChangeText, { color: performanceColor }]}>
                  {isPositive ? '+' : ''}{formatPercentage(portfolio.totalChangePercent)}
                </Text>
                <Text style={styles.headerChangeLabel}>24h</Text>
              </View>
            </View>
            <View style={styles.headerRight}>
              <View style={styles.headerStats}>
                <Text style={styles.headerStatLabel}>Invested</Text>
                <Text style={styles.headerStatValue}>{formatCurrency(portfolio.totalInvested)}</Text>
              </View>
              <View style={styles.headerStats}>
                <Text style={styles.headerStatLabel}>Profit</Text>
                <Text style={[styles.headerStatValue, { color: performanceColor }]}>
                  {formatCurrency(portfolio.totalProfit)}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Portfolio Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={toggleCollapse}>
          <Text style={styles.controlIcon}>{isCollapsed ? '📈' : '📉'}</Text>
          <Text style={styles.controlText}>{isCollapsed ? 'Expand' : 'Collapse'}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton} onPress={onViewDetails}>
          <Text style={styles.controlIcon}>📊</Text>
          <Text style={styles.controlText}>Details</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton} onPress={hidePortfolio}>
          <Text style={styles.controlIcon}>👁️</Text>
          <Text style={styles.controlText}>Hide</Text>
        </TouchableOpacity>
      </View>

      {/* Portfolio Content */}
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: animatedOpacity,
            height: animatedHeight.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 400],
            }),
          }
        ]}
      >
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          style={styles.contentGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Holdings Section */}
          <View style={styles.holdingsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Holdings</Text>
              <TouchableOpacity onPress={onViewAllHoldings}>
                <Text style={styles.viewAllText}>View All ({portfolio.holdings.length})</Text>
              </TouchableOpacity>
            </View>

            {portfolio.holdings.map((holding, index) => {
              const mockValue = holding.price * (0.1 + index * 0.05);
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

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💰</Text>
              <Text style={styles.actionText}>Buy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💸</Text>
              <Text style={styles.actionText}>Sell</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📈</Text>
              <Text style={styles.actionText}>Trade</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionText}>Analytics</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  header: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  headerGradient: {
    padding: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    marginBottom: 8,
  },
  headerValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  headerChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerChangeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  headerChangeLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: 12,
  },
  headerStats: {
    alignItems: 'flex-end',
  },
  headerStatLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 2,
  },
  headerStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  controlButton: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  controlIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  controlText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  content: {
    overflow: 'hidden',
  },
  contentGradient: {
    padding: 20,
  },
  holdingsSection: {
    marginBottom: 20,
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
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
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
    fontWeight: '500',
  },
  hiddenContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  hiddenText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 12,
  },
  showButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  showButtonText: {
    fontSize: 14,
    color: '#f7931a',
    fontWeight: '600',
  },
});

export default CollapsiblePortfolio; 