import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { useRouter } from "expo-router";
import { api } from "../src/api";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", {
        name,
        phone,
        password,
        role: "patient",
      });

      alert("Registered successfully");
      router.push("/login");
    } catch (err: any) {
      console.log(err.response?.data || err.message);
      alert("Registration failed");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Name</Text>
      <TextInput style={{ borderWidth: 1 }} value={name} onChangeText={setName} />

      <Text>Phone</Text>
      <TextInput style={{ borderWidth: 1 }} value={phone} onChangeText={setPhone} />

      <Text>Password</Text>
      <TextInput
        style={{ borderWidth: 1 }}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Register" onPress={handleRegister} />
      <Button title="Go to Login" onPress={() => router.push("/login")} />
    </View>
  );
}
