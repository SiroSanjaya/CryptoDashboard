import { Alert } from 'react-native';

export const handleSettingsAction = (
  action: string,
  currentValue: any,
  onToggle?: () => void,
  onUpdate?: (value: any) => void
) => {
  switch (action) {
    case 'darkMode':
    case 'compactMode':
    case 'pushNotifications':
    case 'emailAlerts':
    case 'priceAlerts':
    case 'autoRefresh':
    case 'biometricLogin':
    case 'hideBalances':
      if (onToggle) {
        onToggle();
      }
      break;

    case 'accentColor':
      Alert.alert(
        'Accent Color',
        'Choose your accent color',
        [
          { text: 'Blue', onPress: () => onUpdate?.('Blue') },
          { text: 'Green', onPress: () => onUpdate?.('Green') },
          { text: 'Purple', onPress: () => onUpdate?.('Purple') },
          { text: 'Orange', onPress: () => onUpdate?.('Orange') },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      break;

    case 'defaultCurrency':
      Alert.alert(
        'Default Currency',
        'Select your default currency',
        [
          { text: 'USD', onPress: () => onUpdate?.('USD') },
          { text: 'EUR', onPress: () => onUpdate?.('EUR') },
          { text: 'GBP', onPress: () => onUpdate?.('GBP') },
          { text: 'JPY', onPress: () => onUpdate?.('JPY') },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      break;

    case 'chartTimeframe':
      Alert.alert(
        'Chart Timeframe',
        'Select chart timeframe',
        [
          { text: '1 Hour', onPress: () => onUpdate?.('1 Hour') },
          { text: '1 Day', onPress: () => onUpdate?.('1 Day') },
          { text: '1 Week', onPress: () => onUpdate?.('1 Week') },
          { text: '1 Month', onPress: () => onUpdate?.('1 Month') },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      break;

    case 'sessionTimeout':
      Alert.alert(
        'Session Timeout',
        'Set session timeout duration',
        [
          { text: '5 minutes', onPress: () => onUpdate?.(5) },
          { text: '15 minutes', onPress: () => onUpdate?.(15) },
          { text: '30 minutes', onPress: () => onUpdate?.(30) },
          { text: '1 hour', onPress: () => onUpdate?.(60) },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      break;

    case 'clearCache':
      Alert.alert(
        'Clear Cache',
        'Are you sure you want to clear the cache? This will free up storage space.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Clear', 
            style: 'destructive',
            onPress: () => {
              onUpdate?.('0 MB');
              Alert.alert('Success', 'Cache cleared successfully!');
            }
          },
        ]
      );
      break;

    case 'exportData':
      Alert.alert(
        'Export Data',
        'Choose export format',
        [
          { text: 'CSV', onPress: () => {
            onUpdate?.('CSV');
            Alert.alert('Success', 'Data exported as CSV!');
          }},
          { text: 'JSON', onPress: () => {
            onUpdate?.('JSON');
            Alert.alert('Success', 'Data exported as JSON!');
          }},
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      break;

    case 'termsOfService':
      Alert.alert(
        'Terms of Service',
        'By using this app, you agree to our terms of service. This includes:\n\n• Acceptable use of the platform\n• Data privacy and security\n• User responsibilities\n• Service limitations\n\nFor full terms, visit our website.',
        [{ text: 'OK' }]
      );
      break;

    case 'privacyPolicy':
      Alert.alert(
        'Privacy Policy',
        'We are committed to protecting your privacy:\n\n• We collect minimal data necessary\n• Your data is encrypted and secure\n• We never sell your personal information\n• You can request data deletion anytime\n\nFor full policy, visit our website.',
        [{ text: 'OK' }]
      );
      break;

    case 'support':
      Alert.alert(
        'Support',
        'Need help? Contact us:\n\n📧 Email: support@cryptodashboard.com\n📞 Phone: +1-800-CRYPTO\n💬 Live Chat: Available 24/7\n\nWe\'re here to help!',
        [{ text: 'OK' }]
      );
      break;

    case 'about':
      Alert.alert(
        'About Crypto Dashboard',
        'Version: 1.0.0\n\nA comprehensive cryptocurrency tracking and portfolio management app.\n\nFeatures:\n• Real-time price tracking\n• Portfolio management\n• News and analysis\n• Trading tools\n\n© 2024 Crypto Dashboard',
        [{ text: 'OK' }]
      );
      break;

    case 'security':
      Alert.alert(
        'Security Settings',
        'Security features:\n\n🔐 Biometric authentication\n👁️ Hide balances option\n⏰ Session timeout\n🔒 Encrypted data storage\n\nYour security is our priority.',
        [{ text: 'OK' }]
      );
      break;

    default:
      break;
  }
}; 