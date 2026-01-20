import { ReactNode, useCallback } from 'react';
import { Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type PrimaryButtonProps = {
  onPress?: () => void;
  width?: string;
  children: ReactNode;
  disabled?: boolean;
};

export default function PrimaryButton({
  onPress,
  width,
  children,
  disabled = false,
}: PrimaryButtonProps) {
  const scale = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    if (!disabled) {
      scale.value = withTiming(0.95, { duration: 100 });
    }
  }, [disabled, scale]);

  const handlePressOut = useCallback(() => {
    if (!disabled) {
      scale.value = withTiming(1, { duration: 100 });
    }
  }, [disabled, scale]);

  return (
    <Animated.View
      className={width}
      style={useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
      }))}>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className={`flex flex-row items-center justify-center gap-2 rounded-lg p-3 ${
          disabled ? 'bg-gray-300' : 'bg-green-500'
        }`}>
        {children}
      </Pressable>
    </Animated.View>
  );
}
