import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface QuickSettingsProps {
  onClose: () => void;
  onSettingChange: (setting: string, value: any) => void;
}

const QuickSettings: React.FC<QuickSettingsProps> = ({ onClose, onSettingChange }) => {
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    priceAlerts: true,
    autoRefresh: true,
    showPercentages: true,
    showMarketCap: true,
    showVolume: true,
  });

  const handleSettingChange = (key: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    onSettingChange(key, value);
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setSettings({
              darkMode: true,
              notifications: true,
              priceAlerts: true,
              autoRefresh: true,
              showPercentages: true,
              showMarketCap: true,
              showVolume: true,
            });
          },
        },
      ]
    );
  };

  const SettingItem: React.FC<{
    title: string;
    description: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    icon: string;
  }> = ({ title, description, value, onValueChange, icon }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          <Text style={styles.settingDescription}>{description}</Text>
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: '#667eea' }}
        thumbColor={value ? '#ffffff' : 'rgba(255, 255, 255, 0.5)'}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(15, 15, 35, 0.98)', 'rgba(26, 26, 46, 0.98)']}
        style={styles.content}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Quick Settings</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.settingsContainer}>
          <Text style={styles.sectionTitle}>Display</Text>
          <SettingItem
            title="Dark Mode"
            description="Use dark theme for better viewing"
            value={settings.darkMode}
            onValueChange={(value) => handleSettingChange('darkMode', value)}
            icon="🌙"
          />
          <SettingItem
            title="Show Percentages"
            description="Display percentage changes"
            value={settings.showPercentages}
            onValueChange={(value) => handleSettingChange('showPercentages', value)}
            icon="📊"
          />
          <SettingItem
            title="Show Market Cap"
            description="Display market capitalization"
            value={settings.showMarketCap}
            onValueChange={(value) => handleSettingChange('showMarketCap', value)}
            icon="💰"
          />
          <SettingItem
            title="Show Volume"
            description="Display trading volume"
            value={settings.showVolume}
            onValueChange={(value) => handleSettingChange('showVolume', value)}
            icon="📈"
          />

          <Text style={styles.sectionTitle}>Notifications</Text>
          <SettingItem
            title="Push Notifications"
            description="Receive app notifications"
            value={settings.notifications}
            onValueChange={(value) => handleSettingChange('notifications', value)}
            icon="🔔"
          />
          <SettingItem
            title="Price Alerts"
            description="Get notified of price changes"
            value={settings.priceAlerts}
            onValueChange={(value) => handleSettingChange('priceAlerts', value)}
            icon="⚡"
          />

          <Text style={styles.sectionTitle}>Data</Text>
          <SettingItem
            title="Auto Refresh"
            description="Automatically update data"
            value={settings.autoRefresh}
            onValueChange={(value) => handleSettingChange('autoRefresh', value)}
            icon="🔄"
          />
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.resetButton} onPress={handleResetSettings}>
            <Text style={styles.resetButtonText}>Reset to Default</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} onPress={onClose}>
            <Text style={styles.saveButtonText}>Save Settings</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  settingsContainer: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#667eea',
    marginTop: 20,
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  resetButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  resetButtonText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#667eea',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default QuickSettings; 