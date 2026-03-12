import { useUser } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { Text, View } from "react-native";

const Index = () => {
  const { user } = useUser();

  if (user) {
    router.replace("/(tabs)/home");
  } else {
    router.replace("/(auth)/sign-in");
  }

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-lg font-JakartaSemiBold">Loading...</Text>
    </View>
  );
};

export default Index;

