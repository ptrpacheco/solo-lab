import { Image, Text, View } from 'react-native';
import { profilePicture } from '~/assets';
import { useAuthStore } from '~/hooks/useAuthStore';

type HomeHeaderProps = {
  title: string;
  subtitle: string;
};

export default function HomeHeader({ title, subtitle }: HomeHeaderProps) {
  const { user } = useAuthStore();
  
  if (!user) {
    return null;
  }

  return (
    <>
      <View className="flex w-full flex-row items-center justify-between">
        <View className="flex flex-row items-center justify-center gap-1">
          <Image
            source={user.profilePicture ? { uri: user.profilePicture } : profilePicture}
            className="size-12 rounded-full border-2 border-white"
          />
          <View className="flex flex-col">
            <Text className="font-poppins-regular text-lg text-white">{title}</Text>
            <Text className="font-poppins-light text-xs text-white">{subtitle}</Text>
          </View>
        </View>
      </View>
    </>
  );
}
