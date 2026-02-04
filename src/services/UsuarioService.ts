import { useApi } from 'src/composables/useApi';
import type UsuarioDTO from 'src/models/usuario/UsuarioDTO';
import type UsuarioFilter from 'src/models/usuario/UsuarioFilter';
import type { Page } from 'src/models/utils/Page';

const baseURL = '/usuarios';

export default {
  /* ================= GET ALL ================= */
  async findAll(): Promise<UsuarioDTO[]> {
    return await useApi.get<UsuarioDTO[]>(baseURL);
  },

  /* ================= GET BY ID ================= */
  async load(id: number): Promise<UsuarioDTO> {
    return await useApi.get<UsuarioDTO>(`${baseURL}/${id}`);
  },

  /* ================= FILTER + PAGINATION ================= */
  async filter(filter: UsuarioFilter, page = 0, size = 10): Promise<Page<UsuarioDTO>> {
    const params = `?page=${page}&size=${size}`;

    return await useApi.post<Page<UsuarioDTO>, UsuarioFilter>(`${baseURL}/filtro${params}`, filter);
  },

  /* ================= CREATE ================= */
  async create(dto: UsuarioDTO): Promise<UsuarioDTO> {
    return await useApi.post<UsuarioDTO, UsuarioDTO>(baseURL, dto);
  },

  /* ================= UPDATE ================= */
  async update(id: number, dto: UsuarioDTO): Promise<UsuarioDTO> {
    return await useApi.put<UsuarioDTO, UsuarioDTO>(`${baseURL}/${id}`, dto);
  },

  /* ================= DELETE ================= */
  async remove(id: number): Promise<void> {
    await useApi.delete<void>(`${baseURL}/${id}`);
  },
};
