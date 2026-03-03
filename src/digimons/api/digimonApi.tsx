import axios from "axios";

const API_BASE_URL = "https://digi-api.com/api/v1/digimon";

export const digimonApiService = {
  getAllDigimons: async (page: number = 0, size: number = 12) => {
    const response = await axios.get(
      `${API_BASE_URL}?page=${page}&size=${size}`,
    );
    return response.data;
  },

  searchByName: async (name: string) => {
    const response = await axios.get(
      `${API_BASE_URL}?name=${encodeURIComponent(name)}`,
    );
    return response.data;
  },

  searchByLevel: async (level: string) => {
    const response = await axios.get(
      `${API_BASE_URL}?level=${encodeURIComponent(level)}`,
    );
    return response.data;
  },
};
