import {
  ScrollView,
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LineChart } from 'react-native-chart-kit';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import { useEffect, useState } from 'react';
import { useReports, ReportReading } from '~/hooks/useReports';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

const screenWidth = Dimensions.get('window').width;

type StatisticType =
  | 'temperature'
  | 'humidity'
  | 'acidity'
  | 'nitrogen'
  | 'phosphorus'
  | 'potassium';

interface StatisticOption {
  key: StatisticType;
  label: string;
  unit: string;
  color: string;
  icon: string;
}

const statisticOptions: StatisticOption[] = [
  {
    key: 'temperature',
    label: 'Temperatura',
    unit: '°C',
    color: '#ef4444',
    icon: 'thermometer-outline',
  },
  { key: 'humidity', label: 'Umidade', unit: '%', color: '#3b82f6', icon: 'water-outline' },
  { key: 'acidity', label: 'Acidez', unit: 'pH', color: '#8b5cf6', icon: 'flask-outline' },
  { key: 'nitrogen', label: 'Nitrogênio', unit: 'mg/kg', color: '#10b981', icon: 'leaf-outline' },
  { key: 'phosphorus', label: 'Fósforo', unit: 'mg/kg', color: '#f59e0b', icon: 'bonfire-outline' },
  {
    key: 'potassium',
    label: 'Potássio',
    unit: 'mg/kg',
    color: '#ec4899',
    icon: 'nutrition-outline',
  },
];

