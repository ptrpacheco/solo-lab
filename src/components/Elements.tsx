import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

type ElementsProps = {
  icon: 'temperature' | 'humidity' | 'acidity' | 'nitrogen' | 'phosphorus' | 'potassium' | string;
  color: 'red' | 'blue' | 'yellow' | 'purple' | 'pink' | 'green' | string;
  label: string;
  value?: number;
  unit?: 'ºC' | '%' | 'pH' | 'kg/ha' | string;
};

export default function Elements({ icon, color, label, value, unit }: ElementsProps) {
  return (
    <View
      className={`relative flex h-52 w-2/5 grow flex-row items-end rounded-lg opacity-80 ${
        color === 'red'
          ? 'bg-red-600'
          : color === 'blue'
            ? 'bg-blue-600'
            : color === 'yellow'
              ? 'bg-yellow-600'
              : color === 'purple'
                ? 'bg-purple-600'
                : color === 'pink'
                  ? 'bg-pink-600'
                  : 'bg-green-600'
      }
      p-4`}>
      <View className="flex flex-1 flex-col gap-2">
        <Text className="font-poppins-light text-sm text-white">{label}</Text>
        <View className="flex flex-row items-baseline">
          <Text className="font-poppins-bold text-4xl text-white">{value}</Text>
          {unit === 'kg/ha' ? (
            <>
              <Text className="font-lg font-poppins-bold text-4xl text-white">kg</Text>
              <Text className="font-poppins-light text-2xl text-white">/ha</Text>
            </>
          ) : (
            <Text className="font-lg font-poppins-bold text-4xl text-white">{unit}</Text>
          )}
        </View>
      </View>
      <View className="absolute -bottom-24 -right-24">
        <Ionicons
          name={
            icon === 'temperature'
              ? 'thermometer-outline'
              : icon === 'humidity'
                ? 'water-outline'
                : icon === 'acidity'
                  ? 'flask-outline'
                  : icon === 'nitrogen'
                    ? 'leaf-outline'
                    : icon === 'phosphorus'
                      ? 'trail-sign-outline'
                      : 'nutrition-outline'
          }
          size={228}
          color={'rgba(255, 255, 255, 0.1)'}
        />
      </View>
    </View>
  );
}
