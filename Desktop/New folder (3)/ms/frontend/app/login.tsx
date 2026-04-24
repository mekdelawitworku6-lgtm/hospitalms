import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { useRouter } from "expo-router";
import { api } from "../src/api";

export default function Login() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        phone,
        password,
      });

      const token = res.data.token;

      console.log("TOKEN:", token);

      alert("Login successful");

      // go to home tab
      router.replace("/(tabs)");
    } catch (err: any) {
      console.log(err.response?.data || err.message);
      alert("Login failed");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Phone</Text>
      <TextInput style={{ borderWidth: 1 }} value={phone} onChangeText={setPhone} />

      <Text>Password</Text>
      <TextInput
        style={{ borderWidth: 1 }}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
