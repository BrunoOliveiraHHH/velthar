<template>
  <q-btn flat round dense icon="notifications" class="botao-notificacao">
    <q-badge v-if="quantidadeNaoLidas > 0" color="red" floating rounded />

    <q-menu anchor="bottom right" self="top right" class="cor-vermelho">
      <q-list dense style="min-width: 280px">
        <q-item-label header class="cor-vermelho"> Notificações </q-item-label>

        <q-item
          v-for="notificacao in notificacoes"
          :key="notificacao.id"
          clickable
          @click="abrirNotificacao(notificacao)"
          :class="{ 'notificacao--nao-lida': !notificacao.lida }"
        >
          <q-item-section>
            <q-item-label>{{ notificacao.titulo }}</q-item-label>
            <q-item-label caption>
              {{ notificacao.descricao }}
            </q-item-label>
          </q-item-section>
        </q-item>

        <q-separator v-if="notificacoes.length > 0" />

        <q-item v-if="notificacoes.length === 0">
          <q-item-section>
            <q-item-label>Nenhuma notificação</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup lang="ts">
import { computed } from 'vue';

/* ================= TYPES ================= */
export interface Notificacao {
  id: number | string;
  titulo: string;
  descricao?: string;
  lida: boolean;
}

/* ================= PROPS ================= */
const props = defineProps<{
  notificacoes: Notificacao[];
}>();

/* ================= EMITS ================= */
const emit = defineEmits<{
  (e: 'abrir', notificacao: Notificacao): void;
}>();

/* ================= COMPUTED ================= */
const quantidadeNaoLidas = computed(() => props.notificacoes.filter((n) => !n.lida).length);

/* ================= FUNCTIONS ================= */
function abrirNotificacao(notificacao: Notificacao) {
  emit('abrir', notificacao);
}
</script>
