import { useState, useEffect } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View, Alert, ActivityIndicator } from 'react-native';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import LabelInput from '~/components/inputs/LabelInput';
import Line from '~/components/Line';
import SettingsItem from '~/components/SettingsItem';
import { useAuthStore } from '~/hooks/useAuthStore';
import EmailInput from '~/components/inputs/EmailInput';
import SecundaryButton from '~/components/buttons/SecundaryButton';
import PrimaryButton from '~/components/buttons/PrimaryButton';

export default function UserInfo() {
  const router = useRouter();
  const { user, updateUser, isLoading } = useAuthStore();

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [login, setLogin] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setSurname(user.surname);
      setLogin(user.login);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      const changed = name !== user.name || surname !== user.surname || login !== user.login;
      setHasChanges(changed);
    }
  }, [name, surname, login, user]);

  const handleSave = async () => {
    const updateData: any = {};

    if (name !== user?.name) {
      updateData.name = name;
    }

    if (surname !== user?.surname) {
      updateData.surname = surname;
    }

    if (login !== user?.login) {
      updateData.login = login;
    }

    if (Object.keys(updateData).length === 0) {
      Alert.alert('Aviso', 'Nenhuma alteração foi feita');
      return;
    }

    const result = await updateUser(updateData);

    if (result.success) {
      Alert.alert('Sucesso', 'Dados atualizados com sucesso!');
      setHasChanges(false);
    } else {
      Alert.alert('Erro', result.error || 'Não foi possível atualizar os dados');
    }
  };

  const handleRestore = () => {
    if (user) {
      setName(user.name);
      setSurname(user.surname);
      setLogin(user.login);
      setHasChanges(false);
    }
  };

  if (!user) {
    return (
      <View className="flex w-full flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View className="flex w-full flex-1 flex-col bg-white pt-4">
      <SecundaryHeader
        title="Informações do Usuário"
        subtitle="Gerencie suas informações pessoais"
        backButtonShown
      />
      <ScrollView contentContainerClassName="flex w-full flex-col gap-4 p-4">
        <LabelInput
          label="Login"
          placeholder="Digite seu Nº de Telefone ou Email..."
          value={login}
          onChange={setLogin}
          editable={false}
        />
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

        <Line width="w-full" />

        <SettingsItem
          onPress={() => router.push('/(tabs)/settings/info/change-password')}
          title="Alterar senha"
          subtitle="Altere a sua senha"
          icon="key-outline"
        />
      </ScrollView>
      <View className="absolute bottom-0 flex w-full flex-row gap-4 border-t-2 border-gray-50 bg-white p-4 shadow-lg">
        <SecundaryButton width="grow" onPress={handleRestore}>
          <Ionicons name="refresh" color="#317A1A" size={14} />
          <Text className="font-poppins-semibold text-xs text-green-500">Restaurar Alterações</Text>
        </SecundaryButton>
        <PrimaryButton width="grow" onPress={handleSave}>
          <Ionicons name="save-outline" color="#FFFFFF" size={14} />
          <Text className="font-poppins-semibold text-xs text-white">Salvar Alterações</Text>
        </PrimaryButton>
      </View>
    </View>
  );
}
