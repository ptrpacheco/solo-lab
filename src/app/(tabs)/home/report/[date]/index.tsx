import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import { useEffect, useState } from 'react';
import { useReports } from '~/hooks/useReports';
import SensorsList from '~/components/SensorsList';

export default function ReportSensor() {
  const router = useRouter();
  const { date } = useLocalSearchParams<{ date: string }>();
  const [loading, setLoading] = useState(true);

  const { reports, fetchReports } = useReports();

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      if (date) {
        await fetchReports(date);
      }
      setLoading(false);
    };

    loadReports();
  }, [date]);

  const handleSensorPress = (sensorId: string) => {
    router.push(`/(tabs)/home/report/${date}/sensor/${sensorId}`);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  const sensorsWithReadings = reports.filter((report) => report.totalReadings > 0);

  return (
    <View className="flex flex-1 bg-white pt-4">
      <SecundaryHeader
        title="Relatório"
        subtitle={date ? formatDate(date) : ''}
        backButtonShown
        
      />

      <ScrollView contentContainerClassName="flex-col gap-4 p-4">
        {loading ? (
          <View className="flex items-center justify-center py-10">
            <ActivityIndicator color="#317A1A" size={36} />
            <Text className="mt-4 font-poppins-light text-sm text-gray-500">
              Carregando relatórios...
            </Text>
          </View>
        ) : sensorsWithReadings.length > 0 ? (
          <>
            <View className="mb-2">
              <Text className="font-poppins-semibold text-lg text-black">
                Selecione um Sensor
              </Text>
              <Text className="font-poppins-light text-xs text-gray-500">
                {sensorsWithReadings.length}{' '}
                {sensorsWithReadings.length === 1 ? 'sensor realizou' : 'sensores realizaram'}{' '}
                leituras neste dia
              </Text>
            </View>

            {sensorsWithReadings.map((report) => (
              <SensorsList
                id={report.sensor.id}
                iconColor={report.sensor.icon?.color}
                iconType={report.sensor.icon?.type}
                name={report.sensor.name}
                plantationType={report.sensor.plantationType}
                isConnected={report.sensor.isConnected}
                onPress={() => handleSensorPress(report.sensor.id)}
              />
            ))}
          </>
        ) : (
          <View className="flex items-center justify-center py-10">
            <Text className="font-poppins-semibold text-base text-gray-700">
              Nenhuma leitura encontrada
            </Text>
            <Text className="mt-2 text-center font-poppins-light text-sm text-gray-500">
              Não foram realizadas leituras nos sensores em {formatDate(date)}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
