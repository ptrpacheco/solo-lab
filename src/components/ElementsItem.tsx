import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

type ElementsItemProps = {
  isSelected?: boolean;
  label: string
  icon: string
};

export default function ElementsItem({ isSelected, label, icon }: ElementsItemProps) {
  return (
    <View
      className={`flex flex-row gap-2 rounded-lg border-2 px-4 py-2 items-center ${
        isSelected
          ? 'border-green-500 bg-green-500'
          : 'border-gray-50 bg-white'
      }`}>
      <Ionicons name={icon} size={20} color={isSelected ? '#FFFFFF' : '#317A1A'} />
      <Text
        className={`font-poppins-semibold text-sm ${isSelected ? 'text-white' : 'text-green-500'}`}>
        {label}
      </Text>
    </View>
  );
}
