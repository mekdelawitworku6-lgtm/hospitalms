import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { View, Text, ScrollView } from "react-native";
import api from "../../src/api";
import { router } from "expo-router";
export default function HospitalDetail() {
  const { id } = useLocalSearchParams();

  const [hospital, setHospital] = useState(null);

  useEffect(() => {
    fetchHospital();
  }, []);

  const fetchHospital = async () => {
    try {
      const res = await api.get(`/hospitals/${id}`);
      setHospital(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!hospital) return <Text>Loading...</Text>;

  return (
    <ScrollView style={{ padding: 20 }}>

      <Text style={{ fontSize: 22 }}>{hospital.name}</Text>

      <Text>📍 {hospital.location}</Text>

      {/* SERVICES */}
      <Text style={{ marginTop: 15, fontSize: 18 }}>Services</Text>
      {hospital.services?.map((s, i) => (
        <Text key={i}>• {s}</Text>
      ))}

      {/* EQUIPMENT */}
      <Text style={{ marginTop: 15, fontSize: 18 }}>Equipment</Text>
      {hospital.equipment?.map((e, i) => (
        <Text key={i}>• {e}</Text>
      ))}

      {/* DOCTORS */}
      <Text style={{ marginTop: 15, fontSize: 18 }}>Doctors</Text>
      {hospital.doctors?.map((doc) => (
        <View key={doc._id} style={{ marginBottom: 10 }}>
          <Text>{doc.name}</Text>
          <Text>{doc.specialization}</Text>
        </View>
      ))}

    </ScrollView>
  );
}