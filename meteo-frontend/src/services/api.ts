import axios from "axios";

const API_URL = "http://localhost:8082";

export const getAllMeteo = () => {
  return axios.get(`${API_URL}/meteo`);
};

export const createMeteo = (data: { ville: string; temperature: number }) => {
  return axios.post(`${API_URL}/meteo`, data);
};

export const searchMeteo = (ville: string) => {
  return axios.get(`${API_URL}/meteo/search`, {
    params: { ville }
  });
};
