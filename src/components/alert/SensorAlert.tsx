import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

export default function SensorAlert() {
  return (
    <View className="flex flex-col items-center justify-center gap-2 py-12">
      <Ionicons name="alert-circle-outline" size={56} color="#3A3A3A" />
      <Text className="font-poppins-semibold text-gray-700">Nenhuma Sensor Encontrado</Text>
      <Text className="font-poppins-light text-xs text-gray-700">
        Seus sensores serão exibidos aqui
      </Text>
    </View>
  );
}
