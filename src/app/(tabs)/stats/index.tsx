import { ScrollView, View, RefreshControl, ActivityIndicator } from 'react-native';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import Sensors from '~/components/Sensors';
import SensorAlert from '~/components/alerts/SensorAlert';
import { useEffect, useState } from 'react';
import { useSensors } from '~/hooks/useSensors';

export default function Stats() {
  const [refreshing, setRefreshing] = useState(false);

  const { fetchSensors, isLoading, sensors } = useSensors();

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSensors();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchSensors();
  }, []);

  return (
    <View className="flex w-full flex-1 flex-col bg-white pt-4">
      <SecundaryHeader title="Estatísticas" subtitle="Veja os dados dos seus sensores" />
      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#317A1A" size={36} />
        </View>
      ) : sensors.length ? (
        <ScrollView
          contentContainerClassName="flex w-full flex-col gap-4 p-4"
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
          {sensors.map((sensor) => (
            <Sensors
              key={sensor._id}
              id={sensor._id}
              name={sensor.name}
              plantationType={sensor.plantationType}
              location={sensor.location}
              isConnected={sensor.isConnected}
              icon={sensor.icon}
            />
          ))}
        </ScrollView>
      ) : (
        <View className="flex flex-1 flex-col items-center justify-center">
          <SensorAlert />
        </View>
      )}
    </View>
  );
}
