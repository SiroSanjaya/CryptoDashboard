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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { mockCryptoData, mockPortfolioData, mockNewsData } from '../utils/mockData';
import PortfolioSummary from '../components/PortfolioSummary';
import CryptoCard from '../components/CryptoCard';
import MarketCryptoCard from '../components/MarketCryptoCard';
import NewsFeed from '../components/NewsFeed';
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

  const handleMenuPress = () => {
    setShowMenuModal(true);
  };

  const handleNotificationPress = () => {
    setShowNotificationModal(true);
  };

  const handleCryptoPress = (crypto: any) => {
    setSelectedCrypto(crypto);
    setShowCryptoModal(true);
  };

  const handleNewsPress = (news: any) => {
    setSelectedNews(news);
    setShowNewsModal(true);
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
            <PortfolioSummary portfolio={mockPortfolioData} />
            
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Holdings</Text>
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>

            {mockPortfolioData.holdings.map((holding) => (
              <CryptoCard
                key={holding.id}
                crypto={holding}
                onPress={() => handleCryptoPress(holding)}
                onLongPress={() => handleCryptoLongPress(holding)}
              />
            ))}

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

            {filteredCryptoData.map((crypto) => (
              <MarketCryptoCard
                key={crypto.id}
                crypto={crypto}
                onPress={() => handleCryptoPress(crypto)}
              />
            ))}
          </>
        );

      case 'trades':
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📊</Text>
            <Text style={styles.emptyStateTitle}>Trade History</Text>
            <Text style={styles.emptyStateText}>
              Your trading history will appear here. Start trading to see your activity.
            </Text>
            <TouchableOpacity style={styles.emptyStateButton} onPress={() => showToast('Trade feature coming soon!', 'info')}>
              <Text style={styles.emptyStateButtonText}>Start Trading</Text>
            </TouchableOpacity>
          </View>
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
            <NewsFeed news={mockNewsData} onNewsPress={handleNewsPress} />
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
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={handleMenuPress} style={styles.headerButton}>
            <Text style={styles.headerButtonText}>☰</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Crypto Dashboard</Text>
          <TouchableOpacity onPress={handleNotificationPress} style={styles.headerButton}>
            <Text style={styles.headerButtonText}>🔔</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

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
     </View>
   );
 };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtonText: {
    fontSize: 18,
    color: '#ffffff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
  },
  tabText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#667eea',
  },
  scrollView: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  viewAllText: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '500',
  },
  sectionActions: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  refreshText: {
    fontSize: 18,
  },
  lastUpdatedContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  lastUpdatedText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    fontStyle: 'italic',
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    padding: 0,
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  clearButtonText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  searchResults: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 8,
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
    fontSize: 60,
    marginBottom: 20,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  emptyStateButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyStateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabText: {
    fontSize: 24,
  },
  alertItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  alertCrypto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  alertPrice: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
  },
  alertType: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  emptyAlerts: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyAlertsText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  emptyAlertsSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
  },
});

export default DashboardScreen; 