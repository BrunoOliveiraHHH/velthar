<!-- src/layouts/MainLayout.vue -->
<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Menu Superior -->
    <q-header elevated>
      <MenuSuperior @toggle-menu="toggleLeftDrawer" />
    </q-header>

    <!-- Menu Lateral -->
    <MenuLateral v-model="leftDrawerOpen" />

    <!-- Conteúdo da Página -->
    <q-page-container class="cor-bg-vermelho">
      <router-view />
    </q-page-container>

    <!-- Barra de Rodapé -->
    <q-footer reveal elevated>
      <BarraRodape />
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import MenuSuperior from 'src/components/menu/MenuSuperior.vue';
import MenuLateral from 'src/components/menu/MenuLateral.vue';
import BarraRodape from 'src/components/BarraRodape.vue';

const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

defineExpose({
  toggleLeftDrawer,
});
</script>
