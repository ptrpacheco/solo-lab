import { View } from 'react-native';

export default function Background() {
  return (
    <View className="flex size-full flex-col">
      <View className="grow bg-green-500" />
      <View className="grow bg-gray-50" />
    </View>
  );
}
