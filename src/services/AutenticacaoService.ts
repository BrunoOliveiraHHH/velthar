import { useApi } from 'src/composables/useApi';
import type JwtTokenDTO from 'src/models/autenticacao/JwtTokenDTO';
import type UsuarioAutenticacaoDTO from 'src/models/autenticacao/UsuarioAutenticacaoDTO';

export default {
  async login(usuario: string, senha: string): Promise<JwtTokenDTO> {
    const body: UsuarioAutenticacaoDTO = {
      username: usuario,
      password: senha,
    };

    const response = await useApi.post<JwtTokenDTO, UsuarioAutenticacaoDTO>(
      `/autenticacao/login`,
      body,
    );

    return response;
  },
};
