import Ionicons from '@expo/vector-icons/Ionicons';
import { Dispatch, SetStateAction, useRef, useState } from 'react';
import { Text, TextInput, View, Pressable, Animated, Easing } from 'react-native';
import PrimaryButton from '../buttons/PrimaryButton';
import SecundaryButton from '../buttons/SecundaryButton';

type ChatInputProps = {
  onPressSend?: () => void;
  onPressAdd?: () => void;
  onChangeText?: Dispatch<SetStateAction<string>>;
  textValue: string;
  loading: boolean;
};

export default function ChatInput({
  onPressSend,
  onPressAdd,
  onChangeText,
  textValue,
  loading,
}: ChatInputProps) {
  const [opened, setOpened] = useState(false);
  const rotation = useRef(new Animated.Value(0)).current;

  const handlePressAdd = () => {
    const toValue = opened ? 0 : 1;

    Animated.timing(rotation, {
      toValue,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();

    setOpened(!opened);
    onPressAdd?.();
  };

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <View className="flex flex-col items-center gap-2 border-t-2 border-gray-50 bg-white p-4 shadow-xl">
      <View
        className="flex flex-row items-center gap-2 overflow-hidden"
        style={{ width: '100%', maxWidth: '100%' }}>
        <TextInput
          className="h-12 grow rounded-lg border border-green-500 px-2 font-inter-regular text-sm text-black"
          placeholderClassName="text-gray-300"
          value={textValue}
          onChangeText={onChangeText}
          placeholder="Pergunte à IA..."
          keyboardType="default"
          multiline
          style={{ flexGrow: 1, flexShrink: 1, maxWidth: '100%' }}
        />
        <SecundaryButton onPress={handlePressAdd}>
          <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
            <Ionicons name="add-outline" size={20} color="#317A1A" />
          </Animated.View>
        </SecundaryButton>
        <PrimaryButton onPress={onPressSend} disabled={!textValue.trim() || loading}>
          <Ionicons name="send-outline" size={20} color="#fff" />
        </PrimaryButton>
      </View>
      <Text className="text-center font-poppins-light text-xs">
        A LabIA pode cometer erros. Considere verificar informações importantes.
      </Text>
    </View>
  );
}
