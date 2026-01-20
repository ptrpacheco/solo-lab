import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

export default function ReportAlert() {
  return (
    <View className="flex flex-1 flex-col items-center justify-center gap-2">
      <Ionicons name="alert-circle-outline" size={56} color="#3A3A3A" />
      <Text className="font-poppins-semibold text-gray-700">Nenhuma Relatório Encontrado</Text>
      <Text className="font-poppins-light text-xs text-gray-700">
        Seus relatórios serão exibidos aqui
      </Text>
    </View>
  );
}
