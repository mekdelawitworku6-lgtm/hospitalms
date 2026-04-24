import axios from "axios";
import { Platform } from "react-native";

const baseURL =
  Platform.OS === "web"
    ? "http://localhost:5000/api"
    : "http://192.168.1.6:5000/api";

export const api = axios.create({
  baseURL,
});

export default api;
