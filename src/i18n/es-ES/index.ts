export default {
  /* ================= APLICACIÓN ================= */
  app: {
    nome: 'Velthar',
    titulo: 'Velthar',
  },

  /* ================= COMÚN (REUTILIZABLE) ================= */
  comum: {
    acoes: {
      novo: 'Nuevo',
      editar: 'Editar',
      excluir: 'Eliminar',
      filtrar: 'Filtrar',
      limpar: 'Limpiar',
      salvar: 'Guardar',
      cancelar: 'Cancelar',
      sair: 'Cerrar sesión',
    },

    status: {
      ativo: 'Activo',
      inativo: 'Inactivo',
      desativado: 'Desactivado',
      offline: 'Desconectado',
      banido: 'Prohibido',
      excluido: 'Eliminado',
      bloqueado: 'Bloqueado',
      online: 'En línea',
    },

    campos: {
      nome: 'Nombre',
      email: 'Correo electrónico',
      senha: 'Contraseña',
      usuario: 'Usuario',
    },
  },

  /* ================= MENÚ ================= */
  menu: {
    inicio: 'Inicio',
    configuracoes: 'Configuraciones',

    usuario: {
      titulo: 'Usuario',
      listar: 'Listar Usuarios',
      cadastrar: 'Cadastrar Usuário',
    },
  },

  /* ================= USUARIO ================= */
  usuario: {
    titulo: 'Usuarios',
    novo: 'Nuevo Usuario',
    editar: 'Editar Usuario',
    subtitulo: {
      novo: 'Registre un nuevo usuario en el sistema',
      editar: 'Edite la información del usuario',
    },
    campos: {
      nome: 'Nombre',
      email: 'Correo',
      tipo: 'Tipo de Usuario',
      status: 'Estado',
      senha: 'Contraseña',
    },
    tipos: {
      admin: 'Administrador',
      jogador: 'Jugador',
      gm: 'Maestro de Juego (GM)',
    },
    foto: {
      perfil: 'Foto de Perfil',
    },
  },

  /* ================= LOGIN ================= */
  login: {
    titulo: 'Entra en el mundo de Velthar',

    campos: {
      usuario: 'Usuario',
      senha: 'Contraseña',
    },

    placeholder: {
      usuario: 'admin',
      senha: '*****',
    },

    acoes: {
      entrar: 'Entrar',
    },
  },

  /* ================= DIÁLOGOS ================= */
  dialogo: {
    excluir: {
      titulo: 'Confirmar eliminación',
      mensagem:
        '¿Está seguro de que desea eliminar este registro? Esta acción no se puede deshacer.',
      confirmar: 'Eliminar',
      cancelar: 'Cancelar',
      sucesso: 'Registro eliminado con éxito.',
    },
  },

  /* ================= TABLA ================= */
  tabela: {
    acoes: 'Acciones',
    vazio: 'No se encontraron registros',
    carregando: 'Cargando datos...',
  },

  /* ================= PIE DE PÁGINA ================= */
  rodape: {
    copyright: '© {ano} Velthar. Todos los derechos reservados.',
    termos: 'Términos de Uso',
    privacidade: 'Política de Privacidad',
    contato: 'Contacto',
  },
};
