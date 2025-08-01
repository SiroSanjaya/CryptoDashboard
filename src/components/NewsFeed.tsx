import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NewsData, formatDate } from '../utils/mockData';

interface NewsFeedProps {
  news: NewsData[];
  onNewsPress?: (news: NewsData) => void;
}

const NewsFeed: React.FC<NewsFeedProps> = ({ news, onNewsPress }) => {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return '#22c55e';
      case 'negative':
        return '#ef4444';
      case 'neutral':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const getSentimentBackground = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'rgba(34, 197, 94, 0.2)';
      case 'negative':
        return 'rgba(239, 68, 68, 0.2)';
      case 'neutral':
        return 'rgba(107, 114, 128, 0.2)';
      default:
        return 'rgba(107, 114, 128, 0.2)';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return '📈';
      case 'negative':
        return '📉';
      case 'neutral':
        return '📊';
      default:
        return '📊';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Crypto News</Text>
        <Text style={styles.viewAll}>View All</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {news.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.newsItem}
            onPress={() => onNewsPress?.(item)}
          >
            <View style={styles.newsHeader}>
              <View style={styles.sourceContainer}>
                <Text style={styles.source}>{item.source}</Text>
                <View style={[styles.sentimentBadge, { backgroundColor: getSentimentBackground(item.sentiment) }]}>
                  <Text style={styles.sentimentIcon}>{getSentimentIcon(item.sentiment)}</Text>
                </View>
              </View>
              <Text style={styles.date}>{formatDate(item.date)}</Text>
            </View>

            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>

            <Text style={styles.summary} numberOfLines={3}>
              {item.summary}
            </Text>

            <View style={styles.footer}>
              <View style={[styles.sentimentIndicator, { backgroundColor: getSentimentColor(item.sentiment) }]} />
              <Text style={styles.sentimentText}>
                {item.sentiment.charAt(0).toUpperCase() + item.sentiment.slice(1)} Sentiment
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  viewAll: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
  },
  scrollView: {
    maxHeight: 400,
  },
  newsItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  source: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '600',
    marginRight: 8,
  },
  sentimentBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  sentimentIcon: {
    fontSize: 10,
  },
  date: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  summary: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    marginTop: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  sentimentIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  sentimentText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default NewsFeed; 