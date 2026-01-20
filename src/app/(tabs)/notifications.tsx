import { View } from 'react-native';
import NotificationAlert from '~/components/alerts/NotificationAlert';
import SecundaryHeader from '~/components/headers/SecundaryHeader';

export default function Notifications() {
  return (
    <View className="flex flex-1 flex-col bg-white pt-4">
      <SecundaryHeader
        title="Notificações"
        subtitle="Confira suas últimas notificações"
        
      />
      <View className="flex flex-1 flex-col gap-4 p-4">
        <NotificationAlert />
      </View>
    </View>
  );
}
