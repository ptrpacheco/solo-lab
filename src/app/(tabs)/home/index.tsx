import { ScrollView, View, Text, RefreshControl, ActivityIndicator } from 'react-native';
import HomeHeader from '~/components/headers/HomeHeader';
import ReportsCarousel from '~/components/carousels/ReportsCarousel';
import ReportsSummaryCarousel from '~/components/carousels/ReportsSummaryCarousel';
import Line from '~/components/Line';
import SensorAlert from '~/components/alerts/SensorAlert';
import PrimaryButton from '~/components/buttons/PrimaryButton';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useSensors } from '~/hooks/useSensors';
import { useReports } from '~/hooks/useReports';
import { useAuthStore } from '~/hooks/useAuthStore';
import SensorsList from '~/components/SensorsList';

interface ReportDay {
  label: string;
  day: string;
  fullDate: string;
  isAvailable: boolean;
}

export default function Home() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [summaryData, setSummaryData] = useState([]);
  const [reportsData, setReportsData] = useState<ReportDay[]>([]);

  const { user } = useAuthStore();
  const { isLoading: isLoadingSensors, fetchSensors, sensors } = useSensors();
  const { isLoading: isLoadingReports, checkReportsAvailable, fetchLast7DaysSummary } = useReports();

  const generateLast7Days = () => {
    const days = [];
    const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const dayName = dayNames[date.getDay()];
      const dayNumber = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const fullDate = date.toISOString().split('T')[0];

      days.push({
        label: dayName,
        day: `${dayNumber}/${month}`,
        fullDate: fullDate,
        isAvailable: false,
      });
    }

    return days;
  };

  const checkReportsAvailability = async () => {
    const daysData = generateLast7Days();

    for (let dayData of daysData) {
      dayData.isAvailable = await checkReportsAvailable(dayData.fullDate);
    }

    setReportsData(daysData);
  };

  const generateSummaryData = (stats) => {
    if (!stats.length) return [];

    const totalReadings = stats.reduce((sum, stat) => sum + stat.statistics.totalReadings, 0);
    const avgTemp =
      stats.reduce((sum, stat) => sum + stat.statistics.averages.temperature, 0) / stats.length;
    const avgHumidity =
      stats.reduce((sum, stat) => sum + stat.statistics.averages.humidity, 0) / stats.length;
    const avgAcidity =
      stats.reduce((sum, stat) => sum + stat.statistics.averages.acidity, 0) / stats.length;

    const readingsText =
      totalReadings <= 1
        ? `Foi realizada ${totalReadings} leitura`
        : `Foram realizadas ${totalReadings} leituras`;

    const sensorsText = stats.length <= 1 ? `${stats.length} sensor` : `${stats.length} sensores`;

    return [
      {
        title: 'Leituras',
        summary: `${readingsText} em ${sensorsText} nos últimos 7 dias.`,
      },
      {
        title: 'Temperatura',
        summary: `A temperatura se manteve em uma média de ${avgTemp.toFixed(1)}°C em todos os sensores`,
      },
      {
        title: 'Umidade',
        summary: `A umidade média se manteve em ${avgHumidity.toFixed(1)}% em todos os sensores`,
      },
      {
        title: 'Acidez',
        summary: `A acidez se manteve em uma média de ${avgAcidity.toFixed(1)}pH em todos os sensores`,
      },
    ];
  };

  const fetchSummaryData = async () => {
    const stats = await fetchLast7DaysSummary();
    const processedData = generateSummaryData(stats);
    setSummaryData(processedData);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSensors();
    await checkReportsAvailability();
    await fetchSummaryData();
    setRefreshing(false);
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchSensors();
      await checkReportsAvailability();
      await fetchSummaryData();
    };

    loadData();
  }, []);

  if (!user) {
    return null;
  }

  return (
    <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <View className="absolute h-screen w-full bg-white" />
      <View className="absolute h-48 w-full bg-green-500" />
      <View className="flex w-full flex-col items-center justify-center gap-8 px-3 py-4">
        <HomeHeader title={`Olá, ${user?.name || 'Usuário'}`} subtitle="Tela Inicial" />
        <View className="flex w-full flex-col items-center justify-center gap-4 rounded-lg bg-white p-6">
          <View className="flex w-full flex-col gap-4">
            <View className="flex w-full flex-row items-start justify-between">
              <View className="flex flex-col gap-1">
                <Text className="font-poppins-semibold text-lg">Relatório Semanal</Text>
                <Text className="font-poppins-light text-xs">
                  Confira seu relatório semanal nos últimos 7 dias
                </Text>
              </View>
              <View className="flex size-7 items-center justify-center rounded-full bg-gray-300">
                <Ionicons name="help-outline" size={16} color="#fff" />
              </View>
            </View>
            {isLoadingReports || isLoadingSensors ? (
              <View className="p-6">
                <ActivityIndicator color="#317A1A" size={36} />
              </View>
            ) : (
              <>
                <ReportsCarousel ReportsData={reportsData} />
                <ReportsSummaryCarousel ReportsSummaryData={summaryData} />
              </>
            )}
          </View>

          <Line width="w-full" />

          <View className="flex flex-col gap-4">
            <View className="flex w-full flex-row items-start">
              <View className="flex w-full flex-col gap-1">
                <Text className="font-poppins-semibold text-lg">Seus Sensores</Text>
                <Text className="font-poppins-light text-xs">Veja os status de seus sensores</Text>
              </View>
            </View>
            {isLoadingSensors ? (
              <View className="p-6">
                <ActivityIndicator color="#317A1A" size={36} />
              </View>
            ) : (
              <>
                {sensors.length > 0 ? (
                  sensors.map((item, i) => (
                    <SensorsList
                      key={i}
                      i={i}
                      iconColor={item.icon?.color}
                      iconType={item.icon?.type}
                      name={item.name}
                      plantationType={item.plantationType}
                      isConnected={item.isConnected}
                    />
                  ))
                ) : (
                  <SensorAlert />
                )}
                <PrimaryButton onPress={() => router.navigate('/stats')}>
                  <Text className="font-poppins-semibold text-sm text-white">
                    Ver Mais Informações
                  </Text>
                  <Ionicons name="chevron-forward-outline" size={16} color="#fff" />
                </PrimaryButton>
              </>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
