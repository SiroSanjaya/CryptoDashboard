import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ChartData, formatCurrency } from '../utils/mockData';

interface PriceChartProps {
  data: ChartData[];
  isPositive: boolean;
}

const { width } = Dimensions.get('window');
const chartHeight = 120;

const PriceChart: React.FC<PriceChartProps> = ({ data, isPositive }) => {
  if (!data || data.length === 0) return null;

  const prices = data.map(d => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;

  const getGradientColors = () => {
    if (isPositive) {
      return ['rgba(34, 197, 94, 0.3)', 'rgba(34, 197, 94, 0.1)', 'transparent'];
    } else {
      return ['rgba(239, 68, 68, 0.3)', 'rgba(239, 68, 68, 0.1)', 'transparent'];
    }
  };

  const getLineColor = () => {
    return isPositive ? '#22c55e' : '#ef4444';
  };

  const renderChartPath = () => {
    const points = data.map((point, index) => {
      const x = (index / (data.length - 1)) * (width - 40);
      const y = chartHeight - ((point.price - minPrice) / priceRange) * chartHeight;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return points;
  };

  const renderAreaPath = () => {
    const points = data.map((point, index) => {
      const x = (index / (data.length - 1)) * (width - 40);
      const y = chartHeight - ((point.price - minPrice) / priceRange) * chartHeight;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    // Close the path
    const lastX = (width - 40);
    const firstX = 0;
    return `${points} L ${lastX} ${chartHeight} L ${firstX} ${chartHeight} Z`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.price}>{formatCurrency(data[data.length - 1].price)}</Text>
        <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
          {isPositive ? '+' : ''}{((data[data.length - 1].price - data[0].price) / data[0].price * 100).toFixed(2)}%
        </Text>
      </View>

      <View style={styles.chartContainer}>
        <LinearGradient
          colors={getGradientColors()}
          style={styles.gradientArea}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <View style={styles.chartLine} />
        </LinearGradient>

        {/* Chart dots */}
        {data.map((point, index) => {
          const x = (index / (data.length - 1)) * (width - 40);
          const y = chartHeight - ((point.price - minPrice) / priceRange) * chartHeight;
          
          return (
            <View
              key={index}
              style={[
                styles.chartDot,
                {
                  left: x - 3,
                  top: y - 3,
                  backgroundColor: getLineColor(),
                }
              ]}
            />
          );
        })}
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>24h High</Text>
          <Text style={styles.statValue}>{formatCurrency(maxPrice)}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>24h Low</Text>
          <Text style={styles.statValue}>{formatCurrency(minPrice)}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Volume</Text>
          <Text style={styles.statValue}>${(data[data.length - 1].volume / 1e9).toFixed(2)}B</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  change: {
    fontSize: 16,
    fontWeight: '600',
  },
  positive: {
    color: '#22c55e',
  },
  negative: {
    color: '#ef4444',
  },
  chartContainer: {
    height: chartHeight,
    position: 'relative',
    marginBottom: 16,
  },
  gradientArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 8,
  },
  chartLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
  },
  chartDot: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
});

export default PriceChart; 