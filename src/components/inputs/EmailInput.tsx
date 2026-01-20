import { Text, TextInput, View } from 'react-native';

type EmailInputProps = {
  label: string;
  onChange: (text: string) => void;
  value: string;
  placeholder?: string;
  width?: string;
};

export default function EmailInput({
  label,
  onChange,
  value,
  placeholder,
  width,
}: EmailInputProps) {
  return (
    <View className={`flex w-full flex-col gap-1 ${width ? width : 'w-full'}`}>
      <Text className="font-poppins-light text-sm text-black">{label}</Text>
      <TextInput
        className="h-12 rounded-lg border border-gray-300 px-2 font-inter-regular text-sm text-black"
        placeholderClassName="text-gray-300"
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        autoComplete="email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  );
}
