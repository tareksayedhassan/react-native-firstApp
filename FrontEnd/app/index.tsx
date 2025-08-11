import { Link } from "expo-router";
import { Text, View } from "react-native";
import "./global.css";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-light-200">
        Welcome to Nativewind!
      </Text>
      <Link href={"/tarek"}>hello</Link>
    </View>
  );
}
