import axios from 'axios';

interface LoginResponse {
  token: string;
  nome: string;
}

const API_URL = 'http://localhost:3000/api'; // altere para seu backend

export default {
  async login(usuario: string, senha: string): Promise<LoginResponse> {
    const response = await axios.post<LoginResponse>(`${API_URL}/login`, {
      usuario,
      senha,
    });

    return response.data;
  },
};
