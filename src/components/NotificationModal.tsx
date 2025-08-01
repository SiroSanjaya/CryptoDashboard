import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface NotificationModalProps {
  onClose: () => void;
  onNotificationAction: (action: string) => void;
}

const NotificationModal: React.FC<NotificationModalProps> = ({ onClose, onNotificationAction }) => {
  const notifications = [
    {
      id: '1',
      type: 'price-alert',
      icon: '📈',
      title: 'Bitcoin Price Alert',
      message: 'BTC has reached your target price of $45,000',
      time: '2 minutes ago',
      isRead: false,
      action: 'view-btc',
    },
    {
      id: '2',
      type: 'portfolio',
      icon: '💰',
      title: 'Portfolio Update',
      message: 'Your portfolio has increased by 5.2% today',
      time: '1 hour ago',
      isRead: false,
      action: 'view-portfolio',
    },
    {
      id: '3',
      type: 'news',
      icon: '📰',
      title: 'Market News',
      message: 'New regulatory updates for crypto trading',
      time: '3 hours ago',
      isRead: true,
      action: 'view-news',
    },
    {
      id: '4',
      type: 'security',
      icon: '🔒',
      title: 'Security Alert',
      message: 'New login detected from unknown device',
      time: '5 hours ago',
      isRead: false,
      action: 'security-check',
    },
    {
      id: '5',
      type: 'system',
      icon: '⚙️',
      title: 'App Update',
      message: 'New version available with improved features',
      time: '1 day ago',
      isRead: true,
      action: 'update-app',
    },
  ];

  const getNotificationStyle = (type: string) => {
    switch (type) {
      case 'price-alert':
        return { backgroundColor: 'rgba(34, 197, 94, 0.2)', borderColor: 'rgba(34, 197, 94, 0.3)' };
      case 'portfolio':
        return { backgroundColor: 'rgba(102, 126, 234, 0.2)', borderColor: 'rgba(102, 126, 234, 0.3)' };
      case 'news':
        return { backgroundColor: 'rgba(251, 191, 36, 0.2)', borderColor: 'rgba(251, 191, 36, 0.3)' };
      case 'security':
        return { backgroundColor: 'rgba(239, 68, 68, 0.2)', borderColor: 'rgba(239, 68, 68, 0.3)' };
      default:
        return { backgroundColor: 'rgba(156, 163, 175, 0.2)', borderColor: 'rgba(156, 163, 175, 0.3)' };
    }
  };

  const handleNotificationPress = (action: string) => {
    onNotificationAction(action);
    onClose();
  };

  const handleMarkAllRead = () => {
    // In a real app, this would mark all notifications as read
    onNotificationAction('mark-all-read');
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
          <Text style={styles.title}>Notifications</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.markAllButton} onPress={handleMarkAllRead}>
              <Text style={styles.markAllText}>Mark All Read</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.notificationsContainer} showsVerticalScrollIndicator={false}>
          {notifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              style={[
                styles.notificationItem,
                getNotificationStyle(notification.type),
                !notification.isRead && styles.unreadNotification,
              ]}
              onPress={() => handleNotificationPress(notification.action)}
            >
              <View style={styles.notificationIcon}>
                <Text style={styles.iconText}>{notification.icon}</Text>
              </View>
              <View style={styles.notificationContent}>
                <View style={styles.notificationHeader}>
                  <Text style={styles.notificationTitle}>{notification.title}</Text>
                  {!notification.isRead && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.notificationMessage}>{notification.message}</Text>
                <Text style={styles.notificationTime}>{notification.time}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {notifications.filter(n => !n.isRead).length} unread notifications
          </Text>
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  markAllButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  markAllText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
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
  notificationsContainer: {
    flex: 1,
    padding: 20,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  unreadNotification: {
    borderWidth: 2,
    borderColor: '#667eea',
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 18,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#667eea',
  },
  notificationMessage: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 16,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  arrow: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.4)',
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

export default NotificationModal; 