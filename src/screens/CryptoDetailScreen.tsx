import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Linking,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CryptoLogo from '../components/CryptoLogo';
import { CryptoData, formatCurrency, formatNumber, formatPercentage } from '../utils/mockData';

interface CryptoDetailScreenProps {
  crypto: CryptoData;
  onBack: () => void;
}

const { width } = Dimensions.get('window');

const CryptoDetailScreen: React.FC<CryptoDetailScreenProps> = ({ crypto, onBack }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1H' | '4H' | '1D' | '1W' | '1M'>('1D');
  const isPositive = crypto.changePercent24h >= 0;

  const timeframes = [
    { key: '1H', label: '1H' },
    { key: '4H', label: '4H' },
    { key: '1D', label: '1D' },
    { key: '1W', label: '1W' },
    { key: '1M', label: '1M' },
  ];

  // Generate better candlestick chart data
  const getCandlestickData = () => {
    const basePrice = crypto.price;
    const dataPoints = [];
    
    for (let i = 0; i < 15; i++) {
      const open = basePrice * (1 + (Math.random() - 0.5) * 0.08);
      const close = open * (1 + (Math.random() - 0.5) * 0.06);
      const high = Math.max(open, close) * (1 + Math.random() * 0.03);
      const low = Math.min(open, close) * (1 - Math.random() * 0.03);
      
      dataPoints.push({
        open,
        high,
        low,
        close,
        volume: Math.random() * 1000000,
      });
    }
    
    return dataPoints;
  };

  const candlestickData = getCandlestickData();

  const handleWebsitePress = () => {
    const websiteUrl = `https://${crypto.symbol.toLowerCase()}.org`;
    Linking.openURL(websiteUrl);
  };

  const handleWhitepaperPress = () => {
    const whitepaperUrl = `https://${crypto.symbol.toLowerCase()}.org/whitepaper.pdf`;
    Linking.openURL(whitepaperUrl);
  };

  const handleNewsPress = (newsTitle: string) => {
    Alert.alert(
      'Read Full Article',
      `Would you like to read the full article: "${newsTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Read Article', onPress: () => {
          // Mock news URL
          const newsUrl = `https://cryptonews.com/article/${crypto.symbol.toLowerCase()}-latest`;
          Linking.openURL(newsUrl);
        }}
      ]
    );
  };

  const handleBuyPress = () => {
    Alert.alert(
      'Buy Crypto',
      `Buy ${crypto.symbol} at ${formatCurrency(crypto.price)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Buy Now', onPress: () => {
          Alert.alert('Success', `Order to buy ${crypto.symbol} has been placed!`);
        }}
      ]
    );
  };

  const handleSellPress = () => {
    Alert.alert(
      'Sell Crypto',
      `Sell ${crypto.symbol} at ${formatCurrency(crypto.price)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sell Now', onPress: () => {
          Alert.alert('Success', `Order to sell ${crypto.symbol} has been placed!`);
        }}
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e', '#16213e']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.cryptoInfo}>
            <CryptoLogo symbol={crypto.symbol} name={crypto.name} size={40} />
            <View style={styles.nameContainer}>
              <Text style={styles.cryptoName}>{crypto.name}</Text>
              <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
            </View>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>{formatCurrency(crypto.price)}</Text>
            <View style={[styles.changeContainer, isPositive ? styles.positive : styles.negative]}>
              <Text style={[styles.changeText, isPositive ? styles.positiveText : styles.negativeText]}>
                {formatPercentage(crypto.changePercent24h)}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Price Chart */}
      <View style={styles.chartSection}>
        <View style={styles.timeframeContainer}>
          {timeframes.map((timeframe) => (
            <TouchableOpacity
              key={timeframe.key}
              style={[
                styles.timeframeButton,
                selectedTimeframe === timeframe.key && styles.activeTimeframe
              ]}
              onPress={() => setSelectedTimeframe(timeframe.key as any)}
            >
              <Text style={[
                styles.timeframeText,
                selectedTimeframe === timeframe.key && styles.activeTimeframeText
              ]}>
                {timeframe.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.chartContainer}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Price Chart</Text>
            <Text style={styles.chartSubtitle}>{selectedTimeframe} timeframe</Text>
          </View>
          
          {/* Improved Candlestick Chart */}
          <View style={styles.chartVisualization}>
            {candlestickData.map((candle, index) => {
              const isGreen = candle.close >= candle.open;
              const maxPrice = Math.max(...candlestickData.map(c => c.high));
              const minPrice = Math.min(...candlestickData.map(c => c.low));
              const priceRange = maxPrice - minPrice;
              
              const bodyHeight = Math.abs(candle.close - candle.open) / priceRange * 120;
              const bodyTop = (maxPrice - Math.max(candle.open, candle.close)) / priceRange * 120;
              const highY = (maxPrice - candle.high) / priceRange * 120;
              const lowY = (maxPrice - candle.low) / priceRange * 120;
              
              return (
                <View key={index} style={styles.candlestickContainer}>
                  {/* High-Low wick */}
                  <View style={[
                    styles.candlestickWick,
                    {
                      height: lowY - highY,
                      backgroundColor: isGreen ? '#22c55e' : '#ef4444',
                      top: highY,
                    }
                  ]} />
                  
                  {/* Body */}
                  <View style={[
                    styles.candlestickBody,
                    {
                      height: Math.max(bodyHeight, 3),
                      backgroundColor: isGreen ? '#22c55e' : '#ef4444',
                      top: bodyTop,
                    }
                  ]} />
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* 24h Stats */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>24h Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>24h High</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.high24h)}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>24h Low</Text>
            <Text style={styles.statValue}>{formatCurrency(crypto.low24h)}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Volume 24h</Text>
            <Text style={styles.statValue}>${formatNumber(crypto.volume24h)}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Market Cap</Text>
            <Text style={styles.statValue}>${formatNumber(crypto.marketCap)}</Text>
          </View>
        </View>
      </View>

      {/* Supply Information */}
      <View style={styles.supplySection}>
        <Text style={styles.sectionTitle}>Supply Information</Text>
        <View style={styles.supplyContainer}>
          <View style={styles.supplyItem}>
            <Text style={styles.supplyLabel}>Circulating Supply</Text>
            <Text style={styles.supplyValue}>{formatNumber(crypto.circulatingSupply)} {crypto.symbol}</Text>
          </View>
          <View style={styles.supplyItem}>
            <Text style={styles.supplyLabel}>Total Supply</Text>
            <Text style={styles.supplyValue}>{formatNumber(crypto.totalSupply)} {crypto.symbol}</Text>
          </View>
          <View style={styles.supplyItem}>
            <Text style={styles.supplyLabel}>Market Rank</Text>
            <Text style={styles.supplyValue}>#{crypto.rank}</Text>
          </View>
        </View>
      </View>

      {/* News & Information */}
      <View style={styles.newsSection}>
        <Text style={styles.sectionTitle}>News & Information</Text>
        
        {/* Latest News */}
        <View style={styles.newsContainer}>
          <Text style={styles.newsTitle}>Latest News</Text>
          <TouchableOpacity 
            style={styles.newsItem}
            onPress={() => handleNewsPress(`${crypto.name} Surges Past Key Resistance Level`)}
          >
            <Text style={styles.newsIcon}>📰</Text>
            <View style={styles.newsContent}>
              <Text style={styles.newsHeadline}>{crypto.name} Surges Past Key Resistance Level</Text>
              <Text style={styles.newsSummary}>Technical analysis shows strong momentum as {crypto.symbol} breaks through major resistance at ${formatCurrency(crypto.price * 0.95)}</Text>
              <Text style={styles.newsTime}>2 hours ago • CryptoNews</Text>
            </View>
            <Text style={styles.newsArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.newsItem}
            onPress={() => handleNewsPress(`Institutional Adoption of ${crypto.name} Accelerates`)}
          >
            <Text style={styles.newsIcon}>📈</Text>
            <View style={styles.newsContent}>
              <Text style={styles.newsHeadline}>Institutional Adoption of {crypto.name} Accelerates</Text>
              <Text style={styles.newsSummary}>Major financial institutions are increasingly adding {crypto.symbol} to their portfolios, driving demand</Text>
              <Text style={styles.newsTime}>5 hours ago • FinanceTimes</Text>
            </View>
            <Text style={styles.newsArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Links */}
        <View style={styles.linksContainer}>
          <Text style={styles.linksTitle}>Official Links</Text>
          <TouchableOpacity style={styles.linkItem} onPress={handleWebsitePress}>
            <Text style={styles.linkIcon}>🌐</Text>
            <View style={styles.linkContent}>
              <Text style={styles.linkLabel}>Official Website</Text>
              <Text style={styles.linkUrl}>{crypto.symbol.toLowerCase()}.org</Text>
            </View>
            <Text style={styles.linkArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.linkItem} onPress={handleWhitepaperPress}>
            <Text style={styles.linkIcon}>📄</Text>
            <View style={styles.linkContent}>
              <Text style={styles.linkLabel}>Whitepaper</Text>
              <Text style={styles.linkUrl}>Technical documentation</Text>
            </View>
            <Text style={styles.linkArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Trading Actions */}
      <View style={styles.actionsSection}>
        <Text style={styles.sectionTitle}>Trading Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.actionButton, styles.buyButton]} onPress={handleBuyPress}>
            <Text style={styles.actionButtonText}>Buy {crypto.symbol}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.sellButton]} onPress={handleSellPress}>
            <Text style={styles.actionButtonText}>Sell {crypto.symbol}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.additionalActions}>
          <TouchableOpacity style={styles.alertButton}>
            <Text style={styles.alertButtonText}>🔔 Set Price Alert</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Additional Info */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>About {crypto.name}</Text>
        <Text style={styles.infoText}>
          {crypto.name} ({crypto.symbol}) is a cryptocurrency that operates on blockchain technology. 
          It has a current market capitalization of ${formatNumber(crypto.marketCap)} and a 24-hour 
          trading volume of ${formatNumber(crypto.volume24h)}. The project focuses on providing 
          decentralized solutions and has gained significant adoption in the crypto ecosystem.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#ffffff',
  },
  cryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 15,
  },
  nameContainer: {
    marginLeft: 15,
  },
  cryptoName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  cryptoSymbol: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  changeContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    minWidth: 80,
    alignItems: 'center',
  },
  positive: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  negative: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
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
  chartSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  timeframeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 4,
  },
  timeframeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTimeframe: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  timeframeText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  activeTimeframeText: {
    color: '#ffffff',
  },
  chartContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  chartHeader: {
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  chartSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  chartVisualization: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 140,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  candlestickContainer: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
    height: 120,
  },
  candlestickWick: {
    width: 1,
    position: 'absolute',
  },
  candlestickBody: {
    width: 8,
    position: 'absolute',
    borderRadius: 2,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '47%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  supplySection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  supplyContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  supplyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  supplyLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  supplyValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  newsSection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  newsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    marginBottom: 20,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  newsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  newsIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  newsContent: {
    flex: 1,
  },
  newsHeadline: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  newsSummary: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 16,
    marginBottom: 4,
  },
  newsTime: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  newsArrow: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  linksContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  linksTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  linkIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  linkContent: {
    flex: 1,
  },
  linkLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  linkUrl: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  linkArrow: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  actionsSection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buyButton: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  sellButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  additionalActions: {
    marginTop: 12,
  },
  alertButton: {
    backgroundColor: 'rgba(255, 193, 7, 0.2)',
    borderWidth: 1,
    borderColor: '#ffc107',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  alertButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffc107',
  },
  infoSection: {
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
});

export default CryptoDetailScreen; 