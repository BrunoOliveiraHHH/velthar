<!-- src/components/menu/BarraRodape.vue -->
<template>
  <q-toolbar class="bg-grey-8 text-white">
    <q-toolbar-title class="text-center text-caption">
      {{ $t('rodape.copyright', { ano: new Date().getFullYear() }) }}
    </q-toolbar-title>

    <div class="row items-center q-gutter-x-md">
      <q-btn flat dense :label="t('rodape.termos')" />
      <q-separator vertical dark />
      <q-btn flat dense :label="t('rodape.privacidade')" />
      <q-separator vertical dark />
      <q-btn flat dense :label="t('rodape.contato')" />
    </div>
  </q-toolbar>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>
