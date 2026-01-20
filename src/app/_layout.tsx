import '~/styles/global.css';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import SafeScreen from '~/components/SafeScreen';
import { useAuthStore } from '~/hooks/useAuthStore';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { checkAuth, user, token } = useAuthStore();
  const [isReady, setIsReady] = useState(false);

  const [loaded] = useFonts({
    'Inter-Regular': require('~/assets/fonts/Inter-Regular.ttf'),
    'Inter-Italic': require('~/assets/fonts/Inter-Regular.ttf'),
    'Inter-Bold': require('~/assets/fonts/Inter-Regular.ttf'),
    'Poppins-Light': require('~/assets/fonts/Poppins-Light.ttf'),
    'Poppins-Regular': require('~/assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Italic': require('~/assets/fonts/Poppins-Italic.ttf'),
    'Poppins-SemiBold': require('~/assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('~/assets/fonts/Poppins-Bold.ttf'),
  });

  useEffect(() => {
    const initAuth = async () => {
      await checkAuth();
      setIsReady(true);
    };
    initAuth();
  }, []);

  useEffect(() => {
    if (!isReady || !loaded) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';
    const isSignedIn = !!(user && token);

    if (isSignedIn && inTabsGroup) return;
    if (!isSignedIn && inAuthGroup) return;

    if (isSignedIn && !inTabsGroup) {
      router.replace('/(tabs)/home');
    } else if (!isSignedIn && !inAuthGroup) {
      router.replace('/(auth)');
    }
  }, [user, token, isReady, loaded, segments]);

  useEffect(() => {
    if (loaded && isReady) {
      SplashScreen.hide();
    }
  }, [loaded, isReady]);

  if (!loaded || !isReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeScreen>
        <Stack>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="light" translucent />
      </SafeScreen>
    </SafeAreaProvider>
  );
}
