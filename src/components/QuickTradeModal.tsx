import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface QuickTradeModalProps {
  visible: boolean;
  onClose: () => void;
  crypto: {
    symbol: string;
    name: string;
    price: number;
    change24h: number;
  };
}

const QuickTradeModal: React.FC<QuickTradeModalProps> = ({
  visible,
  onClose,
  crypto,
}) => {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [limitPrice, setLimitPrice] = useState('');
  const [currentPrice, setCurrentPrice] = useState(crypto.price);

  // Simulate real-time price updates
  useEffect(() => {
    if (visible) {
      const interval = setInterval(() => {
        const change = (Math.random() - 0.5) * 0.002; // ±0.1% change
        setCurrentPrice(prev => prev * (1 + change));
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [visible]);

  const calculateTotal = () => {
    const numAmount = parseFloat(amount) || 0;
    return numAmount * currentPrice;
  };

  const handleTrade = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    if (orderType === 'limit' && (!limitPrice || parseFloat(limitPrice) <= 0)) {
      Alert.alert('Invalid Price', 'Please enter a valid limit price');
      return;
    }

    const total = calculateTotal();
    Alert.alert(
      'Confirm Trade',
      `${tradeType.toUpperCase()} ${amount} ${crypto.symbol} for $${total.toFixed(2)}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm', 
          onPress: () => {
            Alert.alert('Success', `Trade executed successfully!`);
            onClose();
            setAmount('');
            setLimitPrice('');
          }
        }
      ]
    );
  };

  const isPositive = crypto.change24h >= 0;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#1a1a2e', '#16213e', '#0f3460']}
            style={styles.gradient}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Quick Trade</Text>
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Crypto Info */}
            <View style={styles.cryptoInfo}>
              <View style={styles.cryptoHeader}>
                <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
                <Text style={styles.cryptoName}>{crypto.name}</Text>
              </View>
              <View style={styles.priceInfo}>
                <Text style={styles.currentPrice}>${currentPrice.toFixed(2)}</Text>
                <Text style={[
                  styles.priceChange,
                  { color: isPositive ? '#00d4aa' : '#ff6b6b' }
                ]}>
                  {isPositive ? '+' : ''}{crypto.change24h.toFixed(2)}%
                </Text>
              </View>
            </View>

            {/* Trade Type Selector */}
            <View style={styles.tradeTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.tradeTypeButton,
                  tradeType === 'buy' && styles.buyButton
                ]}
                onPress={() => setTradeType('buy')}
              >
                <Text style={[
                  styles.tradeTypeText,
                  tradeType === 'buy' && styles.buyButtonText
                ]}>
                  BUY
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.tradeTypeButton,
                  tradeType === 'sell' && styles.sellButton
                ]}
                onPress={() => setTradeType('sell')}
              >
                <Text style={[
                  styles.tradeTypeText,
                  tradeType === 'sell' && styles.sellButtonText
                ]}>
                  SELL
                </Text>
              </TouchableOpacity>
            </View>

            {/* Order Type */}
            <View style={styles.orderTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.orderTypeButton,
                  orderType === 'market' && styles.activeOrderType
                ]}
                onPress={() => setOrderType('market')}
              >
                <Text style={[
                  styles.orderTypeText,
                  orderType === 'market' && styles.activeOrderTypeText
                ]}>
                  Market
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.orderTypeButton,
                  orderType === 'limit' && styles.activeOrderType
                ]}
                onPress={() => setOrderType('limit')}
              >
                <Text style={[
                  styles.orderTypeText,
                  orderType === 'limit' && styles.activeOrderTypeText
                ]}>
                  Limit
                </Text>
              </TouchableOpacity>
            </View>

            {/* Amount Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Amount ({crypto.symbol})</Text>
              <TextInput
                style={styles.input}
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
                keyboardType="numeric"
              />
            </View>

            {/* Limit Price Input */}
            {orderType === 'limit' && (
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Limit Price (USD)</Text>
                <TextInput
                  style={styles.input}
                  value={limitPrice}
                  onChangeText={setLimitPrice}
                  placeholder="0.00"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  keyboardType="numeric"
                />
              </View>
            )}

            {/* Total */}
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Total (USD)</Text>
              <Text style={styles.totalValue}>${calculateTotal().toFixed(2)}</Text>
            </View>

            {/* Quick Amount Buttons */}
            <View style={styles.quickAmountContainer}>
              {['0.1', '0.5', '1', '5'].map((value) => (
                <TouchableOpacity
                  key={value}
                  style={styles.quickAmountButton}
                  onPress={() => setAmount(value)}
                >
                  <Text style={styles.quickAmountText}>{value}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Trade Button */}
            <TouchableOpacity
              style={[
                styles.tradeButton,
                tradeType === 'buy' ? styles.buyTradeButton : styles.sellTradeButton
              ]}
              onPress={handleTrade}
            >
              <Text style={styles.tradeButtonText}>
                {tradeType.toUpperCase()} {crypto.symbol}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradient: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 16,
    color: '#ffffff',
  },
  cryptoInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  cryptoHeader: {
    flex: 1,
  },
  cryptoSymbol: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  cryptoName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  currentPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 4,
  },
  priceChange: {
    fontSize: 14,
    fontWeight: '600',
  },
  tradeTypeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  tradeTypeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  buyButton: {
    backgroundColor: 'rgba(0, 212, 170, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 170, 0.5)',
  },
  sellButton: {
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.5)',
  },
  tradeTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  buyButtonText: {
    color: '#00d4aa',
  },
  sellButtonText: {
    color: '#ff6b6b',
  },
  orderTypeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  orderTypeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
  },
  activeOrderType: {
    backgroundColor: 'rgba(247, 147, 26, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(247, 147, 26, 0.5)',
  },
  orderTypeText: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  activeOrderTypeText: {
    color: '#f7931a',
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  quickAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickAmountButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  quickAmountText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '500',
  },
  tradeButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buyTradeButton: {
    backgroundColor: '#00d4aa',
  },
  sellTradeButton: {
    backgroundColor: '#ff6b6b',
  },
  tradeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});

export default QuickTradeModal; 