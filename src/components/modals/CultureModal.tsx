import { Text, TextInput, View } from 'react-native';
import Line from '../Line';
import Slider from '@react-native-community/slider';
import PrimaryButton from '../buttons/PrimaryButton';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState, useEffect } from 'react';

export interface AnalysisData {
  plantacao: string;
  temperatura: number;
  umidade: number;
  ph: number;
}

interface CultureModalProps {
  temperatura: number;
  umidade: number;
  ph: number;
  plantacao: string;
  handleAnalyzeConditions: (data: AnalysisData) => void;
  loading: boolean;
}

export default function CultureModal({
  temperatura,
  umidade,
  ph,
  plantacao,
  handleAnalyzeConditions,
  loading,
}: CultureModalProps) {
  const [temperature, setTemperature] = useState<number>(temperatura);
  const [humidity, setHumidity] = useState<number>(umidade);
  const [acidity, setAcidity] = useState<number>(ph);
  const [culture, setCulture] = useState<string>(plantacao);

  useEffect(() => {
    setTemperature(temperatura);
    setHumidity(umidade);
    setAcidity(ph);
    setCulture(plantacao);
  }, [temperatura, umidade, ph, plantacao]);

  const onSubmit = () => {
    handleAnalyzeConditions({
      plantacao: culture,
      temperatura: temperature,
      umidade: humidity,
      ph: acidity,
    });
  };

  return (
    <View className="flex flex-col gap-2 border-t-2 border-gray-50 bg-white p-4">
      <View className="flex flex-col gap-2">
        <Text className="font-poppins-semibold text-lg">Analisar Condições</Text>
        <Line width="w-full" />

        <View className="flex grow flex-col rounded-lg bg-white p-3 px-4 shadow-md">
          <View className="flex flex-row items-center gap-1">
            <Text className="font-poppins-light">Temperatura do Solo:</Text>
            <Text className="font-poppins-semibold">{temperature.toFixed(0)}°C</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={50}
            step={1}
            value={temperature}
            onValueChange={setTemperature}
            minimumTrackTintColor="#f4a261"
            thumbTintColor="#e76f51"
          />
        </View>

        <View className="flex grow flex-col rounded-lg bg-white p-3 px-4 shadow-md">
          <View className="flex flex-row items-center gap-1">
            <Text className="font-poppins-light">Umidade do Solo:</Text>
            <Text className="font-poppins-semibold">{humidity.toFixed(0)}%</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={100}
            step={1}
            value={humidity}
            onValueChange={setHumidity}
            minimumTrackTintColor="#2a9d8f"
            thumbTintColor="#264653"
          />
        </View>

        <View className="flex grow flex-col rounded-lg bg-white p-3 px-4 shadow-md">
          <View className="flex flex-row items-center gap-1">
            <Text className="font-poppins-light">Acidez do Solo:</Text>
            <Text className="font-poppins-semibold">{acidity.toFixed(1)}pH</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={14}
            step={0.1}
            value={acidity}
            onValueChange={setAcidity}
            minimumTrackTintColor="#e9c46a"
            thumbTintColor="#f4a261"
          />
        </View>
      </View>

      <View className="flex-row items-center gap-2">
        <TextInput
          className="h-12 grow rounded-lg border border-gray-300 px-2 font-inter-regular text-sm text-black"
          placeholderClassName="text-gray-300"
          value={culture}
          onChangeText={setCulture}
          placeholder="Digite a cultura desejada..."
          keyboardType="default"
          style={{ flexGrow: 1, flexShrink: 1, maxWidth: '100%' }}
        />
        <PrimaryButton onPress={onSubmit} disabled={!culture || loading}>
          <Ionicons name="search-outline" size={20} color="white" />
        </PrimaryButton>
      </View>
    </View>
  );
}
