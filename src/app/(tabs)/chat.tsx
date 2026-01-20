import { useState, useEffect, useRef } from 'react';
import { Text, View, ScrollView, KeyboardAvoidingView, Platform, UIManager } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import SecundaryHeader from '~/components/headers/SecundaryHeader';
import ChatInput from '~/components/inputs/ChatInput';
import { useLocation } from '~/hooks/useLocation';
import { GEMINI_KEY, OPENWEATHER_KEY } from '@env';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ThinkingText from '~/components/ThinkingText';
import CultureModal, { AnalysisData } from '~/components/modals/CultureModal';

const VALORES_INICIAIS = {
  temperatura: 25,
  umidade: 60,
  ph: 6.5,
};

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type ChatMessage = {
  role: 'user' | 'model';
  text: string;
};

type PreviousAnalysis = {
  plantacao: string;
  temperatura: number;
  umidade: number;
  ph: number;
} | null;

type WeatherData = {
  location: string;
  temperature: number;
  condition: string;
  forecast: string;
} | null;

export default function Chat() {
  const {
    latitude,
    longitude,
    locationName,
    getUserLocation,
    isLoading: isLocationLoading,
  } = useLocation();
  const [weatherData, setWeatherData] = useState<WeatherData>(null);
  const [dadosClimaticos, setDadosClimaticos] = useState<string>('');
  const [climateDataReady, setClimateDataReady] = useState(false);

  const [plantacao, setPlantacao] = useState<string>('');
  const [temperatura, setTemperatura] = useState<number>(VALORES_INICIAIS.temperatura);
  const [umidade, setUmidade] = useState<number>(VALORES_INICIAIS.umidade);
  const [ph, setPh] = useState<number>(VALORES_INICIAIS.ph);
  const [perguntaEspecifica, setPerguntaEspecifica] = useState<string>('');

  const [chat, setChat] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Olá! Sou a LabAI, a sua assistente da SoloLab. Faça uma pergunta ou expanda os controles para uma análise detalhada.',
    },
  ]);

  const [loading, setLoading] = useState<boolean>(false);
  const [previousAnalysis, setPreviousAnalysis] = useState<PreviousAnalysis>(null);
  const [isPanelExpanded, setIsPanelExpanded] = useState<boolean>(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const translateY = useSharedValue(300);
  const opacity = useSharedValue(0);

  const adicionarMensagem = (role: 'user' | 'model', text: string) => {
    setChat((prevChat) => [...prevChat, { role, text }]);
  };

  const togglePanel = () => {
    if (isPanelExpanded) {
      translateY.value = withTiming(300, { duration: 300, easing: Easing.out(Easing.ease) });
      opacity.value = withTiming(0, { duration: 300 });
      setTimeout(() => {
        setIsPanelExpanded(false);
      }, 250);
    } else {
      setIsPanelExpanded(true);
    }
  };

  useEffect(() => {
    if (isPanelExpanded) {
      translateY.value = withTiming(0, { duration: 300, easing: Easing.in(Easing.ease) });
      opacity.value = withTiming(1, { duration: 300 });
    }
  }, [isPanelExpanded]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

  const callGeminiAPI = async (history: ChatMessage[], systemPrompt: string): Promise<string> => {
    try {
      const genAI = new GoogleGenerativeAI(GEMINI_KEY);

      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
      });

      const contents = history.map((item) => ({
        role: item.role,
        parts: [{ text: item.text }],
      }));

      const result = await model.generateContent({
        contents: contents,
      });

      const response = await result.response;
      const text = response.text();

      if (!text) throw new Error('A IA não retornou uma resposta válida.');
      return text.replace(/[*_#]/g, '');
    } catch (error) {
      console.error('Erro na chamada Gemini:', error);
      throw error;
    }
  };

  const handleAnalisarCondicoes = async (data: AnalysisData) => {
    const { plantacao: novaPlantacao, temperatura: novaTemp, umidade: novaUmid, ph: novoPh } = data;

    if (loading || !novaPlantacao) {
      adicionarMensagem('model', 'Por favor, informe o tipo de plantação antes de analisar.');
      return;
    }

    setPlantacao(novaPlantacao);
    setTemperatura(novaTemp);
    setUmidade(novaUmid);
    setPh(novoPh);

    let systemPrompt: string;
    let userMessage: string;

    const promptBase = `
Você é um agrônomo especialista. 
CONTEXTO CLIMÁTICO (REGIÃO): ${dadosClimaticos}
CONTEXTO DA ANÁLISE: O usuário fornecerá dados medidos diretamente no SOLO (Temperatura do Solo, Umidade do Solo e pH).

INSTRUÇÃO: 
1. Diferencie claramente a "Temperatura Ambiente" (do clima) da "Temperatura do Solo" (informada pelo usuário).
2. Suas recomendações devem cruzar esses dados (ex: se o solo está muito quente comparado ao ambiente).
3. Responda em texto simples, direto, sem markdown.
`;

    const dadosSoloTexto = `Temp. Solo: ${novaTemp.toFixed(0)}°C, Umid. Solo: ${novaUmid.toFixed(0)}%, pH: ${novoPh.toFixed(1)}`;

    if (
      previousAnalysis &&
      previousAnalysis.plantacao.toLowerCase() === novaPlantacao.toLowerCase()
    ) {
      systemPrompt = `${promptBase} 
Compare os DADOS DO SOLO atuais com os anteriores.
Estrutura:
1. Título: "Nova Análise de Solo para [Cultura]"
2. Comparativo do Solo: O que mudou no solo?
3. Análise Cruzada: Relacione o solo atual com o clima da região.
4. Recomendações.
5. Resumo.`;

      const dadosAnterioresTexto = `Dados Anteriores (Temp. Solo: ${previousAnalysis.temperatura.toFixed(0)}°C, Umid. Solo: ${previousAnalysis.umidade.toFixed(0)}%, pH: ${previousAnalysis.ph.toFixed(1)}).`;

      userMessage = `Nova análise para a cultura: ${novaPlantacao}. \nDados Atuais (${dadosSoloTexto}). \n${dadosAnterioresTexto}.`;
    } else {
      systemPrompt = `${promptBase} 
Se a cultura for inválida, pare. Se válida:
1. Título: "Análise de Solo para [Cultura]"
2. Diagnóstico do Solo: Avalie pH, Umidade e Temperatura do Solo para essa cultura específica.
3. Fator Climático: Como o clima atual (${dadosClimaticos}) impacta esses dados do solo?
4. Recomendações Práticas.
5. Resumo.`;

      userMessage = `Analisar cultura: ${novaPlantacao}. \nDados medidos no sensor: ${dadosSoloTexto}.`;
    }

    const historyForAPI = [...chat, { role: 'user', text: userMessage } satisfies ChatMessage];

    adicionarMensagem('user', userMessage);
    setLoading(true);

    try {
      const response = await callGeminiAPI(historyForAPI, systemPrompt);
      adicionarMensagem('model', response);
      setPreviousAnalysis({
        plantacao: novaPlantacao,
        temperatura: novaTemp,
        umidade: novaUmid,
        ph: novoPh,
      });
    } catch (error: any) {
      adicionarMensagem('model', `Desculpe, não consegui obter uma resposta. Tente novamente.`);
    } finally {
      setLoading(false);
    }
  };

  const handleEnviarPergunta = async () => {
    if (loading || !perguntaEspecifica.trim()) return;

    const systemPrompt = `Aja como um agrônomo especialista. Considere: "${dadosClimaticos}". Responda em texto simples, de forma direta, sem markdown.`;
    const userMessage = perguntaEspecifica;

    const historyForAPI = [...chat, { role: 'user', text: userMessage } satisfies ChatMessage];

    adicionarMensagem('user', userMessage);
    setPerguntaEspecifica('');
    setLoading(true);

    try {
      const response = await callGeminiAPI(historyForAPI, systemPrompt);
      adicionarMensagem('model', response);
    } catch (error: any) {
      adicionarMensagem('model', `Desculpe, não consegui processar sua pergunta.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserLocation();
  }, [getUserLocation]);

  useEffect(() => {
    if (latitude && longitude) fetchWeatherData(latitude, longitude);
  }, [latitude, longitude]);

  const fetchWeatherData = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}&units=metric&lang=pt_br`
      );

      if (!response.ok) throw new Error('Erro ao buscar dados climáticos');

      const data = await response.json();
      const current = data.list[0];
      const temp = Math.round(current.main.temp);
      const condition = current.weather[0].description;

      const temps = data.list.slice(0, 24).map((item: any) => item.main.temp);
      const minTemp = Math.round(Math.min(...temps));
      const maxTemp = Math.round(Math.max(...temps));
      const location = locationName || data.city.name;

      const weatherInfo: WeatherData = {
        location,
        temperature: temp,
        condition,
        forecast: `temperaturas entre ${minTemp}°C e ${maxTemp}°C`,
      };

      setWeatherData(weatherInfo);

      const climateString = `Condições atuais em ${location}: ${temp}°C, ${condition}. Previsão: ${weatherInfo.forecast}.`;
      setDadosClimaticos(climateString);
      setClimateDataReady(true);
    } catch (error) {
      console.error('Erro ao buscar clima:', error);
      setClimateDataReady(false);
    }
  };

  return (
    <View className="flex flex-1 flex-col bg-white pt-4">
      <SecundaryHeader title="Chat" subtitle="Pergunte à nossa IA" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
        <ScrollView
          ref={scrollViewRef}
          contentContainerClassName="flex flex-col gap-4 p-4"
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}>
          {chat.map((mensagem, index) => (
            <View
              key={index}
              className={`p-4 ${
                mensagem.role === 'user'
                  ? 'max-w-4/5 self-end rounded-lg rounded-ee-none bg-green-500'
                  : 'max-w-full self-start rounded-lg rounded-se-none bg-green-100'
              }`}>
              <Text
                className={`font-poppins-regular text-black ${
                  mensagem.role === 'user' ? 'text-white' : 'text-black'
                }`}>
                {mensagem.text}
              </Text>
            </View>
          ))}

          {loading && (
            <View className="w-4/5 self-start rounded-lg rounded-se-none bg-green-100 p-4">
              <ThinkingText />
            </View>
          )}
        </ScrollView>

        {isPanelExpanded && (
          <Animated.View
            style={[animatedStyle, { position: 'absolute', bottom: 0, left: 0, right: 0 }]}>
            <CultureModal
              temperatura={temperatura}
              umidade={umidade}
              ph={ph}
              plantacao={plantacao}
              handleAnalyzeConditions={handleAnalisarCondicoes}
              loading={loading}
            />
          </Animated.View>
        )}
      </KeyboardAvoidingView>
      <ChatInput
        onPressAdd={togglePanel}
        onChangeText={setPerguntaEspecifica}
        onPressSend={handleEnviarPergunta}
        textValue={perguntaEspecifica}
        loading={loading}
      />
    </View>
  );
}
