import { defineStore, acceptHMRUpdate } from 'pinia';
import AutenticacaoService from 'src/services/AutenticacaoService';
import UsuarioDTO from 'src/models/usuario/UsuarioDTO';
import { getJwtClaims } from 'src/utlis/JwtUtils';

const TOKEN_KEY = 'token';

export const useUsuarioStore = defineStore('usuarioStore', {
  state: () => ({
    currentUsuario: null as UsuarioDTO | null,
  }),

  getters: {
    isLoggedIn: (state): boolean => !!state.currentUsuario,
    nomeUsuario: (state): string => state.currentUsuario?.nome ?? '',
    tipoUsuario: (state): string => state.currentUsuario?.tipoUsuario ?? '',
  },

  actions: {
    async login(usuario: string, senha: string): Promise<boolean> {
      try {
        const response = await AutenticacaoService.login(usuario, senha);

        localStorage.setItem(TOKEN_KEY, response.token);

        const claims = getJwtClaims();
        if (!claims) {
          throw new Error('Token inválido');
        }

        this.currentUsuario = this.buildUsuarioFromClaims(claims);

        return true;
      } catch (error) {
        console.error('Erro no login:', error);
        this.clearSession();
        return false;
      }
    },

    logout(): void {
      this.clearSession();
    },

    initFromLocalStorage(): void {
      const claims = getJwtClaims();

      if (!claims) {
        this.clearSession();
        return;
      }

      this.currentUsuario = this.buildUsuarioFromClaims(claims);
    },

    initFromToken(): void {
      const claims = getJwtClaims();

      if (!claims) {
        this.logout();
        return;
      }

      const usuario = new UsuarioDTO();
      usuario.id = 0;
      usuario.nome = claims.nome;
      usuario.email = claims.email;
      usuario.senha = '';
      usuario.tipoUsuario = claims.tipoUsuario;
      usuario.status = claims.status;

      this.currentUsuario = usuario;
    },

    /* ================= PRIVATE ================= */

    buildUsuarioFromClaims(claims: {
      nome: string;
      email: string;
      tipoUsuario: string;
      status: string;
    }): UsuarioDTO {
      const usuario = new UsuarioDTO();

      usuario.id = 0;
      usuario.nome = claims.nome;
      usuario.email = claims.email;
      usuario.senha = '';
      usuario.tipoUsuario = claims.tipoUsuario;
      usuario.status = claims.status;

      return usuario;
    },

    clearSession(): void {
      this.currentUsuario = null;
      localStorage.removeItem(TOKEN_KEY);
    },
  },
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUsuarioStore, import.meta.hot));
}
