import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface CryptoLogoProps {
  symbol: string;
  name: string;
  size?: number;
}

const CryptoLogo: React.FC<CryptoLogoProps> = ({ symbol, name, size = 40 }) => {
  // Define colors for different cryptocurrencies
  const getCryptoColors = (symbol: string) => {
    const colors: { [key: string]: string[] } = {
      'BTC': ['#F7931A', '#FFD700'],
      'ETH': ['#627EEA', '#4F46E5'],
      'BNB': ['#F3BA2F', '#F7931A'],
      'ADA': ['#0033AD', '#0033AD'],
      'SOL': ['#9945FF', '#14F195'],
      'DOT': ['#E6007A', '#E6007A'],
      'AVAX': ['#E84142', '#E84142'],
      'MATIC': ['#8247E5', '#8247E5'],
      'LINK': ['#2A5ADA', '#2A5ADA'],
      'UNI': ['#FF007A', '#FF007A'],
      'ATOM': ['#2E3148', '#2E3148'],
      'LTC': ['#BFBBBF', '#BFBBBF'],
      'XRP': ['#23292F', '#23292F'],
      'BCH': ['#0AC18E', '#0AC18E'],
      'DOGE': ['#C2A633', '#C2A633'],
    };

    return colors[symbol] || ['#667eea', '#764ba2'];
  };

  const colors = getCryptoColors(symbol);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <LinearGradient
        colors={colors}
        style={[styles.logo, { width: size, height: size, borderRadius: size / 2 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[styles.symbol, { fontSize: size * 0.4 }]}>
          {symbol.slice(0, 2)}
        </Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  symbol: {
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default CryptoLogo; 