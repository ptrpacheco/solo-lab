import { Image, Text, View } from 'react-native';
import Background from '~/components/Background';
import { logo } from '~/assets';
import PrimaryButton from '~/components/buttons/PrimaryButton';
import SecundaryButton from '~/components/buttons/SecundaryButton';
import { useAuthStore } from '~/hooks/useAuthStore';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';

export default function Welcome() {
  const { user, token, checkAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <View className="flex flex-1 flex-col">
      <Background />
      <View className="absolute z-10 flex size-full flex-col items-center justify-center gap-8 p-4">
        <View className="flex flex-col items-center justify-center gap-1">
          <Image source={logo} className="size-8" />
          <Text className="text-center font-poppins-bold text-2xl text-white">SoloLab</Text>
          <Text className="text-center font-poppins-regular text-xs text-white">
            Inteligência ao lado de quem planta
          </Text>
        </View>
        <View className="flex w-full flex-col items-center justify-center gap-8 rounded-lg bg-white px-8 py-20 shadow-lg">
          <View className="flex w-full flex-col gap-4">
            <PrimaryButton onPress={() => router.push('/(auth)/sign-in')}>
              <Text className="font-poppins-semibold text-sm text-white">Fazer Login</Text>
            </PrimaryButton>
            <SecundaryButton onPress={() => router.push('/(auth)/create-account')}>
              <Text className="font-poppins-semibold text-sm text-green-500">
                Cadastrar Nova Conta
              </Text>
            </SecundaryButton>
          </View>
        </View>
      </View>
    </View>
  );
}
