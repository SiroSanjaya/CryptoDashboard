import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CryptoData } from '../utils/mockData';

interface PriceAlertModalProps {
  crypto: CryptoData;
  onClose: () => void;
  onAlertSet: (alert: any) => void;
}

const PriceAlertModal: React.FC<PriceAlertModalProps> = ({ crypto, onClose, onAlertSet }) => {
  const [alertType, setAlertType] = useState<'above' | 'below'>('above');
  const [price, setPrice] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleSetAlert = () => {
    if (!price || parseFloat(price) <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price');
      return;
    }

    const alert = {
      id: Date.now().toString(),
      cryptoId: crypto.id,
      cryptoSymbol: crypto.symbol,
      cryptoName: crypto.name,
      currentPrice: crypto.price,
      targetPrice: parseFloat(price),
      alertType,
      isActive,
      createdAt: new Date(),
    };

    onAlertSet(alert);
    onClose();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(15, 15, 35, 0.98)', 'rgba(26, 26, 46, 0.98)']}
        style={styles.content}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Price Alert</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          {/* Crypto Info */}
          <View style={styles.cryptoInfo}>
            <Text style={styles.cryptoName}>{crypto.name}</Text>
            <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
            <Text style={styles.currentPrice}>
              Current Price: {formatCurrency(crypto.price)}
            </Text>
          </View>

          {/* Alert Type Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Alert Type</Text>
            <View style={styles.alertTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.alertTypeButton,
                  alertType === 'above' && styles.activeAlertType,
                ]}
                onPress={() => setAlertType('above')}
              >
                <Text style={styles.alertTypeIcon}>📈</Text>
                <Text style={styles.alertTypeText}>Price Above</Text>
                <Text style={styles.alertTypeDescription}>
                  Alert when price goes above target
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.alertTypeButton,
                  alertType === 'below' && styles.activeAlertType,
                ]}
                onPress={() => setAlertType('below')}
              >
                <Text style={styles.alertTypeIcon}>📉</Text>
                <Text style={styles.alertTypeText}>Price Below</Text>
                <Text style={styles.alertTypeDescription}>
                  Alert when price goes below target
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Target Price Input */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Target Price</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.currencySymbol}>$</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="0.00"
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                autoFocus
              />
            </View>
            <Text style={styles.inputHint}>
              Enter the price at which you want to be notified
            </Text>
          </View>

          {/* Alert Status */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Alert Status</Text>
            <TouchableOpacity
              style={styles.statusToggle}
              onPress={() => setIsActive(!isActive)}
            >
              <View style={[styles.toggleIndicator, isActive && styles.activeToggle]} />
              <Text style={styles.statusText}>
                {isActive ? 'Active' : 'Inactive'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Preview */}
          {price && (
            <View style={styles.previewContainer}>
              <Text style={styles.previewTitle}>Alert Preview</Text>
              <View style={styles.previewContent}>
                <Text style={styles.previewText}>
                  You will be notified when {crypto.symbol} price goes{' '}
                  {alertType === 'above' ? 'above' : 'below'} {formatCurrency(parseFloat(price))}
                </Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.setButton} onPress={handleSetAlert}>
            <Text style={styles.setButtonText}>Set Alert</Text>
          </TouchableOpacity>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decoration}>
          <View style={styles.circle1} />
          <View style={styles.circle2} />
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
  body: {
    flex: 1,
    padding: 20,
  },
  cryptoInfo: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    marginBottom: 20,
  },
  cryptoName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  cryptoSymbol: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  currentPrice: {
    fontSize: 16,
    color: '#667eea',
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  alertTypeContainer: {
    gap: 12,
  },
  alertTypeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeAlertType: {
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
    borderColor: 'rgba(102, 126, 234, 0.5)',
  },
  alertTypeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  alertTypeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  alertTypeDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  currencySymbol: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    marginRight: 8,
  },
  priceInput: {
    flex: 1,
    fontSize: 18,
    color: '#ffffff',
    padding: 0,
  },
  inputHint: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 8,
  },
  statusToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
  },
  toggleIndicator: {
    width: 40,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 12,
    position: 'relative',
  },
  activeToggle: {
    backgroundColor: '#667eea',
  },
  statusText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
  previewContainer: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.3)',
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 8,
  },
  previewContent: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 8,
  },
  previewText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cancelButtonText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
  setButton: {
    flex: 1,
    backgroundColor: '#667eea',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  setButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  decoration: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1,
  },
  circle1: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
  },
  circle2: {
    position: 'absolute',
    bottom: -40,
    left: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(240, 147, 251, 0.08)',
  },
});

export default PriceAlertModal; 