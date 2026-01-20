import { ActivityIndicator, Alert, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import { useEffect, useState } from 'react';
import SelectInput from '~/components/inputs/SelectInput';
import SecundaryButton from '~/components/buttons/SecundaryButton';
import PrimaryButton from '~/components/buttons/PrimaryButton';
import Ionicons from '@expo/vector-icons/Ionicons';
import LabelInput from '~/components/inputs/LabelInput';
import { useSensors } from '~/hooks/useSensors';
import SensorAlert from '~/components/alerts/SensorAlert';
import StaticMapImage from '~/components/StaticMapImage';

const iconOptions = [
  { label: 'Água', value: 'water', icon: 'water' },
  { label: 'Folha', value: 'leaf', icon: 'leaf' },
  { label: 'Sol', value: 'sunny', icon: 'sunny' },
  { label: 'Termômetro', value: 'thermometer', icon: 'thermometer' },
  { label: 'Nuvem', value: 'cloud', icon: 'cloud' },
  { label: 'Raio', value: 'flash', icon: 'flash' },
  { label: 'Gota', value: 'rainy', icon: 'rainy' },
  { label: 'Localização', value: 'location', icon: 'location' },
];

const colorOptions = [
  { label: 'Verde', value: '#317A1A', color: '#317A1A' },
  { label: 'Azul', value: '#1E40AF', color: '#1E40AF' },
  { label: 'Vermelho', value: '#DC2626', color: '#DC2626' },
  { label: 'Amarelo', value: '#F59E0B', color: '#F59E0B' },
  { label: 'Roxo', value: '#7C3AED', color: '#7C3AED' },
  { label: 'Rosa', value: '#EC4899', color: '#EC4899' },
  { label: 'Laranja', value: '#EA580C', color: '#EA580C' },
  { label: 'Cinza', value: '#6B7280', color: '#6B7280' },
];

const plantationTypeOptions = [
  { label: 'Alface', value: 'Alface' },
  { label: 'Tomate', value: 'Tomate' },
  { label: 'Cenoura', value: 'Cenoura' },
  { label: 'Pepino', value: 'Pepino' },
  { label: 'Batata', value: 'Batata' },
  { label: 'Milho', value: 'Milho' },
  { label: 'Feijão', value: 'Feijão' },
  { label: 'Outros', value: 'Outros' },
];

export default function SensorStats() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [name, setName] = useState('');
  const [plantationType, setPlantationType] = useState('');
  const [color, setColor] = useState('');
  const [type, setType] = useState('');
  const [location, setLocation] = useState({ latitude: 0, longitude: 0 });
  const [originalData, setOriginalData] = useState<any>(null);

  const { fetchSensorById, updateSensor, sensors, isLoading } = useSensors();

  useEffect(() => {
    const loadSensor = async () => {
      try {
        const data = await fetchSensorById(id!);
        setName(data.name);
        setPlantationType(data.plantationType);
        setType(data?.icon?.type || '');
        setColor(data?.icon?.color || '');
        setLocation(data?.location || { latitude: 0, longitude: 0 });
        setOriginalData(data);
      } catch (error) {
        console.error('Erro ao buscar sensor:', error);
      }
    };
    loadSensor();
  }, [id]);

  const handleRestore = () => {
    if (originalData) {
      setName(originalData.name);
      setPlantationType(originalData.plantationType);
      setType(originalData?.icon?.type || '');
      setColor(originalData?.icon?.color || '');
      setLocation(originalData?.location || { latitude: 0, longitude: 0 });
    }
  };

  const handleSave = async () => {
    try {
      await updateSensor(id!, {
        name,
        plantationType,
        icon: { type, color },
      });
      Alert.alert('Sucesso', 'Sensor atualizado com sucesso!');
      router.back();
    } catch (error) {
      console.error('Erro ao salvar sensor:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o sensor.');
    }
  };

  return (
    <View className="relative flex w-full flex-1 flex-col bg-white py-4">
      <SecundaryHeader
        title={name || 'Sensor'}
        subtitle="Edite as informações de seu sensor"
        backButtonShown
      />
      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#317A1A" size={36} />
        </View>
      ) : sensors ? (
        <>
          <ScrollView
            contentContainerStyle={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 16,
              padding: 16,
              width: '100%',
            }}>
            <View className="flex w-full flex-col gap-4">
              <View className="flex flex-col gap-1">
                <Text className="font-poppins-light text-sm text-black">Localização</Text>
                <StaticMapImage latitude={location.latitude} longitude={location.longitude} name={name} />
              </View>
              <LabelInput
                label="Nome do Sensor"
                placeholder="Digite o nome do sensor"
                value={name}
                onChange={setName}
              />
              <View className="flex w-full flex-row items-end gap-2">
                <SelectInput
                  label="Ícone"
                  placeholder="Selecione o ícone"
                  value={type}
                  onChangeText={setType}
                  width="grow"
                  options={iconOptions}
                />
                <SelectInput
                  label="Cor"
                  placeholder="Selecione a cor"
                  value={color}
                  onChangeText={setColor}
                  width="grow"
                  options={colorOptions}
                />
              </View>
              <SelectInput
                label="Tipo de Plantação"
                placeholder="Selecione o tipo de plantação"
                value={plantationType}
                onChangeText={setPlantationType}
                options={plantationTypeOptions}
              />
            </View>
          </ScrollView>
        </>
      ) : (
        <>
          <View className="flex flex-1 flex-col items-center justify-center">
            <SensorAlert />
          </View>
        </>
      )}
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
