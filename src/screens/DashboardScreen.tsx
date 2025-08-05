import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { mockCryptoData, mockPortfolioData, mockNewsData } from '../utils/mockData';
import PortfolioSummary from '../components/PortfolioSummary';
import CryptoCard from '../components/CryptoCard';

import MarketCryptoCard from '../components/MarketCryptoCard';
import NewsFeed from '../components/NewsFeed';
import EnhancedNewsFeed from '../components/EnhancedNewsFeed';
import Modal from '../components/Modal';
import NewsDetailCard from '../components/NewsDetailCard';
import CryptoDetailCard from '../components/CryptoDetailCard';
import MarketStats from '../components/MarketStats';
import TrendingCrypto from '../components/TrendingCrypto';
import WatchlistCard from '../components/WatchlistCard';
import NotificationToast from '../components/NotificationToast';
import QuickSettings from '../components/QuickSettings';
import OnboardingCard from '../components/OnboardingCard';
import MenuModal from '../components/MenuModal';
import NotificationModal from '../components/NotificationModal';
import PriceAlertModal from '../components/PriceAlertModal';
import InteractiveChart from '../components/InteractiveChart';
import EnhancedPortfolioAnalytics from '../components/EnhancedPortfolioAnalytics';
import TradingFeatures from '../components/TradingFeatures';
import TradingViewChart from '../components/TradingViewChart';
import CollapsiblePortfolio from '../components/CollapsiblePortfolio';
import CompactNavigation from '../components/CompactNavigation';
import EnhancedMarketCard from '../components/EnhancedMarketCard';
import QuickTradeModal from '../components/QuickTradeModal';
import PortfolioAnalytics from '../components/PortfolioAnalytics';
import NewsDetailScreen from '../components/NewsDetailScreen';
import CryptoDetailScreen from '../components/CryptoDetailScreen';

const DashboardScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'portfolio' | 'market' | 'trades' | 'news' | 'charts'>('portfolio');
  const [selectedCrypto, setSelectedCrypto] = useState<any>(null);
  const [selectedNews, setSelectedNews] = useState<any>(null);
  const [showCryptoModal, setShowCryptoModal] = useState(false);
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState<'success' | 'error' | 'warning' | 'info'>('success');
  const [showQuickSettings, setShowQuickSettings] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showPriceAlertModal, setShowPriceAlertModal] = useState(false);
  const [selectedCryptoForAlert, setSelectedCryptoForAlert] = useState<any>(null);
  const [priceAlerts, setPriceAlerts] = useState<any[]>([]);
  const [showQuickTradeModal, setShowQuickTradeModal] = useState(false);
  const [selectedCryptoForTrade, setSelectedCryptoForTrade] = useState<any>(null);
  const [showNewsDetail, setShowNewsDetail] = useState(false);
  const [showCryptoDetail, setShowCryptoDetail] = useState(false);

  const handleMenuPress = () => {
    setShowMenuModal(true);
  };

  const handleNotificationPress = () => {
    setShowNotificationModal(true);
  };

  const handleCryptoPress = (crypto: any) => {
    setSelectedCrypto(crypto);
    setShowCryptoDetail(true);
  };

  const handleNewsPress = (news: any) => {
    setSelectedNews(news);
    setShowNewsDetail(true);
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setLastUpdated(new Date());
      setRefreshing(false);
      showToast('Data refreshed successfully!', 'success');
    }, 2000);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    setNotificationMessage(message);
    setNotificationType(type);
    setShowNotification(true);
  };

  const handleSettingChange = (setting: string, value: any) => {
    showToast(`${setting} setting updated!`, 'success');
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    showToast('Welcome to Crypto Dashboard!', 'success');
  };

  const handleOnboardingSkip = () => {
    setShowOnboarding(false);
    showToast('You can always access help from settings!', 'info');
  };

  const handleMenuAction = (action: string) => {
    showToast(`${action} feature coming soon!`, 'info');
  };

  const handleNotificationAction = (action: string) => {
    showToast(`${action} action triggered!`, 'success');
  };

  const handleSetPriceAlert = (alert: any) => {
    setPriceAlerts([...priceAlerts, alert]);
    showToast(`Price alert set for ${alert.cryptoSymbol}!`, 'success');
  };

  const handleCryptoLongPress = (crypto: any) => {
    setSelectedCryptoForAlert(crypto);
    setShowPriceAlertModal(true);
  };

  const handleQuickTrade = (crypto: any) => {
    setSelectedCryptoForTrade(crypto);
    setShowQuickTradeModal(true);
  };

  // Filter crypto data based on search query
  const filteredCryptoData = mockCryptoData.filter(crypto =>
    crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get top gainers and losers
  const topGainers = mockCryptoData
    .filter(crypto => crypto.change24h > 0)
    .sort((a, b) => b.change24h - a.change24h)
    .slice(0, 5);

  const topLosers = mockCryptoData
    .filter(crypto => crypto.change24h < 0)
    .sort((a, b) => a.change24h - b.change24h)
    .slice(0, 5);

  // Mock watchlist data
  const watchlistData = mockCryptoData.slice(0, 3);

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return date.toLocaleDateString();
  };

  const renderTabContent = () => {
    switch (selectedTab) {
      case 'portfolio':
        return (
          <>
            <CollapsiblePortfolio 
              portfolio={mockPortfolioData}
              onViewDetails={() => showToast('Portfolio details coming soon!', 'info')}
              onViewAllHoldings={() => showToast('All holdings view coming soon!', 'info')}
            />

            <PortfolioAnalytics 
              portfolio={{
                totalValue: 25000,
                totalInvested: 22000,
                totalProfit: 3000,
                profitPercentage: 13.64,
                bestPerformer: {
                  symbol: 'ETH',
                  profit: 1200,
                  percentage: 28.4,
                },
                worstPerformer: {
                  symbol: 'ADA',
                  loss: -150,
                  percentage: -5.2,
                },
                riskScore: 45,
                diversificationScore: 72,
                monthlyPerformance: [2.1, -1.5, 4.2, 3.8, -0.9, 6.1, 2.3, -2.1, 5.4, 1.8, -0.7, 3.2],
              }}
            />

            <TradingViewChart 
              data={mockCryptoData}
              symbol="BTC"
              onTimeframeChange={(timeframe) => showToast(`Timeframe changed to ${timeframe}`, 'info')}
              onIndicatorToggle={(indicator) => showToast(`${indicator} indicator toggled`, 'info')}
            />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Watchlist</Text>
              <TouchableOpacity onPress={() => showToast('Watchlist feature coming soon!', 'info')}>
                <Text style={styles.viewAllText}>Manage</Text>
              </TouchableOpacity>
            </View>

            <WatchlistCard
              watchlist={watchlistData}
              onCryptoPress={handleCryptoPress}
              onAddToWatchlist={() => showToast('Added to watchlist!', 'success')}
            />
          </>
        );

      case 'market':
        return (
          <>
            {/* Market Overview */}
            <MarketStats
              totalMarketCap={2.1e12}
              totalVolume24h={85.2e9}
              btcDominance={48.2}
              activeCryptocurrencies={2295}
            />

            {/* Trending Section */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Trending</Text>
              <TouchableOpacity onPress={() => showToast('Trending data updated!', 'info')}>
                <Text style={styles.viewAllText}>Refresh</Text>
              </TouchableOpacity>
            </View>

            <TrendingCrypto
              gainers={topGainers}
              losers={topLosers}
              onCryptoPress={handleCryptoPress}
            />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top 100 Cryptocurrencies</Text>
              <View style={styles.sectionActions}>
                <TouchableOpacity>
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onRefresh}>
                  <Text style={styles.refreshText}>🔄</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Last Updated Indicator */}
            <View style={styles.lastUpdatedContainer}>
              <Text style={styles.lastUpdatedText}>
                Last updated: {formatLastUpdated(lastUpdated)}
              </Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <View style={styles.searchInputContainer}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search cryptocurrencies..."
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity
                    onPress={() => setSearchQuery('')}
                    style={styles.clearButton}
                  >
                    <Text style={styles.clearButtonText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
              {searchQuery.length > 0 && (
                <Text style={styles.searchResults}>
                  {filteredCryptoData.length} results found
                </Text>
              )}
            </View>

            {filteredCryptoData.map((crypto, index) => (
              <EnhancedMarketCard
                key={crypto.id}
                crypto={{
                  symbol: crypto.symbol,
                  name: crypto.name,
                  price: crypto.price,
                  change24h: crypto.change24h,
                  marketCap: crypto.marketCap,
                  volume24h: crypto.volume24h,
                  rank: index + 1,
                  icon: crypto.icon,
                }}
                onPress={() => handleCryptoPress(crypto)}
              />
            ))}
          </>
        );

      case 'trades':
        return (
          <>
            <TradingFeatures 
              selectedCrypto={selectedCrypto}
              onTrade={(tradeData) => {
                showToast(`Trade executed: ${tradeData.type} ${tradeData.amount} ${selectedCrypto?.symbol}`, 'success');
              }}
            />
            
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Trades</Text>
              <TouchableOpacity onPress={() => showToast('Trade history coming soon!', 'info')}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📊</Text>
              <Text style={styles.emptyStateTitle}>No Recent Trades</Text>
              <Text style={styles.emptyStateText}>
                Your trading history will appear here. Use the trading panel above to start trading.
              </Text>
            </View>
          </>
        );

      case 'news':
        return (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Crypto News</Text>
              <TouchableOpacity onPress={() => showToast('News refreshed!', 'success')}>
                <Text style={styles.viewAllText}>Refresh</Text>
              </TouchableOpacity>
            </View>
            <EnhancedNewsFeed news={mockNewsData} onNewsPress={handleNewsPress} />
          </>
        );

             case 'charts':
         return (
           <>
             <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitle}>Interactive Charts</Text>
               <TouchableOpacity onPress={() => showToast('Chart data refreshed!', 'success')}>
                 <Text style={styles.viewAllText}>Refresh</Text>
               </TouchableOpacity>
             </View>
             
             <InteractiveChart
               data={[45000, 46500, 43200, 47800, 49200, 48500, 51000, 49500, 52000, 53500]}
               labels={['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM']}
               isPositive={true}
               onTimeframeChange={(timeframe) => showToast(`${timeframe} timeframe selected!`, 'info')}
             />
             
             <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitle}>Price Alerts</Text>
               <TouchableOpacity onPress={() => showToast('Alert management coming soon!', 'info')}>
                 <Text style={styles.viewAllText}>Manage</Text>
               </TouchableOpacity>
             </View>
             
             {priceAlerts.length > 0 ? (
               priceAlerts.map((alert, index) => (
                 <View key={index} style={styles.alertItem}>
                   <Text style={styles.alertCrypto}>{alert.cryptoSymbol}</Text>
                   <Text style={styles.alertPrice}>${alert.targetPrice}</Text>
                   <Text style={styles.alertType}>{alert.alertType === 'above' ? 'Above' : 'Below'}</Text>
                 </View>
               ))
             ) : (
               <View style={styles.emptyAlerts}>
                 <Text style={styles.emptyAlertsText}>No price alerts set</Text>
                 <Text style={styles.emptyAlertsSubtext}>Long press on any crypto to set alerts</Text>
               </View>
             )}
           </>
         );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Compact Navigation */}
      <CompactNavigation 
        onSearch={(query) => showToast(`Searching for: ${query}`, 'info')}
        onMenuPress={handleMenuPress}
        onNotificationPress={handleNotificationPress}
        onProfilePress={() => showToast('Profile', 'info')}
      />

      {/* Tab Container */}
      <View style={styles.tabContainer}>
        {(['portfolio', 'market', 'trades', 'news', 'charts'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.activeTab]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#667eea"
            colors={["#667eea"]}
            progressBackgroundColor="rgba(255, 255, 255, 0.1)"
          />
        }
      >
        {renderTabContent()}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Crypto Detail Modal */}
      <Modal
        visible={showCryptoModal}
        onClose={() => setShowCryptoModal(false)}
        title="Crypto Details"
      >
        {selectedCrypto && (
          <CryptoDetailCard 
            crypto={selectedCrypto} 
            news={mockNewsData}
            onClose={() => setShowCryptoModal(false)}
          />
        )}
      </Modal>

      {/* News Detail Modal */}
      <Modal
        visible={showNewsModal}
        onClose={() => setShowNewsModal(false)}
        title=""
      >
        {selectedNews && <NewsDetailCard news={selectedNews} onClose={() => setShowNewsModal(false)} />}
      </Modal>

      {/* Notification Toast */}
      <NotificationToast
        visible={showNotification}
        message={notificationMessage}
        type={notificationType}
        onClose={() => setShowNotification(false)}
      />

      {/* Quick Settings Modal */}
      <Modal
        visible={showQuickSettings}
        onClose={() => setShowQuickSettings(false)}
        title=""
      >
        <QuickSettings
          onClose={() => setShowQuickSettings(false)}
          onSettingChange={handleSettingChange}
        />
      </Modal>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowQuickSettings(true)}
      >
        <Text style={styles.fabText}>⚙️</Text>
      </TouchableOpacity>

      {/* Onboarding Modal */}
      <Modal
        visible={showOnboarding}
        onClose={() => setShowOnboarding(false)}
        title=""
      >
        <OnboardingCard
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
        />
      </Modal>

      {/* Menu Modal */}
      <Modal
        visible={showMenuModal}
        onClose={() => setShowMenuModal(false)}
        title=""
      >
        <MenuModal
          onClose={() => setShowMenuModal(false)}
          onMenuAction={handleMenuAction}
        />
      </Modal>

             {/* Notification Modal */}
       <Modal
         visible={showNotificationModal}
         onClose={() => setShowNotificationModal(false)}
         title=""
       >
         <NotificationModal
           onClose={() => setShowNotificationModal(false)}
           onNotificationAction={handleNotificationAction}
         />
       </Modal>

       {/* Price Alert Modal */}
       <Modal
         visible={showPriceAlertModal}
         onClose={() => setShowPriceAlertModal(false)}
         title=""
       >
         {selectedCryptoForAlert && (
           <PriceAlertModal
             crypto={selectedCryptoForAlert}
             onClose={() => setShowPriceAlertModal(false)}
             onAlertSet={handleSetPriceAlert}
           />
         )}
       </Modal>

       {/* Quick Trade Modal */}
       <QuickTradeModal
         visible={showQuickTradeModal}
         onClose={() => setShowQuickTradeModal(false)}
         crypto={selectedCryptoForTrade || {
           symbol: 'BTC',
           name: 'Bitcoin',
           price: 43250.67,
           change24h: 2.98,
         }}
       />

       {/* News Detail Screen */}
       {selectedNews && (
         <NewsDetailScreen
           visible={showNewsDetail}
           news={selectedNews}
           onClose={() => setShowNewsDetail(false)}
         />
       )}

       {/* Crypto Detail Screen */}
       {selectedCrypto && (
         <CryptoDetailScreen
           visible={showCryptoDetail}
           crypto={selectedCrypto}
           onClose={() => setShowCryptoDetail(false)}
         />
       )}
     </SafeAreaView>
   );
 };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerButtonText: {
    fontSize: 16,
    color: '#ffffff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#111118',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
  },
  tabText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  activeTabText: {
    color: '#22c55e',
  },
  scrollView: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  viewAllText: {
    fontSize: 12,
    color: '#22c55e',
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  sectionActions: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  refreshText: {
    fontSize: 16,
  },
  lastUpdatedContainer: {
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  lastUpdatedText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.4)',
    fontStyle: 'italic',
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 10,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#ffffff',
    padding: 0,
  },
  clearButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 6,
  },
  clearButtonText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  searchResults: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 6,
    marginLeft: 4,
  },
  bottomSpacer: {
    height: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  emptyStateText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyStateButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  emptyStateButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  fabText: {
    fontSize: 20,
  },
  alertItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  alertCrypto: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  alertPrice: {
    fontSize: 12,
    color: '#22c55e',
    fontWeight: '600',
  },
  alertType: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  emptyAlerts: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyAlertsText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 6,
  },
  emptyAlertsSubtext: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.4)',
    textAlign: 'center',
  },
});

export default DashboardScreen; 