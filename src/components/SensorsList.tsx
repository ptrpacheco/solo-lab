import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

interface SensorsListProps {
  i: number;
  iconColor?: string;
  iconType?: string;
  name: string;
  plantationType: string;
  isConnected: boolean;
  onPress?: () => void;
}

export default function SensorsList({
  i,
  iconColor,
  iconType,
  name,
  plantationType,
  isConnected,
  onPress,
}: SensorsListProps) {
  return (
    <Pressable
      onPress={onPress}
      key={i}
      className="flex w-full flex-row items-center justify-between rounded-lg border-2 border-gray-50 bg-white px-2 py-4 shadow-lg">
      <View className="flex flex-row items-center justify-center gap-2">
        <View
          className="flex size-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: iconColor }}>
          <Ionicons name={iconType} color="rgba(0, 0, 0, 0.3)" size={20} />
        </View>
        <View className="flex flex-col">
          <Text className="font-poppins-semibold text-sm">{name}</Text>
          <Text className="font-poppins-light text-xs">{`Plantação: ${plantationType}`}</Text>
        </View>
      </View>
      {
        onPress ? (
          <Ionicons name='chevron-forward-outline' size={18} />         
        ) : (
        <View
          className={`flex flex-row items-center justify-center gap-1 rounded-lg border-2 px-3 py-1 ${
            isConnected ? 'border-green-200 bg-green-100' : 'border-dashed border-gray-300'
          }`}>
          {isConnected ? (
            <>
              <Ionicons name="checkmark-outline" color="#317A1A" size={12} />
              <Text className="font-poppins-semibold text-xs text-green-500">Conectado</Text>
            </>
          ) : (
            <Text className="font-poppins-semibold text-xs text-gray-700">Desconectado</Text>
          )}
        </View>
        )
      }
    </Pressable>
  );
}
