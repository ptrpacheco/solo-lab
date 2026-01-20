import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import Background from '~/components/Background';
import PrimaryButton from '~/components/buttons/PrimaryButton';
import LabelInput from '~/components/inputs/LabelInput';
import PasswordInput from '~/components/inputs/PasswordInput';
import EmailInput from '~/components/inputs/EmailInput';
import { useAuthStore } from '~/hooks/useAuthStore';

export default function CreateAccount() {
  const router = useRouter();

  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { isLoading, register } = useAuthStore();

  function getLoginType(login: string): 'email' | 'phone' {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(login) ? 'email' : 'phone';
  }

  const handleCreateAccount = async () => {
    const loginType = getLoginType(login);

    const result = await register(login, loginType, password, name, surname);

    if (!result.success) Alert.alert('Erro', result.error);
  };

  return (
    <View className="flex flex-1 flex-col">
      <Background />
      <View className="absolute z-10 flex size-full flex-col items-center justify-center gap-8 p-4">
        <View className="flex flex-col items-center justify-center gap-1">
          <Text className="text-center font-poppins-bold text-2xl text-white">Cadastrar Conta</Text>
          <Text className="text-center font-poppins-regular text-xs text-white">
            Registre uma nova conta para entrar na plataforma
          </Text>
        </View>
        <View className="flex w-full flex-col items-center justify-center gap-8 rounded-lg bg-white px-8 py-20 shadow-lg">
          <View className="flex w-full flex-col gap-4">
            <View className="flex w-full flex-row gap-1">
              <LabelInput
                label="Nome"
                placeholder="Digite seu nome..."
                value={name}
                onChange={setName}
                width="flex-1"
              />
              <LabelInput
                label="Sobrenome"
                placeholder="Digite seu sobrenome..."
                value={surname}
                onChange={setSurname}
                width="flex-1"
              />
            </View>
            <EmailInput
              label="Login"
              placeholder="Nº de Telefone ou Email"
              value={login}
              onChange={setLogin}
            />
            <PasswordInput
              label="Senha"
              placeholder="Digite sua Senha..."
              showForgot={false}
              value={password}
              onChange={setPassword}
            />
            <PasswordInput
              label="Confirmar Senha"
              placeholder="Confirme sua Senha..."
              showForgot={false}
              value={confirmPassword}
              onChange={setConfirmPassword}
            />
          </View>
          <View className="flex w-full flex-col gap-2">
            <PrimaryButton onPress={handleCreateAccount} disabled={isLoading}>
                {isLoading ? 
                <ActivityIndicator color="#ffffff" /> :
                <Text className="font-poppins-semibold text-sm text-white">
                  Realizar Cadastro
                </Text>}
            </PrimaryButton>
            <Text onPress={() => router.push('/(auth)/login')} className="text-center font-poppins-regular text-xs">
              Já possui uma conta?{' '}
              <Text className="text-center font-poppins-bold text-xs underline">Faça Login</Text>
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
