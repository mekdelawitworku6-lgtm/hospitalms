import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import api from "../../src/api";
import { router } from "expo-router";

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [labs, setLabs] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!query || query.trim() === "") {
      alert("Please enter search text");
      return;
    }

    try {
      const res = await api.get(`/search?q=${encodeURIComponent(query.trim())}`);

      console.log("RESULTS:", res.data);

      const data = Array.isArray(res.data) ? res.data : [];

      const h = data.filter((item: any) => item.type?.toLowerCase() === "hospital");
      const d = data.filter((item: any) => item.type?.toLowerCase() === "doctor");
      const l = data.filter((item: any) => item.type?.toLowerCase() === "lab");

      setHospitals(h);
      setDoctors(d);
      setLabs(l);
      setSearched(true);
    } catch (err) {
      console.log(err);
      setHospitals([]);
      setDoctors([]);
      setLabs([]);
      setSearched(true);
    }
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Search Healthcare</Text>

      <TextInput
        placeholder="Search hospital, doctor, or category (bone, child...)"
        value={query}
        onChangeText={setQuery}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 8,
        }}
      />

      <TouchableOpacity
        onPress={handleSearch}
        style={{
          backgroundColor: "blue",
          padding: 12,
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Search</Text>
      </TouchableOpacity>

      {hospitals.length > 0 && (
        <View>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>Hospitals</Text>

          {hospitals.map((item: any) => (
            <TouchableOpacity
              key={item._id}
              onPress={() => router.push(`/hospital/${item._id}`)}
              style={{ marginBottom: 10 }}
            >
              <Text>{item.name}</Text>
              <Text>{item.location}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {doctors.length > 0 && (
        <View>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>Doctors</Text>

          {doctors.map((item: any) => (
            <View key={item._id} style={{ marginBottom: 10 }}>
              <Text>{item.name}</Text>
              <Text>{item.specialization}</Text>
            </View>
          ))}
        </View>
      )}

      {labs.length > 0 && (
        <View>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>Labs</Text>

          {labs.map((item: any) => (
            <View key={item._id} style={{ marginBottom: 10 }}>
              <Text>{item.name}</Text>
            </View>
          ))}
        </View>
      )}

      {searched &&
        hospitals.length === 0 &&
        doctors.length === 0 &&
        labs.length === 0 && <Text>No results found</Text>}
    </ScrollView>
  );
}
