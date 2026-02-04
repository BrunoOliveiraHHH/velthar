import { defineRouter } from '#q-app/wrappers';
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';
import routes from './routes';
import { useUsuarioStore } from 'src/stores/useUsuarioStore';

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default defineRouter(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token');
    const usuarioStore = useUsuarioStore();
    const usuarioLogado = !!usuarioStore.currentUsuario;

    const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);

    if (token && !usuarioStore.currentUsuario) {
      usuarioStore.initFromToken();
    }

    if (requiresAuth && (!token || !usuarioLogado)) {
      next({ name: 'login' });
      return;
    }

    if (to.name === 'login' && token && usuarioLogado) {
      next({ name: 'home' });
      return;
    }

    next();
  });

  return Router;
});
