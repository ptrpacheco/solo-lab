import { ScrollView, Text, View } from 'react-native';
import SecundaryHeader from '~/components/header/SecundaryHeader';
import { useAuthStore } from '~/hooks/useAuthStore';

export default function NotFound() {
  const {logout, user} = useAuthStore()

  return (
    <View className="flex w-full flex-1 flex-col bg-white pt-4">
      <SecundaryHeader title="Erro 404" subtitle="Página não encontrada"  />
      <ScrollView contentContainerClassName="flex w-full flex-col gap-4 p-4">
        <Text
          onPress={logout}>
          Sign Out
        </Text>
      </ScrollView>
    </View>
  );
}
