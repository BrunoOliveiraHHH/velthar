<template>
  <q-drawer v-model="modelValue" show-if-above :width="280" :breakpoint="700" class="cor-preto">
    <q-scroll-area class="fit">
      <q-list padding>
        <!-- INÍCIO -->
        <MenuItem
          :texto="t('menu.inicio')"
          icone="home"
          :ativo="rotaAtual === 'home'"
          @clicar="irPara('home')"
        />

        <q-separator spaced />

        <!-- USUÁRIO -->
        <q-expansion-item
          icon="people"
          :label="t('menu.usuario.titulo')"
          expand-separator
          class="expansion-menu"
          v-if="isAdmin"
        >
          <MenuItem
            :texto="t('menu.usuario.listar')"
            icone="list"
            :ativo="rotaAtual === 'listarUsuario'"
            @clicar="irPara('listarUsuario')"
          />

          <q-separator spaced />

          <MenuItem
            :texto="t('menu.usuario.cadastrar')"
            icone="add"
            :ativo="rotaAtual === 'cadastrarUsuario'"
            @clicar="irPara('cadastrarUsuario')"
          />
        </q-expansion-item>

        <!-- Adicione mais itens do menu aqui -->
      </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script setup lang="ts">
/* ================= IMPORTS ================= */
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';

import MenuItem from './componentes/MenuItem.vue';
import { useUsuarioStore } from 'src/stores/useUsuarioStore';

/* ================= PROPS ================= */
const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

/* ================= SETUP ================= */
const router = useRouter();
const route = useRoute();
const { t } = useI18n();
const usuarioStore = useUsuarioStore();

/* ================= COMPUTED ================= */
const rotaAtual = computed(() => route.name);
const modelValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});
const isAdmin = computed(() => usuarioStore.currentUsuario?.tipoUsuario == 'ADMIN');

/* ================= FUNCTIONS ================= */
async function irPara(nomeRota: string) {
  await router.push({ name: nomeRota });
  // Fecha o menu lateral em dispositivos móveis
  if (window.innerWidth < 700) {
    modelValue.value = false;
  }
}
</script>
