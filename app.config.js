import 'dotenv/config';

export default {
  expo: {
    name: 'SoloLab',
    slug: 'solo-lab',
    version: '1.0.0',
    experiments: {
      tsconfigPaths: true,
    },
    plugins: [
      'expo-font',
      'expo-router',
      'expo-secure-store',
      [
        'expo-location',
        {
          locationAlwaysAndWhenInUsePermission: 'Permita que SoloLab utilize sua localização.',
        },
      ],
      [
        '@react-native-google-signin/google-signin',
        {
          iosUrlScheme: 'com.googleusercontent.apps._some_id_here_',
        },
      ],
    ],
    orientation: 'portrait',
    icon: './src/assets/icon.png',
    userInterfaceStyle: 'automatic',
    scheme: 'solo-lab',
    splash: {
      image: './src/assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#FFFFFF',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './src/assets/adaptive-icon.png',
        backgroundColor: '#FFFFFF',
      },
      package: 'com.ptrpacheco.sololab',
      config: {
        googleMaps: {
          apiKey: process.env.GOOGLE_MAPS_KEY,
        },
      },
    },
    extra: {
      router: {},
      apiUrl: process.env.API_URL,
      geminiKey: process.env.GEMINI_KEY,
      openWeatherKey: process.env.OPENWEATHER_KEY,
      eas: {
        projectId: 'e8e1ebf9-6963-490f-89b1-788d2c71011e',
      },
    },
  },
};
