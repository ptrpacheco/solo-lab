import { ReactNode, useCallback } from 'react';
import { Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type SecundaryButtonProps = {
  onPress?: () => void;
  width?: string;
  children: ReactNode;
};

export default function SecundaryButton({ onPress, width, children }: SecundaryButtonProps) {
  const scale = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    scale.value = withTiming(0.95, { duration: 100 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withTiming(1, { duration: 100 });
  }, [scale]);

  return (
    <Animated.View
      className={width}
      style={useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
      }))}>
      <Pressable
        className={`flex flex-row items-center justify-center gap-2 rounded-lg border border-green-500 p-3 ${width}`}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}>
        {children}
      </Pressable>
    </Animated.View>
  );
}
