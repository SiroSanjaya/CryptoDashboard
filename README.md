# 🚀 Crypto Dashboard - React Native

A beautiful and modern cryptocurrency dashboard built with React Native. This app showcases advanced UI/UX design with gradient backgrounds, smooth animations, and a professional portfolio tracking interface.

## ✨ Features

- **Beautiful UI/UX Design**
  - Gradient backgrounds and modern card designs
  - Smooth animations and transitions
  - Dark theme with professional color scheme
  - Custom components with glassmorphism effects

- **Portfolio Management**
  - Real-time portfolio value tracking
  - 24h change indicators with color coding
  - Holdings overview with detailed statistics
  - Market cap and volume information

- **Market Overview**
  - Top cryptocurrencies listing
  - Price change indicators
  - Market statistics display
  - Interactive crypto cards

- **Modern Components**
  - Custom header with gradient background
  - Animated portfolio summary cards
  - Interactive crypto cards with detailed stats
  - Tab navigation between Portfolio and Market views

## 🎨 Design Highlights

- **Gradient Backgrounds**: Beautiful linear gradients throughout the app
- **Glassmorphism Effects**: Modern glass-like UI elements
- **Color-coded Changes**: Green for positive, red for negative changes
- **Professional Typography**: Clean and readable text hierarchy
- **Smooth Animations**: Subtle animations for better user experience
- **Responsive Design**: Works perfectly on different screen sizes

## 📱 Screenshots

The app features:
- **Dashboard Screen**: Main interface with portfolio and market tabs
- **Portfolio View**: Shows user's holdings and total portfolio value
- **Market View**: Displays top cryptocurrencies with live data
- **Interactive Cards**: Tap to view detailed information

## 🛠️ Tech Stack

- **React Native 0.80.2**
- **TypeScript** for type safety
- **react-native-linear-gradient** for beautiful gradients
- **react-native-vector-icons** for icons
- **Custom Components** for unique UI elements

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CryptoDashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the app**

   **For Android:**
   ```bash
   npx react-native run-android
   ```

   **For iOS:**
   ```bash
   npx react-native run-ios
   ```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Custom header with gradient
│   ├── CryptoCard.tsx  # Individual crypto cards
│   └── PortfolioSummary.tsx # Portfolio overview card
├── screens/            # App screens
│   └── DashboardScreen.tsx # Main dashboard screen
├── utils/              # Utility functions and data
│   └── mockData.ts     # Mock crypto data
└── assets/             # Images and other assets
```

## 🎯 Key Components

### Header Component
- Gradient background with decorative elements
- Menu and notification buttons
- Professional typography

### Portfolio Summary
- Beautiful gradient card design
- Animated value displays
- Color-coded change indicators
- Decorative background elements

### Crypto Cards
- Individual crypto information cards
- Gradient backgrounds based on performance
- Detailed market statistics
- Interactive touch feedback

## 🎨 Customization

### Colors
The app uses a professional dark theme with:
- Primary: `#0a0a0a` (Background)
- Secondary: `#1a1a2e` (Cards)
- Accent: `#667eea` (Highlights)
- Success: `#22c55e` (Positive changes)
- Error: `#ef4444` (Negative changes)

### Gradients
- Header: `['#0f0f23', '#1a1a2e', '#16213e']`
- Portfolio: `['#667eea', '#764ba2', '#f093fb']`
- Cards: Dynamic based on performance

## 🔧 Development

### Adding New Features
1. Create new components in `src/components/`
2. Add screens in `src/screens/`
3. Update mock data in `src/utils/mockData.ts`
4. Test on both Android and iOS

### Styling Guidelines
- Use consistent spacing (8px, 16px, 24px)
- Maintain color consistency
- Follow the established component patterns
- Use gradients for visual appeal

## 📈 Future Enhancements

- [ ] Real-time API integration
- [ ] Charts and graphs
- [ ] Push notifications
- [ ] User authentication
- [ ] Transaction history
- [ ] Price alerts
- [ ] Portfolio analytics
- [ ] News feed integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React Native community
- Design inspiration from modern crypto apps
- Gradient design patterns
- Professional UI/UX principles

---

**Built with ❤️ using React Native**
