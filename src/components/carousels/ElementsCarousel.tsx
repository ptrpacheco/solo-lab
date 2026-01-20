import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { View, ScrollView, Pressable, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import ElementsItem from '../ElementsItem';
import { ElementsData } from '~/constants/elementsData';

type ElementsCarouselProps = {
  ElementsData: typeof ElementsData;
  initialSelectedIndex?: number;
  onSelect?: (selectedItem: typeof ElementsData[0]) => void;
};

export default function ElementsCarousel({ ElementsData, initialSelectedIndex = 0, onSelect }: ElementsCarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const [scrollState, setScrollState] = useState<'start' | 'middle' | 'end'>('start');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollX = selectedIndex * 108; 
      scrollRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  }, [selectedIndex]);

  const handlePress = (index: number) => {
    setSelectedIndex(index);
    onSelect && onSelect(ElementsData[index]);
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
    if (contentOffset.x <= 0) setScrollState('start');
    else if (contentOffset.x + layoutMeasurement.width >= contentSize.width - 1) setScrollState('end');
    else setScrollState('middle');
  };

  return (
    <View className="relative w-full">
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {ElementsData.map((element, i) => (
          <Pressable key={element.id} onPress={() => handlePress(i)}>
            <ElementsItem
              label={element.label}
              icon={element.icon}
              isSelected={i === selectedIndex}
            />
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
  );
}
