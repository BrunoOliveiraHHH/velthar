<template>
  <q-item
    clickable
    :active="ativo"
    active-class="item-menu--ativo"
    class="item-menu"
    @click="aoClicar"
  >
    <q-item-section v-if="icone" avatar>
      <q-icon :name="icone" />
    </q-item-section>

    <q-item-section>
      <q-item-label>{{ texto }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
/* eslint-disable */
/* ================= PROPS ================= */
interface Propriedades {
  texto: string;
  icone?: string;
  ativo?: boolean;
}

const props = defineProps<Propriedades>();

/* ================= EMITS ================= */
const emit = defineEmits<{
  (e: 'clicar'): void;
}>();

/* ================= FUNCTIONS ================= */
function aoClicar() {
  emit('clicar');
}
</script>
