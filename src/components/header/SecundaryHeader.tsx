import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, Text, View } from 'react-native';
import { profilePicture } from '~/assets';
import Line from '../Line';
import { useRouter } from 'expo-router';
import { useAuthStore } from '~/hooks/useAuthStore';

type SecundaryHeaderProps = {
  title: string;
  subtitle: string;
  backButtonShown?: boolean;
  onPressHelp?: () => void;
};

export default function SecundaryHeader({
  title,
  subtitle,
  backButtonShown,
  onPressHelp,
}: SecundaryHeaderProps) {
  const router = useRouter();

  const { user } = useAuthStore()

  if (!user) {
    return null;
  }

  return (
    <>
      <View className="flex w-full flex-row items-center justify-between px-4">
        <Image
          source={user.profilePicture ? { uri: user.profilePicture } : profilePicture}
          className="size-12 rounded-full border-2 border-green-500"
        />
      </View>
      <View className="flex w-full flex-row items-start justify-between p-4">
        <View className="flex flex-row items-center gap-2">
          {backButtonShown && (
            <Pressable
              className="rounded-lg border-2 border-gray-700 p-1"
              onPress={() => router.back()}>
              <Ionicons name="arrow-back-outline" size={16} color={'#3A3A3A'} />
            </Pressable>
          )}
          <View className="flex flex-col gap-1">
            <Text className="font-poppins-semibold text-lg">{title}</Text>
            <Text className="font-poppins-light text-xs">{subtitle}</Text>
          </View>
        </View>
        {onPressHelp !=
          void (
            <View className="flex size-7 items-center justify-center rounded-full bg-gray-300">
              <Ionicons name="help-outline" size={16} color="#fff" />
            </View>
          )}
      </View>
      <Line width="w-full" />
    </>
  );
}
