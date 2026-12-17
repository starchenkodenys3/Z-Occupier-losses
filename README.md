# 🇺🇦 Enemy Combat Losses Tracker (Втрати окупанта)

A mobile application built with **React Native (Expo)** and **TypeScript** for tracking daily enemy combat losses based on official data from the General Staff of the Armed Forces of Ukraine.
[![Download APK](https://shields.io)](https://github.com/starchenkodenys3/Z-Occupier-losses/releases/latest)

---

## ✨ Features

- **Daily Summary (`Home`):**
  - Displays total combat losses and daily increases across all personnel and military equipment categories.
  - Tracks the current day of the full-scale war.
  - Quick day-by-day navigation (`<` / `>`) and arbitrary date selection via the native system date picker (`DateTimePicker`).
- **Interactive Calendar (`Calendar`):**
  - Select any date starting from `February 24, 2022` with future dates disabled.
  - Compact `3×5` tile grid displaying statistics for the selected date.
  - Full localization of month and weekday names inside the calendar.
- **Personalization & Settings (`Settings`):**
  - **Multi-language Support (`UA` / `EN`):** Instant translation of the entire UI, date formats, calendar labels, and dynamic category terms fetched from the API.
  - **Theme Switching:** Light (Blue & Yellow) and Dark (Red & Black) color palettes.
  - **Persistent Storage:** Selected language and theme preferences are saved locally via `AsyncStorage` and restored on app launch, with a one-tap reset to defaults.
- **About (`About`):**
  - Project overview, links to official data sources, and developer information.

---

## 📱 Screenshots

|                                  Home (Light)                                  |                                  Home (Dark)                                  |                                  Calendar                                  |                                  Settings                                  |
| :----------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :------------------------------------------------------------------------: | :------------------------------------------------------------------------: |
| <img src="./assets/screenshots/home-light.jpg" width="210" alt="Home Light" /> | <img src="./assets//screenshots/home-dark.jpg" width="210" alt="Home Dark" /> | <img src="./assets/screenshots/calendar.jpg" width="210" alt="Calendar" /> | <img src="./assets/screenshots/settings.jpg" width="210" alt="Settings" /> |

---

## 🛠 Tech Stack

- **Core:** React Native, Expo SDK, TypeScript
- **State Management:** Redux Toolkit (`createSlice`, `createAsyncThunk`), React Redux
- **Navigation:** React Navigation (`@react-navigation/bottom-tabs`)
- **Networking:** Axios (integrated with the `russianwarship.rip/api/v2` REST API)
- **Storage:** `@react-native-async-storage/async-storage`
- **UI & Graphics:**
  - `expo-linear-gradient` — theme background gradients
  - `react-native-svg` — rendering vector category icons from the API
  - `react-native-calendars` — interactive calendar component
  - `@react-native-community/datetimepicker` — native date picker
  - `@expo/vector-icons` (FontAwesome) — navigation and UI icons

---

## 📁 Project Architecture

```text
src/
├── api/             # Axios instance configuration (client.ts)
├── commons/         # Reusable wrappers and shared TypeScript types (ScreenWrapper, types.ts)
├── hooks/           # Custom hooks: useTheme and useTranslation
├── locales/         # UI translation dictionaries (translations.ts)
├── pages/           # App screens (HomePage, Calendar, Settings, AboutPage) and local components
├── redux/           # Store, typed hooks, stats & settings slices, and async thunks
├── styles/          # Shared reusable styles (commonStyles.ts)
├── theme/           # Light and dark theme color palettes (colors.ts)
└── utils/           # Date formatting helper functions (dateUtils.ts)
```

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/starchenkodenys3/Z-Occupier-losses.git
   cd Z-Occupier-losses
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the Expo development server:**
   ```bash
   npx expo start
   ```
4. Scan the QR code in the **Expo Go** app on Android or iOS (ensure your computer and mobile device are on the same Wi-Fi network).

---

## 📲 Download & Build Android APK

You can download the pre-built `.apk` directly from the [GitHub Releases](https://github.com/starchenkodenys3/Z-Occupier-losses/releases/latest) page or build it yourself via Expo Application Services:

```bash
eas build -p android --profile preview
```

---

## 👨‍💻 Author

**Denys Starchenko**
