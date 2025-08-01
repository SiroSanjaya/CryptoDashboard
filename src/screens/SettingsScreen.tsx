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
import { handleSettingsAction } from '../utils/settingsActions';

const SettingsScreen: React.FC = () => {
  const { settings, toggleSetting, updateSetting } = useSettings();

  const handleSettingPress = (action: string, currentValue: any) => {
    handleSettingsAction(
      action,
      currentValue,
      () => toggleSetting(action as keyof typeof settings),
      (value) => updateSetting(action as keyof typeof settings, value)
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
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Customize your experience</Text>
      </LinearGradient>

      {/* Display Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Display</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('darkMode', settings.darkMode)}
          >
            <Text style={styles.settingIcon}>🌙</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Dark Mode</Text>
              <Text style={styles.settingDescription}>Use dark theme</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.darkMode ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('compactMode', settings.compactMode)}
          >
            <Text style={styles.settingIcon}>📱</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Compact Mode</Text>
              <Text style={styles.settingDescription}>Show more data</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.compactMode ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('accentColor', settings.accentColor)}
          >
            <Text style={styles.settingIcon}>🎨</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Accent Color</Text>
              <Text style={styles.settingDescription}>{settings.accentColor}</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('pushNotifications', settings.pushNotifications)}
          >
            <Text style={styles.settingIcon}>🔔</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Push Notifications</Text>
              <Text style={styles.settingDescription}>Receive alerts</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.pushNotifications ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('emailAlerts', settings.emailAlerts)}
          >
            <Text style={styles.settingIcon}>📧</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Email Alerts</Text>
              <Text style={styles.settingDescription}>Daily summaries</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.emailAlerts ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('priceAlerts', settings.priceAlerts)}
          >
            <Text style={styles.settingIcon}>💰</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Price Alerts</Text>
              <Text style={styles.settingDescription}>Target prices</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.priceAlerts ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Trading Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trading</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('defaultCurrency', settings.defaultCurrency)}
          >
            <Text style={styles.settingIcon}>📊</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Default Currency</Text>
              <Text style={styles.settingDescription}>{settings.defaultCurrency}</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('autoRefresh', settings.autoRefresh)}
          >
            <Text style={styles.settingIcon}>⚡</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Auto Refresh</Text>
              <Text style={styles.settingDescription}>Every 30 seconds</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.autoRefresh ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('chartTimeframe', settings.chartTimeframe)}
          >
            <Text style={styles.settingIcon}>📈</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Chart Timeframe</Text>
              <Text style={styles.settingDescription}>{settings.chartTimeframe}</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Privacy & Security */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy & Security</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('biometricLogin', settings.biometricLogin)}
          >
            <Text style={styles.settingIcon}>🔒</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Biometric Login</Text>
              <Text style={styles.settingDescription}>Use fingerprint</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.biometricLogin ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('hideBalances', settings.hideBalances)}
          >
            <Text style={styles.settingIcon}>👁️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Hide Balances</Text>
              <Text style={styles.settingDescription}>Privacy mode</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.hideBalances ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('sessionTimeout', settings.sessionTimeout)}
          >
            <Text style={styles.settingIcon}>🛡️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Session Timeout</Text>
              <Text style={styles.settingDescription}>{settings.sessionTimeout} minutes</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Data & Storage */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data & Storage</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('cacheSize', settings.cacheSize)}
          >
            <Text style={styles.settingIcon}>💾</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Cache Size</Text>
              <Text style={styles.settingDescription}>{settings.cacheSize}</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('exportData', settings.exportFormat)}
          >
            <Text style={styles.settingIcon}>📊</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Export Data</Text>
              <Text style={styles.settingDescription}>{settings.exportFormat} format</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('clearCache', settings.cacheSize)}
          >
            <Text style={styles.settingIcon}>🗑️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Clear Cache</Text>
              <Text style={styles.settingDescription}>Free up space</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('about', settings.appVersion)}
          >
            <Text style={styles.settingIcon}>ℹ️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>App Version</Text>
              <Text style={styles.settingDescription}>{settings.appVersion}</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('termsOfService', null)}
          >
            <Text style={styles.settingIcon}>📄</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Terms of Service</Text>
              <Text style={styles.settingDescription}>Legal information</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('privacyPolicy', null)}
          >
            <Text style={styles.settingIcon}>🔒</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Privacy Policy</Text>
              <Text style={styles.settingDescription}>Data protection</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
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
  settingsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  toggle: {
    width: 40,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    width: 16,
    height: 16,
    backgroundColor: '#22c55e',
    borderRadius: 8,
    alignSelf: 'flex-end',
  },
  toggleInactive: {
    width: 16,
    height: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  settingArrow: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default SettingsScreen; 