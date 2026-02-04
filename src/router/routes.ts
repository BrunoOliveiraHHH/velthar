import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('pages/LoginView.vue'),
  },

  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('pages/IndexPage.vue'),
      },

      {
        path: 'usuario',
        name: 'usuario',
        children: [
          {
            path: 'listar',
            name: 'listarUsuario',
            component: () => import('pages/usuario/ListarUsuario.vue'),
          },

          {
            path: 'cadastrar',
            name: 'cadastrarUsuario',
            component: () => import('pages/usuario/CadastrarEditarUsuario.vue'),
          },

          {
            path: 'editar/:id',
            name: 'editarUsuario',
            component: () => import('pages/usuario/CadastrarEditarUsuario.vue'),
            props: true,
          },
        ],
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/PaginaNaoEncontrada.vue'),
  },
];

export default routes;
