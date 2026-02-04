export default class ApiResponse<T> {
  codigo!: number;
  dados!: T;
  httpStatus!: number;
  mensagem!: string;
  sucesso!: boolean;
}
