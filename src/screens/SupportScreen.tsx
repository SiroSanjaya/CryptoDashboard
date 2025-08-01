import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const SupportScreen: React.FC = () => {
  const supportOptions = [
    {
      id: 'faq',
      title: 'Frequently Asked Questions',
      description: 'Find answers to common questions',
      icon: '❓',
      color: '#667eea',
    },
    {
      id: 'liveChat',
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: '💬',
      color: '#22c55e',
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'support@cryptodashboard.com',
      icon: '📧',
      color: '#f59e0b',
    },
    {
      id: 'phone',
      title: 'Phone Support',
      description: '+1-800-CRYPTO',
      icon: '📞',
      color: '#ef4444',
    },
    {
      id: 'tutorial',
      title: 'Video Tutorials',
      description: 'Learn how to use the app',
      icon: '🎥',
      color: '#8b5cf6',
    },
    {
      id: 'feedback',
      title: 'Send Feedback',
      description: 'Help us improve the app',
      icon: '💡',
      color: '#06b6d4',
    },
  ];

  const handleSupportPress = (option: any) => {
    // Handle support option press
    console.log('Support option pressed:', option.id);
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
        <Text style={styles.headerTitle}>Support</Text>
        <Text style={styles.headerSubtitle}>We're here to help you</Text>
      </LinearGradient>

      {/* Support Status */}
      <View style={styles.section}>
        <View style={styles.statusCard}>
          <LinearGradient
            colors={['rgba(34, 197, 94, 0.1)', 'rgba(34, 197, 94, 0.05)']}
            style={styles.statusGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.statusIcon}>🟢</Text>
            <Text style={styles.statusTitle}>Support Available</Text>
            <Text style={styles.statusDescription}>
              Our support team is online and ready to help
            </Text>
            <Text style={styles.statusTime}>Response time: &lt; 5 minutes</Text>
          </LinearGradient>
        </View>
      </View>

      {/* Support Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Get Help</Text>
        <View style={styles.optionsContainer}>
          {supportOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionItem}
              onPress={() => handleSupportPress(option)}
            >
              <View style={[styles.optionIcon, { backgroundColor: option.color }]}>
                <Text style={styles.optionIconText}>{option.icon}</Text>
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </View>
              <Text style={styles.optionArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactContainer}>
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>📧</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Email</Text>
              <Text style={styles.contactValue}>support@cryptodashboard.com</Text>
            </View>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>📞</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Phone</Text>
              <Text style={styles.contactValue}>+1-800-CRYPTO</Text>
            </View>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>🌐</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Website</Text>
              <Text style={styles.contactValue}>cryptodashboard.com/support</Text>
            </View>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>⏰</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Hours</Text>
              <Text style={styles.contactValue}>24/7 Support Available</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Common Issues */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Common Issues</Text>
        <View style={styles.issuesContainer}>
          <TouchableOpacity style={styles.issueItem}>
            <Text style={styles.issueIcon}>🔐</Text>
            <View style={styles.issueContent}>
              <Text style={styles.issueTitle}>Can't Login</Text>
              <Text style={styles.issueDescription}>Reset password or unlock account</Text>
            </View>
            <Text style={styles.issueArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.issueItem}>
            <Text style={styles.issueIcon}>💰</Text>
            <View style={styles.issueContent}>
              <Text style={styles.issueTitle}>Transaction Issues</Text>
              <Text style={styles.issueDescription}>Problems with buying or selling</Text>
            </View>
            <Text style={styles.issueArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.issueItem}>
            <Text style={styles.issueIcon}>📊</Text>
            <View style={styles.issueContent}>
              <Text style={styles.issueTitle}>Data Not Loading</Text>
              <Text style={styles.issueDescription}>Refresh or check connection</Text>
            </View>
            <Text style={styles.issueArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.issueItem}>
            <Text style={styles.issueIcon}>🔔</Text>
            <View style={styles.issueContent}>
              <Text style={styles.issueTitle}>Notification Problems</Text>
              <Text style={styles.issueDescription}>Enable or configure alerts</Text>
            </View>
            <Text style={styles.issueArrow}>›</Text>
          </TouchableOpacity>
        </View>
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
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  section: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  statusCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },
  statusGradient: {
    padding: 20,
    alignItems: 'center',
  },
  statusIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 8,
  },
  statusDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 8,
  },
  statusTime: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  optionsContainer: {
    gap: 12,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionIconText: {
    fontSize: 18,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  optionArrow: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  contactContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  contactIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  contactContent: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  issuesContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  issueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  issueIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  issueContent: {
    flex: 1,
  },
  issueTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  issueDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  issueArrow: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default SupportScreen; 