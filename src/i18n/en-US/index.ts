export default {
  /* ================= APPLICATION ================= */
  app: {
    nome: 'Velthar',
    titulo: 'Velthar',
  },

  /* ================= COMMON (REUSABLE) ================= */
  comum: {
    acoes: {
      novo: 'New',
      editar: 'Edit',
      excluir: 'Delete',
      filtrar: 'Filter',
      limpar: 'Clear',
      salvar: 'Save',
      cancelar: 'Cancel',
      sair: 'Logout',
    },

    status: {
      ativo: 'Active',
      inativo: 'Inactive',
      desativado: 'Disabled',
      offline: 'Offline',
      banido: 'Banned',
      excluido: 'Deleted',
      bloqueado: 'Blocked',
      online: 'Online',
    },

    campos: {
      nome: 'Name',
      email: 'Email',
      senha: 'Password',
      usuario: 'User',
    },
  },

  /* ================= MENU ================= */
  menu: {
    inicio: 'Home',
    configuracoes: 'Settings',

    usuario: {
      titulo: 'User',
      listar: 'List Users',
      cadastrar: 'Cadastrar Usuário',
    },
  },

  /* ================= USER ================= */
  usuario: {
    titulo: 'Users',
    novo: 'New User',
    editar: 'Edit User',
    subtitulo: {
      novo: 'Register a new user in the system',
      editar: 'Edit user information',
    },
    campos: {
      nome: 'Name',
      email: 'Email',
      tipo: 'User Type',
      status: 'Status',
      senha: 'Password',
    },
    tipos: {
      admin: 'Administrator',
      jogador: 'Player',
      gm: 'Game Master (GM)',
    },
    foto: {
      perfil: 'Profile Picture',
    },
  },

  /* ================= LOGIN ================= */
  login: {
    titulo: 'Enter the world of Velthar',

    campos: {
      usuario: 'Username',
      senha: 'Password',
    },

    placeholder: {
      usuario: 'admin',
      senha: '*****',
    },

    acoes: {
      entrar: 'Login',
    },
  },

  /* ================= DIALOGS ================= */
  dialogo: {
    excluir: {
      titulo: 'Confirm deletion',
      mensagem: 'Are you sure you want to delete this record? This action cannot be undone.',
      confirmar: 'Delete',
      cancelar: 'Cancel',
      sucesso: 'Record successfully deleted.',
    },
  },

  /* ================= TABLE ================= */
  tabela: {
    acoes: 'Actions',
    vazio: 'No records found',
    carregando: 'Loading data...',
  },

  /* ================= FOOTER ================= */
  rodape: {
    copyright: '© {ano} Velthar. All rights reserved.',
    termos: 'Terms of Use',
    privacidade: 'Privacy Policy',
    contato: 'Contact',
  },
};
