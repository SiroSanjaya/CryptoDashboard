import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Alert,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface NewsDetailProps {
  visible: boolean;
  news: {
    id: string;
    title: string;
    summary: string;
    content: string;
    source: string;
    date: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    author: string;
    readTime: number;
    tags: string[];
    marketImpact: {
      btc: number;
      eth: number;
      total: number;
    };
    relatedCoins: string[];
    analysis: {
      technical: string;
      fundamental: string;
      sentiment: string;
    };
  };
  onClose: () => void;
}

const NewsDetailScreen: React.FC<NewsDetailProps> = ({ visible, news, onClose }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isShared, setIsShared] = useState(false);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '#00d4aa';
      case 'negative': return '#ff6b6b';
      default: return '#f7931a';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '📈';
      case 'negative': return '📉';
      default: return '📊';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    Alert.alert(
      isBookmarked ? 'Removed from Bookmarks' : 'Added to Bookmarks',
      isBookmarked ? 'Article removed from your bookmarks' : 'Article saved to your bookmarks'
    );
  };

  const handleShare = () => {
    setIsShared(true);
    Alert.alert('Shared', 'Article shared successfully!');
    setTimeout(() => setIsShared(false), 2000);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <LinearGradient
          colors={['#0a0a0a', '#1a1a2e', '#16213e']}
          style={styles.gradient}
        >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={[styles.actionButton, isBookmarked && styles.bookmarkedButton]} 
              onPress={handleBookmark}
            >
              <Text style={styles.actionIcon}>{isBookmarked ? '🔖' : '📖'}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, isShared && styles.sharedButton]} 
              onPress={handleShare}
            >
              <Text style={styles.actionIcon}>📤</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Article Header */}
          <View style={styles.articleHeader}>
            <View style={styles.sourceContainer}>
              <Text style={styles.sourceText}>{news.source}</Text>
              <Text style={styles.dateText}>{formatDate(news.date)}</Text>
            </View>
            
            <View style={styles.sentimentContainer}>
              <Text style={styles.sentimentIcon}>{getSentimentIcon(news.sentiment)}</Text>
              <Text style={[
                styles.sentimentText,
                { color: getSentimentColor(news.sentiment) }
              ]}>
                {news.sentiment.charAt(0).toUpperCase() + news.sentiment.slice(1)}
              </Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>{news.title}</Text>

          {/* Article Meta */}
          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Author</Text>
              <Text style={styles.metaValue}>{news.author}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Read Time</Text>
              <Text style={styles.metaValue}>{news.readTime} min read</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Tags</Text>
              <View style={styles.tagsContainer}>
                {news.tags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Summary */}
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Summary</Text>
            <Text style={styles.summaryText}>{news.summary}</Text>
          </View>

          {/* Market Impact */}
          <View style={styles.impactContainer}>
            <Text style={styles.sectionTitle}>Market Impact</Text>
            <View style={styles.impactGrid}>
              <View style={styles.impactCard}>
                <Text style={styles.impactLabel}>Bitcoin</Text>
                <Text style={[
                  styles.impactValue,
                  { color: news.marketImpact.btc >= 0 ? '#00d4aa' : '#ff6b6b' }
                ]}>
                  {news.marketImpact.btc >= 0 ? '+' : ''}{news.marketImpact.btc.toFixed(2)}%
                </Text>
              </View>
              <View style={styles.impactCard}>
                <Text style={styles.impactLabel}>Ethereum</Text>
                <Text style={[
                  styles.impactValue,
                  { color: news.marketImpact.eth >= 0 ? '#00d4aa' : '#ff6b6b' }
                ]}>
                  {news.marketImpact.eth >= 0 ? '+' : ''}{news.marketImpact.eth.toFixed(2)}%
                </Text>
              </View>
              <View style={styles.impactCard}>
                <Text style={styles.impactLabel}>Total Market</Text>
                <Text style={[
                  styles.impactValue,
                  { color: news.marketImpact.total >= 0 ? '#00d4aa' : '#ff6b6b' }
                ]}>
                  {news.marketImpact.total >= 0 ? '+' : ''}{news.marketImpact.total.toFixed(2)}%
                </Text>
              </View>
            </View>
          </View>

          {/* Analysis */}
          <View style={styles.analysisContainer}>
            <Text style={styles.sectionTitle}>Expert Analysis</Text>
            
            <View style={styles.analysisCard}>
              <Text style={styles.analysisTitle}>📊 Technical Analysis</Text>
              <Text style={styles.analysisText}>{news.analysis.technical}</Text>
            </View>
            
            <View style={styles.analysisCard}>
              <Text style={styles.analysisTitle}>🏗️ Fundamental Analysis</Text>
              <Text style={styles.analysisText}>{news.analysis.fundamental}</Text>
            </View>
            
            <View style={styles.analysisCard}>
              <Text style={styles.analysisTitle}>💭 Market Sentiment</Text>
              <Text style={styles.analysisText}>{news.analysis.sentiment}</Text>
            </View>
          </View>

          {/* Related Coins */}
          <View style={styles.relatedContainer}>
            <Text style={styles.sectionTitle}>Related Cryptocurrencies</Text>
            <View style={styles.coinsGrid}>
              {news.relatedCoins.map((coin, index) => (
                <TouchableOpacity key={index} style={styles.coinCard}>
                  <Text style={styles.coinSymbol}>{coin}</Text>
                  <Text style={styles.coinName}>{coin === 'BTC' ? 'Bitcoin' : 
                    coin === 'ETH' ? 'Ethereum' : 
                    coin === 'ADA' ? 'Cardano' : 
                    coin === 'SOL' ? 'Solana' : coin}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Full Content */}
          <View style={styles.contentContainer}>
            <Text style={styles.sectionTitle}>Full Article</Text>
            <Text style={styles.contentText}>{news.content}</Text>
          </View>

          {/* Related News */}
          <View style={styles.relatedNewsContainer}>
            <Text style={styles.sectionTitle}>Related News</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[1, 2, 3].map((item) => (
                <TouchableOpacity key={item} style={styles.relatedNewsCard}>
                  <Text style={styles.relatedNewsTitle}>
                    Related News Article {item}
                  </Text>
                  <Text style={styles.relatedNewsDate}>
                    {formatDate(new Date().toISOString())}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
                     </View>
         </ScrollView>
       </LinearGradient>
       </View>
     </Modal>
   );
 };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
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
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkedButton: {
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  sharedButton: {
    backgroundColor: 'rgba(0, 212, 170, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 170, 0.5)',
  },
  actionIcon: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sourceContainer: {
    flex: 1,
  },
  sourceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f7931a',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  sentimentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sentimentIcon: {
    fontSize: 16,
  },
  sentimentText: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: 32,
    marginBottom: 20,
  },
  metaContainer: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  metaItem: {
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.3)',
  },
  tagText: {
    fontSize: 10,
    color: '#f7931a',
    fontWeight: '500',
  },
  summaryContainer: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  impactContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  impactGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  impactCard: {
    flex: 1,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    alignItems: 'center',
  },
  impactLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
  },
  impactValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  analysisContainer: {
    marginBottom: 24,
  },
  analysisCard: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  analysisTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  analysisText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 18,
  },
  relatedContainer: {
    marginBottom: 24,
  },
  coinsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  coinCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  coinSymbol: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  coinName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  contentContainer: {
    marginBottom: 24,
  },
  contentText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22,
  },
  relatedNewsContainer: {
    marginBottom: 24,
  },
  relatedNewsCard: {
    width: 200,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    marginRight: 12,
  },
  relatedNewsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  relatedNewsDate: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default NewsDetailScreen; 