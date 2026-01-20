import { Text, TextInput, View } from 'react-native';

type LabelInputProps = {
  label: string;
  width?: string;
  onChange: (text: string) => void;
  value: string;
  placeholder?: string;
  autoComplete?: string;
  keyboardType?: string;
  autoCapitalize?: string;
  editable?: boolean;
};

export default function LabelInput({
  label,
  width,
  onChange,
  value,
  placeholder,
  autoComplete,
  keyboardType,
  autoCapitalize,
  editable
}: LabelInputProps) {
  return (
    <View className={`flex flex-col gap-1 ${width ? width : 'w-full'}`}>
      <Text className="font-poppins-light text-sm text-black">{label}</Text>
      <TextInput
        className="h-12 rounded-lg border border-gray-300 px-2 font-inter-regular text-sm text-black"
        placeholderClassName='text-gray-300'
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete ? autoComplete : 'off'}
        keyboardType={keyboardType ? keyboardType : 'default'}
        autoCapitalize={autoCapitalize ? autoCapitalize : 'sentences'}
        editable={editable}
      />
    </View>
  );
}
