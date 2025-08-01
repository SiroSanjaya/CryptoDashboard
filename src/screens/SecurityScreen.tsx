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

const SecurityScreen: React.FC = () => {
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
        <Text style={styles.headerTitle}>Security</Text>
        <Text style={styles.headerSubtitle}>Protect your account</Text>
      </LinearGradient>

      {/* Authentication */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authentication</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => handleSettingPress('biometricLogin', settings.biometricLogin)}
          >
            <Text style={styles.settingIcon}>🔐</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Biometric Login</Text>
              <Text style={styles.settingDescription}>Use fingerprint or face ID</Text>
            </View>
            <View style={styles.toggle}>
              <View style={settings.biometricLogin ? styles.toggleActive : styles.toggleInactive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🔑</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Two-Factor Authentication</Text>
              <Text style={styles.settingDescription}>Enabled</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>📱</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Device Management</Text>
              <Text style={styles.settingDescription}>2 devices active</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Privacy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.settingsContainer}>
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
            <Text style={styles.settingIcon}>⏰</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Session Timeout</Text>
              <Text style={styles.settingDescription}>{settings.sessionTimeout} minutes</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Security Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security Features</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🛡️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Encrypted Storage</Text>
              <Text style={styles.settingDescription}>All data encrypted</Text>
            </View>
            <View style={styles.toggle}>
              <View style={styles.toggleActive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🔒</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Secure Connection</Text>
              <Text style={styles.settingDescription}>SSL/TLS enabled</Text>
            </View>
            <View style={styles.toggle}>
              <View style={styles.toggleActive} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🚨</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Suspicious Activity</Text>
              <Text style={styles.settingDescription}>Alerts enabled</Text>
            </View>
            <View style={styles.toggle}>
              <View style={styles.toggleActive} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Account Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Actions</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🔑</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Change Password</Text>
              <Text style={styles.settingDescription}>Last changed 30 days ago</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>📧</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Update Email</Text>
              <Text style={styles.settingDescription}>john.doe@example.com</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.settingItem, styles.dangerItem]}>
            <Text style={styles.settingIcon}>🚪</Text>
            <View style={styles.settingContent}>
              <Text style={[styles.settingTitle, styles.dangerText]}>Sign Out All Devices</Text>
              <Text style={styles.settingDescription}>Force logout everywhere</Text>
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
  dangerItem: {
    borderLeftWidth: 3,
    borderLeftColor: '#ef4444',
  },
  dangerText: {
    color: '#ef4444',
  },
});

export default SecurityScreen; 