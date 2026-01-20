import { useState } from 'react';
import { Text, TextInput, View, Pressable } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

type PasswordInputProps = {
  label?: string;
  onChange?: (text: string) => void;
  value?: string;
  placeholder?: string;
  showForgot?: boolean;
};

export default function PasswordInput({
  label,
  onChange,
  value,
  placeholder,
  showForgot,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="flex w-full flex-col gap-1 ">
      <Text className="font-poppins-light text-sm text-black">{label}</Text>
      <View className="flex w-full flex-row gap-0">
        <TextInput
          className="rounded-y-lg h-12 grow rounded-lg border border-gray-300 p-2 font-inter-regular text-sm text-black"
          placeholderClassName="text-gray-300"
          onChangeText={onChange}
          secureTextEntry={showPassword ? false : true}
          value={value}
          placeholder={placeholder}
          keyboardType="default"
          autoComplete="current-password"
          autoCapitalize="none"
        />
        <Pressable
          className="absolute inset-y-0 right-0 flex items-center p-3"
          onPress={() => setShowPassword(!showPassword)}>
          {showPassword ? (
            <Ionicons name="eye-off-outline" size={22} color={'#C3C3C3'} />
          ) : (
            <Ionicons name="eye-outline" size={22} color={'#C3C3C3'} />
          )}
        </Pressable>
      </View>
      <Text
        className={`text-right font-poppins-light text-xs text-gray-700 underline ${
          showForgot ? 'visible' : 'invisible absolute -z-10'
        }`}>
        Esqueci minha senha
      </Text>
    </View>
  );
}
