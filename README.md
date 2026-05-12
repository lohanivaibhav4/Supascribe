# 📱 Supascribe

> **Manage your subscriptions with elegance**  
> A modern, intuitive mobile app for tracking and managing all your subscriptions in one beautiful place.

---

## ✨ Features

### 🏠 Smart Dashboard

Get a comprehensive overview of all your subscriptions at a glance. View upcoming payments, active services, and spending analytics on your personalized home screen.

### ➕ Quick Add Subscriptions

Effortlessly add new subscriptions with an intuitive interface. Capture all the details you need—from billing cycles to renewal dates—in seconds.

### 🎯 Subscription Management

Take full control of your subscriptions. Edit details, track renewal dates, set payment reminders, and organize subscriptions by category.

### ⚙️ Customizable Settings

Tailor the app to your preferences with comprehensive settings. Choose your currency, notification preferences, and display themes.

### 🎨 Modern Design

Built with a sleek, modern interface that's delightful to use. Optimized for both light and dark modes with smooth animations and intuitive navigation.

---

## 🛠️ Tech Stack

| Technology            | Purpose                                  |
| --------------------- | ---------------------------------------- |
| **React Native**      | Cross-platform mobile development        |
| **Expo**              | Modern development workflow & deployment |
| **TypeScript**        | Type-safe development                    |
| **Expo Router**       | File-based routing & navigation          |
| **React Context API** | State management                         |
| **React 19**          | Latest React features                    |

---

## 📦 Project Structure

```
Supascribe/
├── app/                          # Application screens & routes
│   ├── _layout.tsx              # Root layout
│   ├── index.tsx                # Home screen
│   └── (tabs)/                  # Tab navigation
│       ├── home.tsx             # Dashboard
│       ├── add.tsx              # Add subscription
│       ├── manage.tsx           # Manage subscriptions
│       └── settings.tsx         # App settings
│
├── context/                      # State management
│   ├── SettingsContext.tsx      # App settings state
│   └── SubscriptionContext.tsx  # Subscription management state
│
├── assets/                       # Images & static files
│   └── images/                  # App icons & graphics
│
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript configuration
└── eslint.config.js             # Code quality rules
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Expo CLI** (optional)

### Installation

1. **Clone & Install**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm start
   ```

3. **Run on Your Device**
   - **iOS Simulator**: Press `i`
   - **Android Emulator**: Press `a`
   - **Expo Go**: Scan the QR code with your phone
   - **Web**: Press `w`

### Available Scripts

| Script            | Purpose                  |
| ----------------- | ------------------------ |
| `npm start`       | Start development server |
| `npm run ios`     | Open iOS simulator       |
| `npm run android` | Open Android emulator    |
| `npm run web`     | Run in web browser       |
| `npm run lint`    | Check code quality       |

---

## 📱 Supported Platforms

- ✅ **iOS** (13.4+)
- ✅ **Android** (5.0+)
- ✅ **Web** (Limited functionality)

---

## 🎯 Key Contexts

### SubscriptionContext

Manages all subscription-related state and operations:

- Add, edit, delete subscriptions
- Track subscription details
- Calculate total spending

### SettingsContext

Handles user preferences:

- Theme settings (light/dark mode)
- Currency selection
- Notification preferences
- Display preferences

---

## 📚 Learn More

- [Expo Documentation](https://docs.expo.dev/) - Complete guide to building with Expo
- [React Native Docs](https://reactnative.dev/) - Core framework documentation
- [Expo Router](https://docs.expo.dev/routing/introduction/) - File-based routing system
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Type safety guide

---

## 🤝 Contributing

We welcome contributions! Feel free to:

- Report issues
- Suggest features
- Submit pull requests

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

**Made with ❤️ for subscription management**

[Report an Issue](../../issues) · [Request a Feature](../../issues) · [View Documentation](#)

</div>