export default function SensorPage() {
  const { date, sensorId } = useLocalSearchParams<{ date: string; sensorId: string }>();
  const [loading, setLoading] = useState(true);
  const [scrollState, setScrollState] = useState<'start' | 'middle' | 'end'>('start');
  const [selectedStat, setSelectedStat] = useState<StatisticType>('temperature');
  const [readings, setReadings] = useState<ReportReading[]>([]);
  const [sensorInfo, setSensorInfo] = useState<any>(null);

  const { fetchReportBySensor, reports } = useReports();

  useEffect(() => {
    const loadSensorReport = async () => {
      setLoading(true);
      if (sensorId && date) {
        await fetchReportBySensor(sensorId, date);
      }
      setLoading(false);
    };

    loadSensorReport();
  }, [sensorId, date]);

  useEffect(() => {
    if (reports.length > 0) {
      const report = reports[0];
      setSensorInfo(report.sensor);
      setReadings(report.readings);
    }
  }, [reports]);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  const getCurrentStatOption = () => {
    return statisticOptions.find((opt) => opt.key === selectedStat) || statisticOptions[0];
  };

  const getChartData = () => {
    if (!readings.length) {
      return {
        labels: ['Sem dados'],
        datasets: [{ data: [0] }],
      };
    }

    const sortedReadings = [...readings].sort(
      (a, b) => new Date(a.onCreated).getTime() - new Date(b.onCreated).getTime()
    );

    const totalPoints = sortedReadings.length;
    const labelInterval = Math.ceil(totalPoints / 5);

    const labels = sortedReadings.map((reading, index) => {
      if (index === 0 || index === totalPoints - 1 || index % labelInterval === 0) {
        return formatTime(reading.onCreated);
      }
      return '';
    });

    const data = sortedReadings.map((reading) => reading.statistics[selectedStat]);

    return {
      labels,
      datasets: [
        {
          data,
          color: (opacity = 1) =>
            getCurrentStatOption().color + Math.round(opacity * 255).toString(16),
          strokeWidth: 2,
        },
      ],
    };
  };

  const getStatistics = () => {
    if (!readings.length) return { min: 0, max: 0, avg: 0, current: 0 };

    const values = readings.map((r) => r.statistics[selectedStat]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
    const current = readings[0]?.statistics[selectedStat] || 0;

    return { min, max, avg, current };
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
    const isAtStart = contentOffset.x <= 0;
    const isAtEnd = contentOffset.x + layoutMeasurement.width >= contentSize.width - 1;

    if (isAtStart) {
      setScrollState('start');
    } else if (isAtEnd) {
      setScrollState('end');
    } else {
      setScrollState('middle');
    }
  };

  const currentOption = getCurrentStatOption();
  const stats = getStatistics();

  return (
    <View className="flex flex-1 bg-white pt-4">
      <SecundaryHeader
        title={sensorInfo?.name || 'Sensor'}
        subtitle={date ? formatDate(date) : ''}
        backButtonShown
      />

      <ScrollView contentContainerClassName="flex-col gap-6 p-4">
        {loading ? (
          <View className="flex items-center justify-center py-10">
            <ActivityIndicator color="#317A1A" size={36} />
            <Text className="mt-4 font-poppins-light text-sm text-gray-500">
              Carregando dados...
            </Text>
          </View>
        ) : (
          <>
            <View className="flex flex-col gap-3">
              <Text className="font-poppins-semibold text-lg text-black">Selecione a Métrica</Text>
              <View className="relative w-full">
                <ScrollView
                  className="flex w-full flex-row"
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ gap: 8 }}
                  onScroll={handleScroll}
                  scrollEventThrottle={16}>
                  {statisticOptions.map((option) => (
                    <Pressable
                      key={option.key}
                      onPress={() => setSelectedStat(option.key)}
                      className="flex flex-row items-center gap-2 rounded-lg border-2 bg-white px-4 py-3 shadow-lg"
                      style={{
                        borderColor: selectedStat === option.key ? option.color : '#e5e7eb',
                      }}>
                      <Ionicons
                        name={option.icon as any}
                        size={20}
                        color={selectedStat === option.key ? option.color : '#9ca3af'}
                      />
                      <Text
                        className={`font-poppins-medium text-sm ${
                          selectedStat === option.key ? '' : 'text-gray-500'
                        }`}
                        style={{ color: selectedStat === option.key ? option.color : '#6b7280' }}>
                        {option.label}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
                {(scrollState === 'middle' || scrollState === 'end') && (
                  <LinearGradient
                    colors={['white', 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 40,
                      zIndex: 10,
                    }}
                  />
                )}
                {(scrollState === 'middle' || scrollState === 'start') && (
                  <LinearGradient
                    colors={['transparent', 'white']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: 40,
                      zIndex: 10,
                    }}
                  />
                )}
              </View>
            </View>

            <View className="flex flex-col gap-3">
              <Text className="font-poppins-semibold text-lg text-black">Estatísticas</Text>
              <View className="flex flex-row flex-wrap gap-2">
                <View className="flex flex-1 flex-col gap-1 rounded-lg border-2 border-gray-50 bg-white p-3 shadow-lg">
                  <Text className="font-poppins-light text-xs text-gray-500">Atual</Text>
                  <Text
                    className="font-poppins-semibold text-xl"
                    style={{ color: currentOption.color }}>
                    {stats.current.toFixed(1)}
                    <Text className="text-sm"> {currentOption.unit}</Text>
                  </Text>
                </View>
                <View className="flex flex-1 flex-col gap-1 rounded-lg border-2 border-gray-50 bg-white p-3 shadow-lg">
                  <Text className="font-poppins-light text-xs text-gray-500">Média</Text>
                  <Text className="font-poppins-semibold text-xl text-gray-700">
                    {stats.avg.toFixed(1)}
                    <Text className="text-sm"> {currentOption.unit}</Text>
                  </Text>
                </View>
                <View className="flex flex-1 flex-col gap-1 rounded-lg border-2 border-gray-50 bg-white p-3 shadow-lg">
                  <Text className="font-poppins-light text-xs text-gray-500">Mínima</Text>
                  <Text className="font-poppins-semibold text-xl text-blue-600">
                    {stats.min.toFixed(1)}
                    <Text className="text-sm"> {currentOption.unit}</Text>
                  </Text>
                </View>
                <View className="flex flex-1 flex-col gap-1 rounded-lg border-2 border-gray-50 bg-white p-3 shadow-lg">
                  <Text className="font-poppins-light text-xs text-gray-500">Máxima</Text>
                  <Text className="font-poppins-semibold text-xl text-red-600">
                    {stats.max.toFixed(1)}
                    <Text className="text-sm"> {currentOption.unit}</Text>
                  </Text>
                </View>
              </View>
            </View>

            <View className="flex flex-col gap-3">
              <View className="flex flex-row items-center justify-between">
                <Text className="font-poppins-semibold text-lg text-black">
                  Gráfico de {currentOption.label}
                </Text>
                <Text className="font-poppins-light text-xs text-gray-500">
                  {readings.length} {readings.length === 1 ? 'leitura' : 'leituras'}
                </Text>
              </View>

              {readings.length > 0 ? (
                <View className="overflow-hidden rounded-lg border-2 border-gray-50 bg-white shadow-lg">
                  <LineChart
                    data={getChartData()}
                    width={screenWidth - 32}
                    height={220}
                    chartConfig={{
                      backgroundColor: '#ffffff',
                      backgroundGradientFrom: '#ffffff',
                      backgroundGradientTo: '#ffffff',
                      decimalPlaces: 1,
                      color: (opacity = 1) =>
                        currentOption.color + Math.round(opacity * 255).toString(16),
                      labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                      propsForDots: {
                        r: '0',
                      },
                      propsForBackgroundLines: {
                        strokeWidth: 0,
                      },
                    }}
                    bezier
                    style={{
                      marginVertical: 8,
                      borderRadius: 16,
                    }}
                  />
                </View>
              ) : (
                <View className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8">
                  <Ionicons name="bar-chart-outline" size={48} color="#d1d5db" />
                  <Text className="font-poppins-medium mt-2 text-sm text-gray-500">
                    Nenhuma leitura disponível
                  </Text>
                </View>
              )}
            </View>

            {sensorInfo && (
              <View className="flex flex-col gap-3">
                <Text className="font-poppins-semibold text-lg text-black">
                  Informações do Sensor
                </Text>
                <View className="flex flex-col gap-2 rounded-lg border-2 border-gray-50 bg-white p-4 shadow-lg">
                  <View className="flex flex-row items-center justify-between">
                    <Text className="font-poppins-light text-sm text-gray-500">Nome:</Text>
                    <Text className="font-poppins-medium text-sm text-black">
                      {sensorInfo.name}
                    </Text>
                  </View>
                  <View className="flex flex-row items-center justify-between">
                    <Text className="font-poppins-light text-sm text-gray-500">Plantação:</Text>
                    <Text className="font-poppins-medium text-sm text-black">
                      {sensorInfo.plantationType}
                    </Text>
                  </View>
                  <View className="flex flex-row items-center justify-between">
                    <Text className="font-poppins-light text-sm text-gray-500">Localização:</Text>
                    <Text className="font-poppins-medium text-sm text-black">
                      {sensorInfo.location.latitude.toFixed(4)},{' '}
                      {sensorInfo.location.longitude.toFixed(4)}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}