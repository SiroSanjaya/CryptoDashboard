import React, { useState, useRef, useEffect } from 'react';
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

const { width, height } = Dimensions.get('window');

interface TradingViewChartProps {
  data: any[];
  symbol: string;
  onTimeframeChange?: (timeframe: string) => void;
  onIndicatorToggle?: (indicator: string) => void;
}

interface CandlestickData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

const TradingViewChart: React.FC<TradingViewChartProps> = ({
  data,
  symbol,
  onTimeframeChange,
  onIndicatorToggle,
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([]);
  const [isChartVisible, setIsChartVisible] = useState(true);
  const [currentPrice, setCurrentPrice] = useState(43250.67);
  const [priceChange, setPriceChange] = useState(2.98);

  // Generate more realistic candlestick data
  const generateCandlestickData = (): CandlestickData[] => {
    const data: CandlestickData[] = [];
    let basePrice = 43000;
    
    for (let i = 0; i < 24; i++) {
      const volatility = 0.012; // 1.2% volatility
      const change = (Math.random() - 0.5) * volatility;
      basePrice *= (1 + change);
      
      const open = basePrice;
      const close = basePrice * (1 + (Math.random() - 0.5) * 0.006);
      const high = Math.max(open, close) * (1 + Math.random() * 0.002);
      const low = Math.min(open, close) * (1 - Math.random() * 0.002);
      const volume = Math.random() * 600 + 200;
      
      data.push({
        time: Date.now() - (24 - i) * 24 * 60 * 60 * 1000,
        open,
        high,
        low,
        close,
        volume,
      });
    }
    
    return data;
  };

  const candlestickData = generateCandlestickData();
  const maxPrice = Math.max(...candlestickData.map(d => d.high));
  const minPrice = Math.min(...candlestickData.map(d => d.low));
  const priceRange = maxPrice - minPrice;
  const maxVolume = Math.max(...candlestickData.map(d => d.volume));

  const timeframes = [
    { key: '1m', label: '1m' },
    { key: '5m', label: '5m' },
    { key: '15m', label: '15m' },
    { key: '1H', label: '1H' },
    { key: '4H', label: '4H' },
    { key: '1D', label: '1D' },
    { key: '1W', label: '1W' },
  ];

  const indicators = [
    { key: 'MA', label: 'MA', icon: '📈' },
    { key: 'RSI', label: 'RSI', icon: '📊' },
    { key: 'MACD', label: 'MACD', icon: '📉' },
    { key: 'BB', label: 'BB', icon: '📋' },
    { key: 'VOL', label: 'VOL', icon: '📈' },
  ];

  const handleTimeframeChange = (timeframe: string) => {
    setSelectedTimeframe(timeframe);
    onTimeframeChange?.(timeframe);
  };

  const handleIndicatorToggle = (indicator: string) => {
    const newIndicators = selectedIndicators.includes(indicator)
      ? selectedIndicators.filter(i => i !== indicator)
      : [...selectedIndicators, indicator];
    
    setSelectedIndicators(newIndicators);
    onIndicatorToggle?.(indicator);
  };

  const renderPriceScale = () => {
    const scalePoints = 8;
    const points = [];
    
    for (let i = 0; i <= scalePoints; i++) {
      const price = maxPrice - (priceRange * i / scalePoints);
      points.push(price);
    }
    
    return (
      <View style={styles.priceScale}>
        {points.map((price, index) => (
          <View key={index} style={styles.priceScaleItem}>
            <Text style={styles.priceScaleText}>${price.toFixed(2)}</Text>
            <View style={styles.priceScaleLine} />
          </View>
        ))}
      </View>
    );
  };

  const renderCandlestick = (data: CandlestickData, index: number) => {
    const isGreen = data.close >= data.open;
    const bodyHeight = Math.abs(data.close - data.open) / priceRange * 200;
    const bodyTop = (maxPrice - Math.max(data.open, data.close)) / priceRange * 200;
    const wickTop = (maxPrice - data.high) / priceRange * 200;
    const wickBottom = (maxPrice - data.low) / priceRange * 200;
    
    return (
      <View key={index} style={styles.candlestickContainer}>
        {/* Wick */}
        <View style={[styles.candlestickWick, { 
          top: wickTop,
          height: wickBottom - wickTop,
        }]} />
        
        {/* Body */}
        <View style={[styles.candlestickBody, {
          top: bodyTop,
          height: Math.max(bodyHeight, 1),
          backgroundColor: isGreen ? '#00d4aa' : '#ff6b6b',
          borderColor: isGreen ? '#00d4aa' : '#ff6b6b',
        }]} />
      </View>
    );
  };

  const renderVolumeBar = (data: CandlestickData, index: number) => {
    const volumeHeight = (data.volume / maxVolume) * 60;
    const isGreen = data.close >= data.open;
    
    return (
      <View key={index} style={[styles.volumeBar, {
        height: volumeHeight,
        backgroundColor: isGreen ? 'rgba(0, 212, 170, 0.4)' : 'rgba(255, 107, 107, 0.4)',
      }]} />
    );
  };

  const renderChartArea = () => {
    if (!isChartVisible) {
      return (
        <View style={styles.hiddenChart}>
          <Text style={styles.hiddenText}>Chart Hidden</Text>
          <TouchableOpacity 
            style={styles.showChartButton}
            onPress={() => setIsChartVisible(true)}
          >
            <Text style={styles.showChartText}>Show Chart</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.chartContainer}>
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          style={styles.chartGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Chart Header */}
          <View style={styles.chartHeader}>
            <View style={styles.symbolInfo}>
              <Text style={styles.symbolText}>{symbol}/USD</Text>
              <Text style={styles.priceText}>${currentPrice.toFixed(2)}</Text>
              <Text style={[styles.changeText, { color: priceChange >= 0 ? '#00d4aa' : '#ff6b6b' }]}>
                {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
              </Text>
            </View>
            <View style={styles.chartControls}>
              <TouchableOpacity style={styles.chartButton}>
                <Text style={styles.chartButtonText}>⚙️</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.chartButton}
                onPress={() => setIsChartVisible(false)}
              >
                <Text style={styles.chartButtonText}>👁️</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Chart Canvas */}
          <View style={styles.chartCanvas}>
            {/* Price Scale */}
            {renderPriceScale()}
            
            {/* Main Chart Area */}
            <View style={styles.mainChartArea}>
              {/* Grid Lines */}
              <View style={styles.gridContainer}>
                {[...Array(8)].map((_, i) => (
                  <View key={i} style={[styles.gridLine, { top: `${i * 12.5}%` }]} />
                ))}
              </View>
              
              {/* Candlesticks */}
              <View style={styles.candlesticksContainer}>
                {candlestickData.map((data, index) => renderCandlestick(data, index))}
              </View>
              
              {/* Moving Average Lines */}
              {selectedIndicators.includes('MA') && (
                <View style={styles.maLine}>
                  <View style={styles.maLinePath} />
                </View>
              )}
            </View>

            {/* Volume Chart */}
            <View style={styles.volumeChart}>
              <Text style={styles.volumeLabel}>Volume</Text>
              <View style={styles.volumeBars}>
                {candlestickData.map((data, index) => renderVolumeBar(data, index))}
              </View>
            </View>

            {/* Time Scale */}
            <View style={styles.timeScale}>
              {candlestickData.filter((_, i) => i % 4 === 0).map((data, index) => (
                <Text key={index} style={styles.timeScaleText}>
                  {new Date(data.time).toLocaleDateString()}
                </Text>
              ))}
            </View>
          </View>

          {/* Chart Footer */}
          <View style={styles.chartFooter}>
            <Text style={styles.chartInfo}>Last updated: 2 minutes ago</Text>
            <View style={styles.chartStats}>
              <Text style={styles.chartStat}>H: ${maxPrice.toFixed(2)}</Text>
              <Text style={styles.chartStat}>L: ${minPrice.toFixed(2)}</Text>
              <Text style={styles.chartStat}>Vol: {(maxVolume / 1000).toFixed(1)}K</Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Toolbar */}
      <View style={styles.toolbar}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.timeframeContainer}
        >
          {timeframes.map((timeframe) => (
            <TouchableOpacity
              key={timeframe.key}
              style={[
                styles.timeframeButton,
                selectedTimeframe === timeframe.key && styles.activeTimeframeButton
              ]}
              onPress={() => handleTimeframeChange(timeframe.key)}
            >
              <Text style={[
                styles.timeframeText,
                selectedTimeframe === timeframe.key && styles.activeTimeframeText
              ]}>
                {timeframe.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.indicatorContainer}
        >
          {indicators.map((indicator) => (
            <TouchableOpacity
              key={indicator.key}
              style={[
                styles.indicatorButton,
                selectedIndicators.includes(indicator.key) && styles.activeIndicatorButton
              ]}
              onPress={() => handleIndicatorToggle(indicator.key)}
            >
              <Text style={styles.indicatorIcon}>{indicator.icon}</Text>
              <Text style={[
                styles.indicatorText,
                selectedIndicators.includes(indicator.key) && styles.activeIndicatorText
              ]}>
                {indicator.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Chart Area */}
      {renderChartArea()}

      {/* Trading Tools */}
      <View style={styles.tradingTools}>
        <TouchableOpacity style={styles.toolButton}>
          <Text style={styles.toolIcon}>📏</Text>
          <Text style={styles.toolText}>Measure</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Text style={styles.toolIcon}>✏️</Text>
          <Text style={styles.toolText}>Draw</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Text style={styles.toolIcon}>📊</Text>
          <Text style={styles.toolText}>Analysis</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolButton}>
          <Text style={styles.toolIcon}>⚙️</Text>
          <Text style={styles.toolText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0a0a0a',
    borderRadius: 16,
    overflow: 'hidden',
    marginHorizontal: 16,
    marginVertical: 8,
  },
  toolbar: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  timeframeContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  timeframeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeTimeframeButton: {
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  timeframeText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activeTimeframeText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  indicatorContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 8,
  },
  indicatorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 4,
  },
  activeIndicatorButton: {
    backgroundColor: 'rgba(0, 212, 170, 0.2)',
    borderColor: 'rgba(0, 212, 170, 0.5)',
  },
  indicatorIcon: {
    fontSize: 12,
  },
  indicatorText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  activeIndicatorText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  chartContainer: {
    height: 500,
  },
  chartGradient: {
    flex: 1,
    padding: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  symbolInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  symbolText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  priceText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#ffffff',
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  chartControls: {
    flexDirection: 'row',
    gap: 8,
  },
  chartButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  chartButtonText: {
    fontSize: 16,
  },
  chartCanvas: {
    flex: 1,
    position: 'relative',
  },
  priceScale: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 120,
    width: 80,
    zIndex: 10,
  },
  priceScaleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 25,
  },
  priceScaleText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    width: 70,
  },
  priceScaleLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  mainChartArea: {
    position: 'absolute',
    left: 80,
    right: 0,
    top: 0,
    bottom: 160,
  },
  gridContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  candlesticksContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  candlestickContainer: {
    position: 'relative',
    width: 10,
    height: 200,
  },
  candlestickWick: {
    position: 'absolute',
    left: 4.5,
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  candlestickBody: {
    position: 'absolute',
    left: 0,
    width: 10,
    borderRadius: 1,
    borderWidth: 1,
  },
  maLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  maLinePath: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(247, 147, 26, 0.8)',
    borderRadius: 1,
  },
  volumeChart: {
    position: 'absolute',
    left: 80,
    right: 0,
    bottom: 50,
    height: 80,
  },
  volumeLabel: {
    position: 'absolute',
    left: 0,
    top: 0,
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  volumeBars: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  volumeBar: {
    width: 8,
    borderRadius: 1,
  },
  timeScale: {
    position: 'absolute',
    left: 80,
    right: 0,
    bottom: 0,
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  timeScaleText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  chartFooter: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chartInfo: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  chartStats: {
    flexDirection: 'row',
    gap: 12,
  },
  chartStat: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  hiddenChart: {
    height: 500,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  hiddenText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 16,
  },
  showChartButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  showChartText: {
    fontSize: 14,
    color: '#f7931a',
    fontWeight: '600',
  },
  tradingTools: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  toolButton: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  toolIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  toolText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
  },
});

export default TradingViewChart; 