import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSettings } from '../context/SettingsContext';

const AboutScreen: React.FC = () => {
  const { settings } = useSettings();

  const features = [
    {
      icon: '📊',
      title: 'Real-time Tracking',
      description: 'Live cryptocurrency prices and market data',
    },
    {
      icon: '💼',
      title: 'Portfolio Management',
      description: 'Track your investments and performance',
    },
    {
      icon: '📈',
      title: 'Advanced Charts',
      description: 'Professional trading charts and analysis',
    },
    {
      icon: '📰',
      title: 'News & Analysis',
      description: 'Latest crypto news and market insights',
    },
    {
      icon: '🔔',
      title: 'Smart Alerts',
      description: 'Price alerts and portfolio notifications',
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Bank-level security and privacy protection',
    },
  ];

  const team = [
    {
      name: 'John Smith',
      role: 'CEO & Founder',
      avatar: '👨‍💼',
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      avatar: '👩‍💻',
    },
    {
      name: 'Mike Chen',
      role: 'Lead Developer',
      avatar: '👨‍💻',
    },
    {
      name: 'Emily Davis',
      role: 'UX Designer',
      avatar: '👩‍🎨',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e', '#16213e']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.appIcon}>
          <Text style={styles.appIconText}>₿</Text>
        </View>
        <Text style={styles.headerTitle}>Crypto Dashboard</Text>
        <Text style={styles.headerSubtitle}>Version {settings.appVersion}</Text>
        <Text style={styles.headerDescription}>
          Your comprehensive cryptocurrency tracking and portfolio management app
        </Text>
      </LinearGradient>

      {/* App Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About the App</Text>
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>{settings.appVersion}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Build</Text>
            <Text style={styles.infoValue}>2024.1.0</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Released</Text>
            <Text style={styles.infoValue}>March 2024</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Size</Text>
            <Text style={styles.infoValue}>45.2 MB</Text>
          </View>
        </View>
      </View>

      {/* Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

     

      {/* Legal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Legal</Text>
        <View style={styles.legalContainer}>
          <TouchableOpacity style={styles.legalItem}>
            <Text style={styles.legalIcon}>📄</Text>
            <View style={styles.legalContent}>
              <Text style={styles.legalTitle}>Terms of Service</Text>
              <Text style={styles.legalDescription}>Read our terms and conditions</Text>
            </View>
            <Text style={styles.legalArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.legalItem}>
            <Text style={styles.legalIcon}>🔒</Text>
            <View style={styles.legalContent}>
              <Text style={styles.legalTitle}>Privacy Policy</Text>
              <Text style={styles.legalDescription}>How we protect your data</Text>
            </View>
            <Text style={styles.legalArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.legalItem}>
            <Text style={styles.legalIcon}>⚖️</Text>
            <View style={styles.legalContent}>
              <Text style={styles.legalTitle}>Licenses</Text>
              <Text style={styles.legalDescription}>Open source licenses</Text>
            </View>
            <Text style={styles.legalArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <View style={styles.contactContainer}>
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>📧</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Email</Text>
              <Text style={styles.contactValue}>hello@cryptodashboard.com</Text>
            </View>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>🌐</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Website</Text>
              <Text style={styles.contactValue}>cryptodashboard.com</Text>
            </View>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>🐦</Text>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>Twitter</Text>
              <Text style={styles.contactValue}>@cryptodashboard</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2024 Crypto Dashboard. All rights reserved.
        </Text>
        <Text style={styles.footerSubtext}>
          Made with ❤️ for the crypto community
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
    alignItems: 'center',
  },
  appIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  appIconText: {
    fontSize: 40,
    color: '#f59e0b',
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
    marginBottom: 10,
  },
  headerDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    lineHeight: 20,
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
  infoContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  featuresContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  featureDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  teamContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  teamItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  teamAvatar: {
    fontSize: 32,
    marginRight: 15,
  },
  teamContent: {
    flex: 1,
  },
  teamName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  teamRole: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  legalContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  legalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  legalIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  legalContent: {
    flex: 1,
  },
  legalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  legalDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  legalArrow: {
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
  footer: {
    padding: 20,
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 5,
  },
  footerSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
  },
});

export default AboutScreen; 