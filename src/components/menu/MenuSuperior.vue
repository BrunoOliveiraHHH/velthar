<template>
  <q-toolbar class="cor-preto">
    <!-- BOTÃO MENU LATERAL (NOVO) -->
    <q-btn
      flat
      dense
      round
      icon="menu"
      aria-label="Menu"
      @click="emitToggleMenu"
      class="q-mr-sm botao-menu"
    />

    <!-- ESQUERDA -->
    <q-toolbar-title>
      {{ $t('app.nome') }}
    </q-toolbar-title>

    <q-space />

    <!-- DIREITA -->
    <BotaoNotificacao :notificacoes="notificacoes" @abrir="abrirNotificacao" />

    <SeletorIdioma />

    <q-btn flat round icon="account_circle" class="botao-usuario">
      <q-menu>
        <q-list dense style="min-width: 200px">
          <q-item>
            <q-item-section>
              <q-item-label>{{ nomeUsuario }}</q-item-label>
              <q-item-label caption>
                {{ $t(`usuario.tipos.${tipoUsuario}`) }}
              </q-item-label>
            </q-item-section>
          </q-item>

          <q-separator />

          <MenuItem :texto="t('comum.acoes.sair')" icone="logout" @clicar="logout" />
        </q-list>
      </q-menu>
    </q-btn>
  </q-toolbar>
</template>

<script setup lang="ts">
/* ================= IMPORTS ================= */
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

import SeletorIdioma from './componentes/SeletorIdioma.vue';
import MenuItem from './componentes/MenuItem.vue';
import { type Notificacao } from './componentes/BotaoNotificacao.vue';
import BotaoNotificacao from './componentes/BotaoNotificacao.vue';
import { useUsuarioStore } from 'src/stores/useUsuarioStore';

/* ================= SETUP ================= */
const { t } = useI18n();
const router = useRouter();
const usuarioStore = useUsuarioStore();

/* ================= EMITS ================= */
const emit = defineEmits<{
  toggleMenu: [];
}>();

/* ================= MOCK AUTH ================= */
const nomeUsuario = usuarioStore.nomeUsuario;
const tipoUsuario = usuarioStore.tipoUsuario.toLowerCase();

/* ================= MOCK NOTIFICAÇÕES ================= */
const notificacoes: Notificacao[] = [];

/* ================= FUNCTIONS ================= */
function emitToggleMenu() {
  emit('toggleMenu');
}

function abrirNotificacao(notificacao: Notificacao) {
  notificacao.lida = true;
}

async function logout() {
  localStorage.removeItem('token');
  await router.push({ name: 'login' });
}
</script>
