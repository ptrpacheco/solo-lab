import { Tabs } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import TabIcon from '~/components/TabIcon';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          boxShadow: '0px -6px 10px rgba(0, 0, 0, 0.1)',
          justifyContent: 'center',
          alignItems: 'center',
          height: 72,
          paddingTop: 12,
          backgroundColor: '#FFFFFF',
          borderColor: '#F1F1F1',
        },
        headerTintColor: '#317A1A',
        tabBarHideOnKeyboard: true,
      }}>
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          title: 'Home',
          tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
          tabBarIcon: ({ focused, color, size }) => (
            <TabIcon
              focused={focused}
              name="home-outline"
              filledName="home"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          headerShown: false,
          title: 'Estatísticas',
          tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
          tabBarIcon: ({ focused, color, size }) => (
            <TabIcon
              focused={focused}
              name="stats-chart-outline"
              filledName="stats-chart"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          headerShown: false,
          title: 'LabAI',
          tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
          tabBarIcon: ({ focused, color, size }) => (
            <TabIcon
              focused={focused}
              name="chatbubble-ellipses-outline"
              filledName="chatbubble-ellipses"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          headerShown: false,
          title: 'Notificações',
          tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
          tabBarIcon: ({ focused, color, size }) => (
            <TabIcon
              focused={focused}
              name="notifications-outline"
              filledName="notifications"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          title: 'Configurações',
          tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
          tabBarIcon: ({ focused, color, size }) => (
            <TabIcon
              focused={focused}
              name="settings-outline"
              filledName="settings"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
