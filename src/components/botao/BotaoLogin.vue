<template>
  <q-btn :label="props.label" :type="props.type" class="botao-login full-width" unelevated />
</template>

<script setup lang="ts">
interface Props {
  label: string;
  type?: 'button' | 'submit' | 'reset';
}

const props = defineProps<Props>();
</script>

<style scoped>
.full-width {
  width: 100%;
}
</style>
