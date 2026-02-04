import { jwtDecode } from 'jwt-decode';
import type UsuarioDTO from 'src/models/usuario/UsuarioDTO';
const TOKEN_KEY = 'token';

export function getJwtClaims(): UsuarioDTO | null {
  const token = localStorage.getItem(TOKEN_KEY);

  if (!token) {
    return null;
  }

  try {
    return jwtDecode<UsuarioDTO>(token);
  } catch {
    return null;
  }
}
