import { Text, View } from 'react-native';
import Line from './Line';
import Ionicons from '@expo/vector-icons/Ionicons';
import PrimaryButton from './buttons/PrimaryButton';
import SecundaryButton from './buttons/SecundaryButton';
import { useRouter } from 'expo-router';
import StaticMapImage from './StaticMapImage';

type SensorsProps = {
  id: string;
  name: string;
  plantationType: string;
  location: {
    latitude: number;
    longitude: number;
  };
  isConnected: boolean;
  icon: {
    type: any;
    color: string;
  };
};

export default function Sensors({
  id,
  name,
  plantationType,
  location,
  isConnected,
  icon,
}: SensorsProps) {
  const router = useRouter();

  return (
    <View className="flex w-full flex-col gap-4 rounded-lg border-2 border-gray-50 bg-white px-2 py-4 shadow-lg">
      <View className="flex w-full flex-row items-center justify-between">
        <View className="flex flex-row items-center justify-center gap-2">
          <View
            className="flex size-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: icon.color }}>
            <Ionicons name={icon.type} color="rgba(0, 0, 0, 0.3)" size={20} />
          </View>
          <View className="flex flex-col">
            <Text className="truncate font-poppins-semibold text-sm">{name}</Text>
            <Text className="font-poppins-light text-xs">{`Plantação: ${plantationType}`}</Text>
          </View>
        </View>

        <View className="flex flex-row items-center gap-1">
          <View
            className={`flex flex-row items-center justify-center gap-1 rounded-lg border-2 px-3 py-1 ${
              isConnected
                ? 'border-solid border-green-200 bg-green-100'
                : 'border-dashed border-gray-300'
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
        </View>
      </View>

      <Line width="w-full" />

      <StaticMapImage latitude={location.latitude} longitude={location.longitude} name={name} />

      <Line width="w-full" />

      <View className="flex flex-row items-center gap-2">
        <SecundaryButton onPress={() => router.push(`/stats/edit/${id}`)}>
          <Ionicons name="pencil-sharp" color="#317A1A" size={18} />
        </SecundaryButton>
        <PrimaryButton width="grow" onPress={() => router.push(`/stats/sensor/${id}`)}>
          <Text className="font-poppins-semibold text-white">Ver Informações</Text>
          <Ionicons name="chevron-forward-outline" color="#fff" size={18} />
        </PrimaryButton>
      </View>
    </View>
  );
}
