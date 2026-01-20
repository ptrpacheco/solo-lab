import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { ScrollView, Text, View, Alert, ActivityIndicator } from 'react-native';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import Line from '~/components/Line';
import { useAuthStore } from '~/hooks/useAuthStore';
import SecundaryButton from '~/components/buttons/SecundaryButton';
import PrimaryButton from '~/components/buttons/PrimaryButton';
import PasswordInput from '~/components/inputs/PasswordInput';

export default function ChangePassword() {
  const router = useRouter();
  const { user, updateUser } = useAuthStore();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRestore = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleSave = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Erro', 'Todos os campos são obrigatórios');
      return;
    }

    if (currentPassword.trim().length === 0) {
      Alert.alert('Erro', 'Digite sua senha atual');
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert('Erro', 'A nova senha deve ter ao menos 8 caracteres');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Erro', 'A nova senha e a confirmação não coincidem');
      return;
    }

    if (currentPassword === newPassword) {
      Alert.alert('Erro', 'A nova senha deve ser diferente da senha atual');
      return;
    }

    const result = await updateUser({
      currentPassword: currentPassword,
      password: newPassword,
    });

    if (result.success) {
      Alert.alert(
        'Sucesso',
        'Senha alterada com sucesso!',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
      handleRestore();
    } else {
      Alert.alert('Erro', result.error || 'Não foi possível alterar a senha');
    }
  };

  if (!user) {
    return (
      <View className="flex w-full flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  const hasChanges = currentPassword || newPassword || confirmPassword;

  return (
    <View className="flex w-full flex-1 flex-col bg-white pt-4">
      <SecundaryHeader
        title="Alterar Senha"
        subtitle="Altere sua senha de acesso"
        
        backButtonShown
      />
      <ScrollView contentContainerClassName="flex w-full flex-col gap-4 p-4">
        <PasswordInput
          label="Senha Atual"
          placeholder="Digite sua senha atual..."
          value={currentPassword}
          onChange={setCurrentPassword}
        />
        
        <Line width="w-full" />
        
        <PasswordInput
          label="Nova Senha"
          placeholder="Digite sua nova senha..."
          value={newPassword}
          onChange={setNewPassword}
        />
        
        <PasswordInput
          label="Confirmar Nova Senha"
          placeholder="Confirme sua nova senha..."
          value={confirmPassword}
          onChange={setConfirmPassword}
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