<template>
  <q-input
    v-model="modelValue"
    :type="type"
    :label="label"
    :placeholder="placeholder"
    outlined
    dense
    class="campo-texto full-width"
  />
</template>

<script setup lang="ts">
import { watch } from 'vue';

interface Props {
  modelValue: string;
  label?: string;
  placeholder?: string;
  type?:
    | 'text'
    | 'password'
    | 'number'
    | 'email'
    | 'search'
    | 'tel'
    | 'url'
    | 'textarea'
    | 'file'
    | 'time'
    | 'date'
    | 'datetime-local';
}

const props = defineProps<Props>();
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>();

// Para compatibilidade com v-model
const modelValue = props.modelValue;
watch(
  () => props.modelValue,
  (val) => emit('update:modelValue', val),
);
</script>

<style scoped>
.campo-texto {
  width: 100%;
}
</style>
