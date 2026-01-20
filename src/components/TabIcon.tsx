import Ionicons from "@react-native-vector-icons/ionicons";
import { View } from "react-native";

const ACTIVE_COLOR = '#317A1A';
const ACTIVE_BG = '#D6E4D1';

export default function TabIcon({
   focused,
   name,
   color,
   size,
   filledName,
}: {
   focused: boolean;
   name: string;
   color: string;
   size: number;
   filledName: string;
}) {
   const iconName = focused ? filledName : name;
   const iconColor = focused ? ACTIVE_COLOR : color;

   return (
      <View
         style={{
            backgroundColor: focused ? ACTIVE_BG : 'transparent',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: size * 1.8,
            height: size * 1.8,
         }}
      >
         <Ionicons name={iconName as any} color={iconColor} size={size} />
      </View>
   );
}