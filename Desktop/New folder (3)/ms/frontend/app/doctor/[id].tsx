import { useLocalSearchParams } from "expo-router";
import { View, Text } from "react-native";

export default function DoctorProfile() {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ padding: 20 }}>
      <Text>Doctor Profile</Text>
      <Text>ID: {id}</Text>
    </View>
  );
}