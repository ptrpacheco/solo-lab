import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import Background from '~/components/Background';
import PrimaryButton from '~/components/buttons/PrimaryButton';
import EmailInput from '~/components/inputs/EmailInput';
import PasswordInput from '~/components/inputs/PasswordInput';
import { useAuthStore } from '~/hooks/useAuthStore';

export default function SignIn() {
  const [loginString, setLoginString] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { isLoading, login } = useAuthStore();

  function getLoginType(loginString: string): 'email' | 'phone' {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(loginString) ? 'email' : 'phone';
  }

  const handleLogin = async () => {
    const loginType = getLoginType(loginString);
    const result = await login(loginString, loginType, password);

    if (!result.success) Alert.alert('Erro', result.error);
  };

  return (
    <View className="flex flex-1 flex-col">
      <Background />
      <View className="absolute z-10 flex size-full flex-col items-center justify-center gap-8 p-4">
        <View className="flex flex-col items-center justify-center gap-1">
          <Text className="text-center font-poppins-bold text-2xl text-white">Fazer Login</Text>
          <Text className="text-center font-poppins-regular text-xs text-white">
            Faça Login para entrar na plataforma
          </Text>
        </View>
        <View className="flex w-full flex-col items-center justify-center gap-8 rounded-lg bg-white px-8 py-20 shadow-lg">
          <View className="flex w-full flex-col gap-4">
            <EmailInput
              label="Login"
              placeholder="Digite seu Nº de Telefone ou Email..."
              value={loginString}
              onChange={setLoginString}
            />
            <PasswordInput
              label="Senha"
              placeholder="Digite sua Senha..."
              value={password}
              onChange={setPassword}
            />
          </View>
          <View className="flex w-full flex-col gap-2">
            <PrimaryButton onPress={handleLogin} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text className="font-poppins-semibold text-sm text-white">Fazer Login</Text>
              )}
            </PrimaryButton>
            <Text
              onPress={() => router.push('/(auth)/create-account')}
              className="text-center font-poppins-regular text-xs">
              Não possui uma conta?{' '}
              <Text className="text-center font-poppins-bold text-xs underline">Registre-se</Text>
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
