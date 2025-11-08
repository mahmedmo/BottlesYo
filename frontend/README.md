# BottlesYo Frontend

React Native mobile app for BottlesYo - connecting bottle creators with collectors.

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and build tools
- **Expo Router** - File-based navigation
- **TypeScript** - Type safety
- **React Native Maps** - Map integration
- **Expo Location** - GPS tracking
- **Expo Camera/Image Picker** - Photo capture

## Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (macOS) or Android Studio (for emulator)

### Installation

```bash
cd frontend
npm install
```

### Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your backend API URL (after deploying backend)

## Development

### Start Development Server

```bash
npm start
# or
npx expo start
```

This will open Expo DevTools in your browser.

### Run on Devices

**iOS Simulator (macOS only):**
```bash
npm run ios
# or press 'i' in the terminal
```

**Android Emulator:**
```bash
npm run android
# or press 'a' in the terminal
```

**Physical Device:**
- Install **Expo Go** app from App Store/Play Store
- Scan QR code from terminal or DevTools

### Development Tips

- Press `r` to reload the app
- Press `m` to toggle menu
- Shake device to open developer menu
- Use React Native Debugger for better debugging experience

## Project Structure

```
frontend/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Home screen
│   ├── map.tsx            # Map view screen
│   └── create-pin.tsx     # Create pin screen
├── components/            # Reusable components (TODO)
├── services/              # API and other services
│   └── api.ts            # API service layer
├── hooks/                 # Custom React hooks (TODO)
├── types/                 # TypeScript types
│   └── index.ts          # Shared types
├── utils/                 # Helper functions (TODO)
├── app.json              # Expo configuration
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript config
```

## Features Status

### ✅ Implemented
- Basic app structure with Expo Router
- Home screen with navigation
- API service layer with health check
- TypeScript type definitions

### 🚧 In Progress
- Map view with pins
- Pin creation flow
- Camera integration
- Location services

### 📋 TODO
- Authentication (Cognito)
- Pin claiming functionality
- Navigation to pickup/depot
- Push notifications
- User profile
- Reputation system

## API Integration

The app communicates with the backend via `services/api.ts`:

```typescript
import { apiService } from '@/services/api';

// Health check
const health = await apiService.healthCheck();

// Create pin
const pin = await apiService.createPin({
  bottleCount: 24,
  location: { lat: 40.7128, lng: -74.0060 },
});

// Get nearby pins
const pins = await apiService.getNearbyPins({
  lat: 40.7128,
  lng: -74.0060,
  radius: 5000,
});

// Claim pin
const claimed = await apiService.claimPin('pin-id-here');
```

## Building for Production

### Setup EAS (Expo Application Services)

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build for iOS

```bash
eas build --platform ios
```

### Build for Android

```bash
eas build --platform android
```

### Submit to App Stores

```bash
eas submit --platform ios
eas submit --platform android
```

## Environment Variables

Update `.env` with:

```env
API_BASE_URL=https://your-api-gateway-url/prod
COGNITO_USER_POOL_ID=us-east-1_XXXXXXXXX
COGNITO_CLIENT_ID=your_cognito_client_id
GOOGLE_MAPS_API_KEY_IOS=your_ios_key
GOOGLE_MAPS_API_KEY_ANDROID=your_android_key
```

## Permissions

The app requires:

**iOS:**
- Location (When In Use)
- Camera
- Photo Library

**Android:**
- ACCESS_FINE_LOCATION
- ACCESS_COARSE_LOCATION
- CAMERA
- READ_EXTERNAL_STORAGE

These are configured in `app.json`.

## Troubleshooting

### Metro bundler issues
```bash
npx expo start --clear
```

### iOS build fails
```bash
cd ios
pod install
cd ..
```

### Android build fails
- Check Android Studio is installed
- Verify ANDROID_HOME environment variable
- Update Android SDK tools

### Type errors
```bash
npm run type-check
```

## Next Steps

1. **Implement Map View** - Integrate React Native Maps and display pins
2. **Add Camera Flow** - Use Expo Camera/Image Picker for bottle photos
3. **Location Services** - Get user location and calculate distances
4. **Authentication** - Integrate AWS Cognito
5. **Push Notifications** - Set up Expo Notifications

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnavigation.org/)
- [Expo Router Documentation](https://expo.github.io/router/docs/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)

## License

MIT
