export default {
  /* ================= APLICAÇÃO ================= */
  app: {
    nome: 'Velthar',
    titulo: 'Velthar',
  },

  /* ================= COMUM (REUTILIZÁVEL) ================= */
  comum: {
    acoes: {
      novo: 'Novo',
      editar: 'Editar',
      excluir: 'Excluir',
      filtrar: 'Filtrar',
      limpar: 'Limpar',
      salvar: 'Salvar',
      cancelar: 'Cancelar',
      sair: 'Sair',
    },

    status: {
      ativo: 'Ativo',
      inativo: 'Inativo',
      desativado: 'Desativado',
      offline: 'Offline',
      banido: 'Banido',
      excluido: 'Excluido',
      bloqueado: 'Bloqueado',
      online: 'Online',
    },

    campos: {
      nome: 'Nome',
      email: 'Email',
      senha: 'Senha',
      usuario: 'Usuário',
    },
  },

  /* ================= MENU ================= */
  menu: {
    inicio: 'Início',
    configuracoes: 'Configurações',

    usuario: {
      titulo: 'Usuário',
      listar: 'Listar Usuários',
    },

    usuarios: {
      titulo: 'Usuários',
    },
  },

  /* ================= USUÁRIO ================= */
  usuario: {
    titulo: 'Usuários',

    campos: {
      nome: 'Nome',
      email: 'Email',
      tipo: 'Tipo de usuário',
      status: 'Status',
    },

    tipos: {
      admin: 'Administrador',
      jogador: 'Jogador',
      gm: 'Mestre(GM)',
    },
  },

  /* ================= LOGIN ================= */
  login: {
    titulo: 'Entre no mundo de Velthar',

    campos: {
      usuario: 'Usuário',
      senha: 'Senha',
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
      titulo: 'Confirmar exclusão',
      mensagem: 'Tem certeza que deseja excluir este registro? Esta ação não pode ser desfeita.',
      confirmar: 'Excluir',
      cancelar: 'Cancelar',
      sucesso: 'Registro excluído com sucesso.',
    },
  },

  /* ================= TABELA ================= */
  tabela: {
    acoes: 'Ações',
    vazio: 'Nenhum registro encontrado',
    carregando: 'Carregando dados...',
  },

  /* ================= RODAPÉ ================= */
  rodape: {
    copyright: '© {ano} Velthar. Todos os direitos reservados.',
    termos: 'Termos de Uso',
    privacidade: 'Política de Privacidade',
    contato: 'Contato',
  },
};
