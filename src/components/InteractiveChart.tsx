import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface InteractiveChartProps {
  data: number[];
  labels: string[];
  isPositive: boolean;
  onTimeframeChange?: (timeframe: string) => void;
}

const { width } = Dimensions.get('window');

const InteractiveChart: React.FC<InteractiveChartProps> = ({
  data,
  labels,
  isPositive,
  onTimeframeChange,
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);
  const animatedValue = new Animated.Value(0);

  const timeframes = ['1H', '1D', '1W', '1M', '3M', '1Y'];

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [data]);

  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue;

  const getPointY = (value: number) => {
    return ((value - minValue) / range) * 150;
  };

  const getPointX = (index: number) => {
    return (index / (data.length - 1)) * (width - 80);
  };

  const handleTimeframePress = (timeframe: string) => {
    setSelectedTimeframe(timeframe);
    onTimeframeChange?.(timeframe);
  };

  const handlePointPress = (index: number) => {
    setSelectedPoint(selectedPoint === index ? null : index);
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={isPositive ? ['rgba(34, 197, 94, 0.1)', 'rgba(34, 197, 94, 0.05)'] : ['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.05)']}
        style={styles.chartContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Price Chart</Text>
          <View style={styles.timeframeContainer}>
            {timeframes.map((timeframe) => (
              <TouchableOpacity
                key={timeframe}
                style={[
                  styles.timeframeButton,
                  selectedTimeframe === timeframe && styles.activeTimeframe,
                ]}
                onPress={() => handleTimeframePress(timeframe)}
              >
                <Text
                  style={[
                    styles.timeframeText,
                    selectedTimeframe === timeframe && styles.activeTimeframeText,
                  ]}
                >
                  {timeframe}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Chart Area */}
        <View style={styles.chartArea}>
          {/* Price Labels */}
          <View style={styles.priceLabels}>
            <Text style={styles.priceLabel}>{formatPrice(maxValue)}</Text>
            <Text style={styles.priceLabel}>{formatPrice((maxValue + minValue) / 2)}</Text>
            <Text style={styles.priceLabel}>{formatPrice(minValue)}</Text>
          </View>

          {/* Chart Lines */}
          <View style={styles.chartLines}>
            {/* Grid Lines */}
            <View style={styles.gridLine} />
            <View style={styles.gridLine} />
            <View style={styles.gridLine} />

            {/* Chart Path */}
            <View style={styles.chartPath}>
              {data.map((value, index) => {
                const x = getPointX(index);
                const y = 150 - getPointY(value);
                const isSelected = selectedPoint === index;

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dataPoint,
                      {
                        left: x,
                        top: y,
                      },
                      isSelected && styles.selectedPoint,
                    ]}
                    onPress={() => handlePointPress(index)}
                  >
                    <View
                      style={[
                        styles.pointIndicator,
                        isPositive ? styles.positivePoint : styles.negativePoint,
                      ]}
                    />
                    {isSelected && (
                      <View style={styles.tooltip}>
                        <Text style={styles.tooltipPrice}>{formatPrice(value)}</Text>
                        <Text style={styles.tooltipTime}>{labels[index]}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}

              {/* Connection Lines */}
              {data.map((value, index) => {
                if (index === data.length - 1) return null;
                
                const x1 = getPointX(index);
                const y1 = 150 - getPointY(value);
                const x2 = getPointX(index + 1);
                const y2 = 150 - getPointY(data[index + 1]);

                return (
                  <View
                    key={`line-${index}`}
                    style={[
                      styles.connectionLine,
                      {
                        left: x1,
                        top: y1,
                        width: Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)),
                        transform: [
                          {
                            rotate: `${Math.atan2(y2 - y1, x2 - x1)}rad`,
                          },
                        ],
                      },
                      isPositive ? styles.positiveLine : styles.negativeLine,
                    ]}
                  />
                );
              })}
            </View>
          </View>
        </View>

        {/* Chart Info */}
        <View style={styles.chartInfo}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Current</Text>
            <Text style={[styles.infoValue, isPositive ? styles.positiveText : styles.negativeText]}>
              {formatPrice(data[data.length - 1])}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Change</Text>
            <Text style={[styles.infoValue, isPositive ? styles.positiveText : styles.negativeText]}>
              {isPositive ? '+' : ''}{((data[data.length - 1] - data[0]) / data[0] * 100).toFixed(2)}%
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>High</Text>
            <Text style={styles.infoValue}>{formatPrice(maxValue)}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Low</Text>
            <Text style={styles.infoValue}>{formatPrice(minValue)}</Text>
          </View>
        </View>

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
    margin: 16,
  },
  chartContainer: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  timeframeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  timeframeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeTimeframe: {
    backgroundColor: 'rgba(102, 126, 234, 0.3)',
  },
  timeframeText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activeTimeframeText: {
    color: '#ffffff',
  },
  chartArea: {
    flexDirection: 'row',
    height: 200,
  },
  priceLabels: {
    width: 60,
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  priceLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  chartLines: {
    flex: 1,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  chartPath: {
    flex: 1,
    position: 'relative',
  },
  dataPoint: {
    position: 'absolute',
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pointIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  positivePoint: {
    backgroundColor: '#22c55e',
  },
  negativePoint: {
    backgroundColor: '#ef4444',
  },
  selectedPoint: {
    width: 30,
    height: 30,
  },
  connectionLine: {
    position: 'absolute',
    height: 2,
  },
  positiveLine: {
    backgroundColor: '#22c55e',
  },
  negativeLine: {
    backgroundColor: '#ef4444',
  },
  tooltip: {
    position: 'absolute',
    bottom: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    padding: 8,
    borderRadius: 6,
    minWidth: 80,
    alignItems: 'center',
  },
  tooltipPrice: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  tooltipTime: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  chartInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  positiveText: {
    color: '#22c55e',
  },
  negativeText: {
    color: '#ef4444',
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
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
  },
  circle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(240, 147, 251, 0.08)',
  },
});

export default InteractiveChart; 