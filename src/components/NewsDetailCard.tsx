import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NewsData } from '../utils/mockData';

interface NewsDetailCardProps {
  news: NewsData;
  onClose: () => void;
}

const NewsDetailCard: React.FC<NewsDetailCardProps> = ({ news, onClose }) => {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return '#22c55e';
      case 'negative':
        return '#ef4444';
      default:
        return '#9ca3af';
    }
  };

  const getSentimentBackground = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'rgba(34, 197, 94, 0.2)';
      case 'negative':
        return 'rgba(239, 68, 68, 0.2)';
      default:
        return 'rgba(156, 163, 175, 0.2)';
    }
  };

  return (
    <View style={styles.container}>
      {/* Close Button - Fixed Position */}
      <TouchableOpacity onPress={onClose} style={styles.closeButton}>
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <LinearGradient
            colors={['rgba(15, 15, 35, 0.8)', 'rgba(26, 26, 46, 0.8)']}
            style={styles.imageOverlay}
          >
            <Text style={styles.imagePlaceholder}>📰</Text>
          </LinearGradient>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Sentiment */}
          <View style={styles.header}>
            <Text style={styles.title}>{news.title}</Text>
            <View style={[
              styles.sentimentBadge,
              { backgroundColor: getSentimentBackground(news.sentiment) }
            ]}>
              <Text style={[
                styles.sentimentText,
                { color: getSentimentColor(news.sentiment) }
              ]}>
                {news.sentiment.charAt(0).toUpperCase() + news.sentiment.slice(1)}
              </Text>
            </View>
          </View>

          {/* Meta Information */}
          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Source</Text>
              <Text style={styles.metaValue}>{news.source}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Published</Text>
              <Text style={styles.metaValue}>{news.date}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Category</Text>
              <Text style={styles.metaValue}>Cryptocurrency</Text>
            </View>
          </View>

          {/* Summary */}
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Summary</Text>
            <Text style={styles.summaryText}>{news.summary}</Text>
          </View>

          {/* Full Article Content */}
          <View style={styles.articleContainer}>
            <Text style={styles.articleTitle}>Full Article</Text>
            <Text style={styles.articleText}>
              {news.summary} Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
              nisi ut aliquip ex ea commodo consequat.
            </Text>
            <Text style={styles.articleText}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse 
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat 
              cupidatat non proident, sunt in culpa qui officia deserunt mollit 
              anim id est laborum.
            </Text>
          </View>

          {/* Related Cryptocurrencies */}
          <View style={styles.relatedContainer}>
            <Text style={styles.relatedTitle}>Related Cryptocurrencies</Text>
            <View style={styles.cryptoList}>
              <View style={styles.cryptoItem}>
                <Text style={styles.cryptoIcon}>₿</Text>
                <Text style={styles.cryptoName}>Bitcoin (BTC)</Text>
              </View>
              <View style={styles.cryptoItem}>
                <Text style={styles.cryptoIcon}>Ξ</Text>
                <Text style={styles.cryptoName}>Ethereum (ETH)</Text>
              </View>
              <View style={styles.cryptoItem}>
                <Text style={styles.cryptoIcon}>BNB</Text>
                <Text style={styles.cryptoName}>Binance Coin (BNB)</Text>
              </View>
            </View>
          </View>

          {/* Market Impact */}
          <View style={styles.impactContainer}>
            <Text style={styles.impactTitle}>Market Impact</Text>
            <View style={styles.impactGrid}>
              <View style={styles.impactItem}>
                <Text style={styles.impactLabel}>BTC Price</Text>
                <Text style={styles.impactValue}>$45,230</Text>
                <Text style={styles.impactChange}>+2.5%</Text>
              </View>
              <View style={styles.impactItem}>
                <Text style={styles.impactLabel}>Market Cap</Text>
                <Text style={styles.impactValue}>$890B</Text>
                <Text style={styles.impactChange}>+1.8%</Text>
              </View>
              <View style={styles.impactItem}>
                <Text style={styles.impactLabel}>24h Volume</Text>
                <Text style={styles.impactValue}>$28.5B</Text>
                <Text style={styles.impactChange}>+5.2%</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollContent: {
    flex: 1,
  },
  imageContainer: {
    height: 200,
    width: '100%',
    position: 'relative',
  },
  imageOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    fontSize: 60,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
    marginRight: 15,
    lineHeight: 28,
  },
  sentimentBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  sentimentText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  metaItem: {
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  summaryContainer: {
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22,
  },
  articleContainer: {
    marginBottom: 20,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  articleText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 22,
    marginBottom: 15,
  },
  relatedContainer: {
    marginBottom: 20,
  },
  relatedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  cryptoList: {
    gap: 10,
  },
  cryptoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cryptoIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  cryptoName: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  impactContainer: {
    marginBottom: 20,
  },
  impactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  impactGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  impactItem: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  impactLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  impactValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  impactChange: {
    fontSize: 10,
    color: '#22c55e',
    fontWeight: 'bold',
  },
});

export default NewsDetailCard; 