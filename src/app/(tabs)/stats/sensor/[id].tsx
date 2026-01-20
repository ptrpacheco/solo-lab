import { ScrollView, Text, View, RefreshControl, ActivityIndicator } from 'react-native';
import { useEffect, useMemo, useState, useCallback } from 'react';
import { useLocalSearchParams } from 'expo-router';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import Element from '~/components/Elements';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSensors } from '~/hooks/useSensors';
import { useReadings } from '~/hooks/useReadings';
import Line from '~/components/Line';
import { GEMINI_KEY } from '@env';
import ThinkingText from '~/components/ThinkingText';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface Statistics {
  temperature: number;
  humidity: number;
  acidity: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

interface Reading {
  onCreated: string;
  statistics: Statistics;
}

interface Sensor {
  id: string;
  name: string;
  summary?: string;
}

export default function SensorStats() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [sensor, setSensor] = useState<Sensor | null>(null);
  const [loadingSummary, setLoadingSummary] = useState<boolean>(false);

  const { fetchSensorById } = useSensors();
  const { fetchReadingsBySensor, readings, isLoading } = useReadings();

  const latestReading = useMemo(() => {
    if (!readings || readings.length === 0) return null;

    return readings.reduce(
      (latest, curr) => (new Date(curr.onCreated) > new Date(latest.onCreated) ? curr : latest),
      readings[0]
    );
  }, [readings]);

  const generateSensorSummary = async (currentSensorName: string, reading: Reading) => {
    if (!reading) return 'Nenhuma leitura disponível.';

    setLoadingSummary(true);

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_KEY);

      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction:
          'Você é um agrônomo especialista. Analise os dados do sensor e gere um resumo curto, simples e direto, focando na saúde da plantação. Não use markdown. Seja breve.',
      });

      const readingInfo = {
        sensor: currentSensorName,
        timestamp: reading.onCreated,
        data: reading.statistics,
      };

      const result = await model.generateContent(
        `Analise estes dados: ${JSON.stringify(readingInfo)}`
      );

      const responseText = result.response.text();
      return responseText ? responseText.replace(/[*_#]/g, '') : 'Sem resposta da IA.';
    } catch (error: any) {
      console.error('Erro Gemini:', error);
      return 'Não foi possível gerar o resumo no momento.';
    } finally {
      setLoadingSummary(false);
    }
  };

  useEffect(() => {
    const loadInitialData = async () => {
      if (!id) return;
      const fetchedSensor = await fetchSensorById(id);
      if (fetchedSensor) {
        setSensor(fetchedSensor);
        await fetchReadingsBySensor(id);
      }
    };
    loadInitialData();
  }, [id]);

  useEffect(() => {
    if (!id) return;

    const intervalId = setInterval(() => {
      fetchReadingsBySensor(id);
    }, 2000);

    return () => clearInterval(intervalId);
  }, [id]);

  const onRefresh = useCallback(async () => {
    if (!id || !sensor) return;

    await fetchReadingsBySensor(id);

    if (latestReading) {
      const newSummary = await generateSensorSummary(sensor.name, latestReading);
      setSensor((prev) => (prev ? { ...prev, summary: newSummary } : null));
    }
  }, [id, sensor, latestReading]);

  if (!sensor) {
    return (
      <View className="flex-1 bg-white pt-4">
        <SecundaryHeader title="Sensor" subtitle="Carregando..." backButtonShown />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#317A1A" size={32} />
        </View>
      </View>
    );
  }

  if (!isLoading && !latestReading) {
    return (
      <View className="flex-1 bg-white pt-4">
        <SecundaryHeader title={sensor.name} subtitle="Detalhes do sensor" backButtonShown />
        <View className="flex-1 items-center justify-center p-4">
          <Ionicons name="analytics-outline" size={64} color="#9CA3AF" />
          <Text className="mt-4 text-gray-500">Nenhuma leitura encontrada</Text>
        </View>
      </View>
    );
  }

  const stats = latestReading?.statistics;

  return (
    <View className="flex-1 bg-white pt-4">
      <SecundaryHeader title={sensor.name} subtitle="Confira as informações" backButtonShown />

      <ScrollView
        contentContainerClassName="flex-col p-4 gap-4"
        refreshControl={<RefreshControl refreshing={loadingSummary} onRefresh={onRefresh} />}>
        <View className="flex flex-col gap-2 rounded-lg border border-gray-100 bg-white px-4 py-6 shadow-lg">
          <View className="flex-row items-center gap-2">
            <Ionicons name="sparkles" size={16} color="#317A1A" />
            <Text className="font-poppins-semibold text-lg text-gray-700">Resumo da LabAI</Text>
          </View>
          {loadingSummary ? (
            <ThinkingText />
          ) : (
            <Text className="font-poppins-regular leading-6 text-gray-700">
              {sensor.summary || 'Arraste para baixo para gerar uma análise da IA.'}
            </Text>
          )}
        </View>

        <Line width="w-full" />

        {stats && (
          <View className="flex-row flex-wrap gap-2">
            <Element
              icon="temperature"
              color="red"
              label="Temperatura"
              value={stats.temperature}
              unit="ºC"
            />
            <Element icon="humidity" color="blue" label="Umidade" value={stats.humidity} unit="%" />
            <Element icon="acidity" color="purple" label="Acidez" value={stats.acidity} unit="pH" />
            <Element
              icon="nitrogen"
              color="green"
              label="Nitrogênio"
              value={stats.nitrogen}
              unit="kg/ha"
            />
            <Element
              icon="phosphorus"
              color="yellow"
              label="Fósforo"
              value={stats.phosphorus}
              unit="kg/ha"
            />
            <Element
              icon="potassium"
              color="pink"
              label="Potássio"
              value={stats.potassium}
              unit="kg/ha"
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}
