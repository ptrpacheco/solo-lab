import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  Pressable,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

interface ReportDay {
  label: string;
  day: string;
  fullDate: string;
  isAvailable: boolean;
}

interface ReportsCarouselProps {
  ReportsData: ReportDay[];
}

export default function ReportsCarousel({ ReportsData }: ReportsCarouselProps) {
  const [scrollState, setScrollState] = useState<'start' | 'middle' | 'end'>('start');
  const router = useRouter();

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

  const handleReportPress = (fullDate: string) => {
    router.push(`/(tabs)/home/report/${fullDate}`);
  };

  return (
    <View className="relative w-full">
      <ScrollView
        className="flex w-full flex-row pb-2"
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        {ReportsData.map((report, i) => (
          <View
            key={i}
            className="relative flex flex-col items-center justify-center gap-2 rounded-md border-2 border-gray-50 bg-white px-2 py-3 shadow-lg">
            <View className="flex flex-col items-center justify-center">
              <Text className="font-poppins-semibold">{report.label}</Text>
              <Text className="font-poppins-light text-sm">{report.day}</Text>
            </View>
            <Pressable
              onPress={() => report.isAvailable && handleReportPress(report.fullDate)}
              disabled={!report.isAvailable}
              className={`flex size-24 items-center justify-center rounded-md border-2 border-gray-50 bg-white shadow-lg ${
                report.isAvailable ? 'active:opacity-70' : 'opacity-50'
              }`}>
              {report.isAvailable ? (
                <Text className="text-center font-poppins-light text-sm">Ver Mais</Text>
              ) : (
                <Text className="text-center font-poppins-light text-sm text-gray-300">Nada</Text>
              )}
            </Pressable>
            <View
              className={`absolute bottom-1 flex size-6 items-center justify-center rounded-full ${
                report.isAvailable
                  ? ' bg-green-500 shadow-lg shadow-green-500/50'
                  : 'border border-dashed border-gray-300'
              }`}>
              {report.isAvailable && <Ionicons name="checkmark-outline" size={16} color="#fff" />}
            </View>
          </View>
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
  );
}