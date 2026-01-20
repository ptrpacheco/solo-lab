import { View } from "react-native"

type LineProps = {
   width: String,
}

export default function Line({ width }:LineProps){
   return <View className={`h-[2px] rounded-full bg-gray-50 ${width}`} />;
}