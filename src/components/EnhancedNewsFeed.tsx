import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NewsData } from '../utils/mockData';

interface EnhancedNewsFeedProps {
  news: NewsData[];
  onNewsPress?: (news: NewsData) => void;
}

const { width } = Dimensions.get('window');

const EnhancedNewsFeed: React.FC<EnhancedNewsFeedProps> = ({
  news,
  onNewsPress,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSentiment, setSelectedSentiment] = useState<string>('all');

  const categories = ['all', 'bitcoin', 'ethereum', 'defi', 'regulation', 'technology'];
  const sentiments = ['all', 'positive', 'negative', 'neutral'];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '#00d4aa';
      case 'negative': return '#ff6b6b';
      case 'neutral': return '#ffa726';
      default: return '#667eea';
    }
  };

  const getSentimentEmoji = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '📈';
      case 'negative': return '📉';
      case 'neutral': return '⚖️';
      default: return '📰';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'bitcoin': return '#f7931a';
      case 'ethereum': return '#627eea';
      case 'defi': return '#ff6b6b';
      case 'regulation': return '#ffa726';
      case 'technology': return '#00d4aa';
      default: return '#667eea';
    }
  };

  const filteredNews = news.filter(item => {
    const categoryMatch = selectedCategory === 'all' || 
      item.title.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      item.summary.toLowerCase().includes(selectedCategory.toLowerCase());
    
    const sentimentMatch = selectedSentiment === 'all' || item.sentiment === selectedSentiment;
    
    return categoryMatch && sentimentMatch;
  });

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const newsDate = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - newsDate.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getNewsCardColors = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return ['#1a1a2e', '#16213e', '#0f3460'];
      case 'negative':
        return ['#2d1b69', '#1a1a2e', '#16213e'];
      case 'neutral':
        return ['#1a1a2e', '#16213e', '#0f3460'];
      default:
        return ['#1a1a2e', '#16213e', '#0f3460'];
    }
  };

  return (
    <View style={styles.container}>
      {/* Category Filter */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.filterButton,
                {
                  backgroundColor: selectedCategory === category 
                    ? getCategoryColor(category) 
                    : 'rgba(255, 255, 255, 0.1)',
                }
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={styles.filterButtonText}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sentiment Filter */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterTitle}>Sentiment</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {sentiments.map((sentiment) => (
            <TouchableOpacity
              key={sentiment}
              style={[
                styles.filterButton,
                {
                  backgroundColor: selectedSentiment === sentiment 
                    ? getSentimentColor(sentiment) 
                    : 'rgba(255, 255, 255, 0.1)',
                }
              ]}
              onPress={() => setSelectedSentiment(sentiment)}
            >
              <Text style={styles.filterButtonText}>
                {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* News Cards */}
      <View style={styles.newsContainer}>
        {filteredNews.length > 0 ? (
          filteredNews.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={styles.newsCard}
              onPress={() => onNewsPress?.(item)}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={getNewsCardColors(item.sentiment)}
                style={styles.newsGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.newsHeader}>
                  <View style={styles.sentimentContainer}>
                    <Text style={styles.sentimentEmoji}>
                      {getSentimentEmoji(item.sentiment)}
                    </Text>
                    <View style={[
                      styles.sentimentBadge,
                      { backgroundColor: getSentimentColor(item.sentiment) }
                    ]}>
                      <Text style={styles.sentimentText}>
                        {item.sentiment.charAt(0).toUpperCase() + item.sentiment.slice(1)}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.newsTime}>{formatTimeAgo(item.date)}</Text>
                </View>

                <Text style={styles.newsTitle} numberOfLines={2}>
                  {item.title}
                </Text>

                <Text style={styles.newsSummary} numberOfLines={3}>
                  {item.summary}
                </Text>

                <View style={styles.newsFooter}>
                  <View style={styles.sourceContainer}>
                    <Text style={styles.sourceLabel}>Source</Text>
                    <Text style={styles.sourceName}>{item.source}</Text>
                  </View>
                  
                  <View style={styles.readMoreContainer}>
                    <Text style={styles.readMoreText}>Read More</Text>
                    <Text style={styles.readMoreArrow}>→</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📰</Text>
            <Text style={styles.emptyStateTitle}>No News Found</Text>
            <Text style={styles.emptyStateText}>
              Try adjusting your filters to see more news articles.
            </Text>
          </View>
        )}
      </View>

      {/* News Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Total News</Text>
          <Text style={styles.statValue}>{news.length}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Filtered</Text>
          <Text style={styles.statValue}>{filteredNews.length}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Positive</Text>
          <Text style={[styles.statValue, { color: '#00d4aa' }]}>
            {news.filter(item => item.sentiment === 'positive').length}
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Negative</Text>
          <Text style={[styles.statValue, { color: '#ff6b6b' }]}>
            {news.filter(item => item.sentiment === 'negative').length}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  filterButtonText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '500',
  },
  newsContainer: {
    gap: 12,
  },
  newsCard: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  newsGradient: {
    padding: 16,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sentimentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sentimentEmoji: {
    fontSize: 16,
  },
  sentimentBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  sentimentText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  newsTime: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    lineHeight: 22,
  },
  newsSummary: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 18,
    marginBottom: 12,
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  sourceContainer: {
    flex: 1,
  },
  sourceLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 2,
  },
  sourceName: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  readMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMoreText: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '500',
  },
  readMoreArrow: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});

export default EnhancedNewsFeed; 