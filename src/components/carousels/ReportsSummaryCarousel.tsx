import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { View, ScrollView, Text, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';

interface ReportSummary {
  title: string;
  summary: string;
}

interface ReportsSummaryCarouselProps {
  ReportsSummaryData: ReportSummary[];
}

export default function ReportsSummaryCarousel({
  ReportsSummaryData,
}: ReportsSummaryCarouselProps) {
  const [scrollState, setScrollState] = useState<'start' | 'middle' | 'end'>('start');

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

  return (
    <View className="relative w-full">
      <ScrollView
        className="flex w-full flex-row pb-2"
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        {ReportsSummaryData.map((report, i) => (
          <View
            key={i}
            className="flex w-56 flex-col gap-2 rounded-lg border-2 border-gray-50 bg-white p-4 shadow-lg">
            <Text className="font-poppins-semibold text-sm text-gray-700">{report.title}</Text>
            <Text className="font-inter-regular text-sm text-black">{report.summary}</Text>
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
