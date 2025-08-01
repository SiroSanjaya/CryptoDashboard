import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { formatCurrency } from '../utils/mockData';

interface PriceAlertProps {
  crypto: {
    symbol: string;
    name: string;
    price: number;
  };
  onClose: () => void;
}

const PriceAlert: React.FC<PriceAlertProps> = ({ crypto, onClose }) => {
  const [alertType, setAlertType] = useState<'above' | 'below'>('above');
  const [price, setPrice] = useState('');
  const [isActive, setIsActive] = useState(false);

  const handleCreateAlert = () => {
    if (!price || parseFloat(price) <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price');
      return;
    }

    const alertPrice = parseFloat(price);
    const currentPrice = crypto.price;

    if (alertType === 'above' && alertPrice <= currentPrice) {
      Alert.alert('Invalid Alert', 'Price alert must be above current price');
      return;
    }

    if (alertType === 'below' && alertPrice >= currentPrice) {
      Alert.alert('Invalid Alert', 'Price alert must be below current price');
      return;
    }

    setIsActive(true);
    Alert.alert(
      'Alert Created',
      `You will be notified when ${crypto.symbol} reaches ${formatCurrency(alertPrice)}`,
      [{ text: 'OK', onPress: onClose }]
    );
  };

  const handleDeleteAlert = () => {
    setIsActive(false);
    setPrice('');
    Alert.alert('Alert Deleted', 'Price alert has been removed');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Price Alert</Text>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.cryptoInfo}>
          {crypto.name} ({crypto.symbol})
        </Text>
        <Text style={styles.currentPrice}>
          Current Price: {formatCurrency(crypto.price)}
        </Text>

        <View style={styles.alertTypeContainer}>
          <TouchableOpacity
            style={[
              styles.alertTypeButton,
              alertType === 'above' && styles.activeAlertType
            ]}
            onPress={() => setAlertType('above')}
          >
            <Text style={[
              styles.alertTypeText,
              alertType === 'above' && styles.activeAlertTypeText
            ]}>
              Above
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.alertTypeButton,
              alertType === 'below' && styles.activeAlertType
            ]}
            onPress={() => setAlertType('below')}
          >
            <Text style={[
              styles.alertTypeText,
              alertType === 'below' && styles.activeAlertTypeText
            ]}>
              Below
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Price Target</Text>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="Enter price"
            placeholderTextColor="rgba(255, 255, 255, 0.5)"
            keyboardType="numeric"
          />
        </View>

        {isActive ? (
          <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAlert}>
            <Text style={styles.deleteButtonText}>Delete Alert</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.createButton} onPress={handleCreateAlert}>
            <Text style={styles.createButtonText}>Create Alert</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    margin: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  content: {
    gap: 16,
  },
  cryptoInfo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  currentPrice: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  alertTypeContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    padding: 4,
  },
  alertTypeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeAlertType: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  alertTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  activeAlertTypeText: {
    color: '#ffffff',
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  createButton: {
    backgroundColor: '#22c55e',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});

export default PriceAlert; 