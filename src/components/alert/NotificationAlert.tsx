import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

export default function NotificationAlert() {
  return (
    <View className="flex flex-1 flex-col items-center justify-center gap-2">
      <Ionicons name="notifications-outline" size={56} color="#3A3A3A" />
      <Text className="font-poppins-semibold text-gray-700">Nenhuma Notificação Encontrada</Text>
      <Text className="font-poppins-light text-xs text-gray-700">
        Suas notificações serão exibidas aqui
      </Text>
    </View>
  );
}
