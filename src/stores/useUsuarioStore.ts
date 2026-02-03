import { defineStore, acceptHMRUpdate } from 'pinia';
import AutenticacaoService from '../services/AutenticacaoService';

interface Usuario {
  nome: string;
  token: string;
}

export const useUsuarioStore = defineStore('usuarioStore', {
  state: () => ({
    currentUsuario: null as Usuario | null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.currentUsuario,
    nomeUsuario: (state) => state.currentUsuario?.nome ?? '',
    token: (state) => state.currentUsuario?.token ?? '',
  },
  actions: {
    async login(usuario: string, senha: string): Promise<boolean> {
      try {
        const response = await AutenticacaoService.login(usuario, senha);

        localStorage.setItem('token', response.token);

        this.currentUsuario = {
          nome: response.nome,
          token: response.token,
        };

        return true;
      } catch (error) {
        console.error('Erro no login:', error);
        this.currentUsuario = null;
        localStorage.removeItem('token');
        return false;
      }
    },

    logout(): void {
      this.currentUsuario = null;
      localStorage.removeItem('token');
    },

    initFromLocalStorage(): void {
      const token = localStorage.getItem('token');
      if (token) {
        this.currentUsuario = {
          nome: 'Usuário',
          token,
        };
      }
    },
  },
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUsuarioStore, import.meta.hot));
}
