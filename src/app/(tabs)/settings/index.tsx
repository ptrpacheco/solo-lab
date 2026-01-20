import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import Line from '~/components/Line';
import SettingsItem from '~/components/SettingsItem';
import { useAuthStore } from '~/hooks/useAuthStore';

export default function Settings() {
  const router = useRouter();
  const { logout } = useAuthStore();

  async function handleLogout() {
    await logout();
  }

  return (
    <View className="flex w-full flex-1 flex-col bg-white pt-4">
      <SecundaryHeader
        title="Configurações"
        subtitle="Configure sua experiência no nosso aplicativo"
      />
      <ScrollView contentContainerClassName="flex w-full flex-col gap-4 p-4">
        <SettingsItem
          onPress={() => router.push('/(tabs)/settings/info')}
          title="Minhas informações"
          subtitle="Nome, foto de perfil, email"
          icon="person-outline"
        />
        <Line width="w-full" />
        <Pressable
          onPress={handleLogout}
          className="flex flex-row items-center justify-center gap-2 rounded-lg border border-red-500 bg-red-200 p-4">
          <Ionicons name="exit-outline" color="#991b1b" size={18} />
          <Text className="font-poppins-semibold text-red-800">Sair da Conta</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
