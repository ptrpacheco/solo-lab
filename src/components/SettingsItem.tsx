import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

type SettingsItemProps = {
  title: string;
  subtitle: string;
  icon: string;
  onPress?: () => void;
};

export default function SettingsItem({ title, subtitle, icon, onPress }: SettingsItemProps) {
  return (
    <Pressable
      onPress={onPress}
      className="relative flex flex-row items-center justify-between rounded-lg border border-gray-50 bg-white p-4 shadow-lg">
      <View className="flex flex-row items-center justify-center gap-2">
        <Ionicons name={icon} size={20} />
        <View className="flex flex-col">
          <Text className="font-poppins-regular text-gray-700">{title}</Text>
          <Text className="font-poppins-light text-xs text-gray-700">{subtitle}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward-outline" color="#3A3A3A" size={18} />
    </Pressable>
  );
}
