import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CryptoData, formatCurrency, formatPercentage } from '../utils/mockData';

interface TradingFeaturesProps {
  selectedCrypto?: CryptoData;
  onTrade?: (tradeData: any) => void;
}

interface TradeData {
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  orderType: 'market' | 'limit' | 'stop';
  limitPrice?: number;
  stopPrice?: number;
}

const TradingFeatures: React.FC<TradingFeaturesProps> = ({
  selectedCrypto,
  onTrade,
}) => {
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'market' | 'limit' | 'stop'>('market');
  const [amount, setAmount] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [stopPrice, setStopPrice] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleTrade = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    if (orderType === 'limit' && (!limitPrice || parseFloat(limitPrice) <= 0)) {
      Alert.alert('Invalid Limit Price', 'Please enter a valid limit price');
      return;
    }

    if (orderType === 'stop' && (!stopPrice || parseFloat(stopPrice) <= 0)) {
      Alert.alert('Invalid Stop Price', 'Please enter a valid stop price');
      return;
    }

    setShowConfirmation(true);
  };

  const confirmTrade = () => {
    const tradeData: TradeData = {
      type: tradeType,
      amount: parseFloat(amount),
      price: selectedCrypto?.price || 0,
      orderType,
      limitPrice: orderType === 'limit' ? parseFloat(limitPrice) : undefined,
      stopPrice: orderType === 'stop' ? parseFloat(stopPrice) : undefined,
    };

    onTrade?.(tradeData);
    setShowTradeModal(false);
    setShowConfirmation(false);
    resetForm();
    
    Alert.alert(
      'Trade Executed',
      `${tradeType.toUpperCase()} order placed for ${amount} ${selectedCrypto?.symbol}`,
      [{ text: 'OK' }]
    );
  };

  const resetForm = () => {
    setAmount('');
    setLimitPrice('');
    setStopPrice('');
    setTradeType('buy');
    setOrderType('market');
  };

  const getTradeButtonColor = () => {
    return tradeType === 'buy' ? '#00d4aa' : '#ff6b6b';
  };

  const getOrderTypeColor = () => {
    switch (orderType) {
      case 'market': return '#667eea';
      case 'limit': return '#ffa726';
      case 'stop': return '#ff6b6b';
      default: return '#667eea';
    }
  };

  const calculateTotal = () => {
    const amountValue = parseFloat(amount) || 0;
    const price = selectedCrypto?.price || 0;
    return amountValue * price;
  };

  const getTradingInsights = () => {
    if (!selectedCrypto) return [];
    
    const insights = [];
    const change24h = selectedCrypto.changePercent24h;
    
    if (change24h > 5) {
      insights.push('🚀 Strong upward momentum');
    } else if (change24h < -5) {
      insights.push('📉 Significant downward pressure');
    }
    
    if (selectedCrypto.volume24h > 1000000000) {
      insights.push('💧 High trading volume');
    }
    
    if (Math.abs(change24h) < 1) {
      insights.push('⚖️ Stable price movement');
    }
    
    return insights;
  };

  return (
    <View style={styles.container}>
      {/* Quick Trade Buttons */}
      <View style={styles.quickTradeContainer}>
        <TouchableOpacity
          style={[styles.quickTradeButton, { backgroundColor: '#00d4aa' }]}
          onPress={() => {
            setTradeType('buy');
            setShowTradeModal(true);
          }}
        >
          <Text style={styles.quickTradeText}>Buy {selectedCrypto?.symbol}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.quickTradeButton, { backgroundColor: '#ff6b6b' }]}
          onPress={() => {
            setTradeType('sell');
            setShowTradeModal(true);
          }}
        >
          <Text style={styles.quickTradeText}>Sell {selectedCrypto?.symbol}</Text>
        </TouchableOpacity>
      </View>

      {/* Trading Insights */}
      <View style={styles.insightsContainer}>
        <Text style={styles.insightsTitle}>Trading Insights</Text>
        {getTradingInsights().map((insight, index) => (
          <View key={index} style={styles.insightItem}>
            <Text style={styles.insightText}>{insight}</Text>
          </View>
        ))}
      </View>

      {/* Order Types */}
      <View style={styles.orderTypesContainer}>
        <Text style={styles.sectionTitle}>Order Types</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[
              styles.orderTypeButton,
              { backgroundColor: orderType === 'market' ? getOrderTypeColor() : 'rgba(255, 255, 255, 0.1)' }
            ]}
            onPress={() => setOrderType('market')}
          >
            <Text style={styles.orderTypeText}>Market</Text>
            <Text style={styles.orderTypeDesc}>Instant execution</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.orderTypeButton,
              { backgroundColor: orderType === 'limit' ? getOrderTypeColor() : 'rgba(255, 255, 255, 0.1)' }
            ]}
            onPress={() => setOrderType('limit')}
          >
            <Text style={styles.orderTypeText}>Limit</Text>
            <Text style={styles.orderTypeDesc}>Set price target</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.orderTypeButton,
              { backgroundColor: orderType === 'stop' ? getOrderTypeColor() : 'rgba(255, 255, 255, 0.1)' }
            ]}
            onPress={() => setOrderType('stop')}
          >
            <Text style={styles.orderTypeText}>Stop Loss</Text>
            <Text style={styles.orderTypeDesc}>Risk management</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Trade Modal */}
      <Modal
        visible={showTradeModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowTradeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={['#1a1a2e', '#16213e', '#0f3460']}
              style={styles.modalGradient}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {tradeType.toUpperCase()} {selectedCrypto?.symbol}
                </Text>
                <TouchableOpacity
                  onPress={() => setShowTradeModal(false)}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalBody}>
                {/* Order Type Selection */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Order Type</Text>
                  <View style={styles.orderTypeSelector}>
                    {(['market', 'limit', 'stop'] as const).map((type) => (
                      <TouchableOpacity
                        key={type}
                        style={[
                          styles.orderTypeOption,
                          { backgroundColor: orderType === type ? getOrderTypeColor() : 'rgba(255, 255, 255, 0.1)' }
                        ]}
                        onPress={() => setOrderType(type)}
                      >
                        <Text style={styles.orderTypeOptionText}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Amount Input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Amount ({selectedCrypto?.symbol})</Text>
                  <TextInput
                    style={styles.textInput}
                    value={amount}
                    onChangeText={setAmount}
                    placeholder="0.00"
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    keyboardType="numeric"
                  />
                </View>

                {/* Limit Price Input */}
                {orderType === 'limit' && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Limit Price (USD)</Text>
                    <TextInput
                      style={styles.textInput}
                      value={limitPrice}
                      onChangeText={setLimitPrice}
                      placeholder="0.00"
                      placeholderTextColor="rgba(255, 255, 255, 0.5)"
                      keyboardType="numeric"
                    />
                  </View>
                )}

                {/* Stop Price Input */}
                {orderType === 'stop' && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Stop Price (USD)</Text>
                    <TextInput
                      style={styles.textInput}
                      value={stopPrice}
                      onChangeText={setStopPrice}
                      placeholder="0.00"
                      placeholderTextColor="rgba(255, 255, 255, 0.5)"
                      keyboardType="numeric"
                    />
                  </View>
                )}

                {/* Total Calculation */}
                <View style={styles.totalContainer}>
                  <Text style={styles.totalLabel}>Total Value</Text>
                  <Text style={styles.totalValue}>{formatCurrency(calculateTotal())}</Text>
                </View>

                {/* Current Price Info */}
                <View style={styles.priceInfo}>
                  <Text style={styles.priceLabel}>Current Price</Text>
                  <Text style={styles.priceValue}>
                    {formatCurrency(selectedCrypto?.price || 0)}
                  </Text>
                  <Text style={[
                    styles.priceChange,
                    { color: (selectedCrypto?.changePercent24h || 0) >= 0 ? '#00d4aa' : '#ff6b6b' }
                  ]}>
                    {(selectedCrypto?.changePercent24h || 0) >= 0 ? '+' : ''}
                    {formatPercentage(selectedCrypto?.changePercent24h || 0)}
                  </Text>
                </View>
              </ScrollView>

              <View style={styles.modalFooter}>
                <TouchableOpacity
                  style={[styles.tradeButton, { backgroundColor: getTradeButtonColor() }]}
                  onPress={handleTrade}
                >
                  <Text style={styles.tradeButtonText}>
                    {tradeType.toUpperCase()} {selectedCrypto?.symbol}
                  </Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </Modal>

      {/* Confirmation Modal */}
      <Modal
        visible={showConfirmation}
        animationType="fade"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.confirmationModal}>
            <LinearGradient
              colors={['#1a1a2e', '#16213e']}
              style={styles.confirmationGradient}
            >
              <Text style={styles.confirmationTitle}>Confirm Trade</Text>
              <Text style={styles.confirmationText}>
                Are you sure you want to {tradeType} {amount} {selectedCrypto?.symbol}?
              </Text>
              <Text style={styles.confirmationTotal}>
                Total: {formatCurrency(calculateTotal())}
              </Text>
              
              <View style={styles.confirmationButtons}>
                <TouchableOpacity
                  style={[styles.confirmationButton, { backgroundColor: '#ff6b6b' }]}
                  onPress={() => setShowConfirmation(false)}
                >
                  <Text style={styles.confirmationButtonText}>Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.confirmationButton, { backgroundColor: getTradeButtonColor() }]}
                  onPress={confirmTrade}
                >
                  <Text style={styles.confirmationButtonText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  quickTradeContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  quickTradeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  quickTradeText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  insightsContainer: {
    marginBottom: 20,
  },
  insightsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  insightItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  insightText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  orderTypesContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  orderTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 12,
    minWidth: 100,
    alignItems: 'center',
  },
  orderTypeText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  orderTypeDesc: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  modalGradient: {
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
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
  closeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalBody: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
    fontWeight: '500',
  },
  orderTypeSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  orderTypeOption: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  orderTypeOptionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  totalContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  priceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  priceLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  priceChange: {
    fontSize: 12,
    fontWeight: '500',
  },
  modalFooter: {
    marginTop: 20,
  },
  tradeButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  tradeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  confirmationModal: {
    width: '80%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  confirmationGradient: {
    padding: 24,
    alignItems: 'center',
  },
  confirmationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
  },
  confirmationText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 12,
  },
  confirmationTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 20,
  },
  confirmationButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  confirmationButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmationButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default TradingFeatures; 