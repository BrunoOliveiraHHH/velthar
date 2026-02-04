<template>
  <div v-for="campo in campos" :key="campo.id || String(campo.model)" class="q-mb-md">
    <q-select
      v-if="campo.tipo === 'select' || campo.options?.length"
      v-model="model[campo.model]"
      :label="t(campo.label)"
      :options="campo.options"
      :option-label="campo.optionLabel || 'label'"
      :option-value="campo.optionValue || 'value'"
      :emit-value="campo.emitValue ?? true"
      :map-options="campo.mapOptions ?? true"
      outlined
      dense
      class="campo-texto full-width"
      :clearable="campo.clearable"
      :rules="campo.rules"
      :required="campo.required"
      :disable="campo.disabled"
      :loading="campo.loading"
    />

    <q-input
      v-else-if="campo.tipo === 'textarea'"
      v-model="model[campo.model]"
      :label="t(campo.label)"
      :placeholder="campo.placeholder ? t(campo.placeholder) : undefined"
      outlined
      dense
      type="textarea"
      class="campo-texto full-width"
      :autogrow="campo.autogrow"
      :rows="campo.rows"
      :rules="campo.rules"
      :required="campo.required"
      :disable="campo.disabled"
      :loading="campo.loading"
    />

    <q-checkbox
      v-else-if="campo.tipo === 'checkbox'"
      v-model="model[campo.model]"
      :label="t(campo.label)"
      :checked-icon="campo.checkedIcon"
      :unchecked-icon="campo.uncheckedIcon"
      :disable="campo.disabled"
      :loading="campo.loading"
    />

    <q-toggle
      v-else-if="campo.tipo === 'switch'"
      v-model="model[campo.model]"
      :label="t(campo.label)"
      :checked-icon="campo.checkedIcon"
      :unchecked-icon="campo.uncheckedIcon"
      :disable="campo.disabled"
      :loading="campo.loading"
    />

    <q-input
      v-else
      v-model="model[campo.model]"
      :type="getInputType(campo.tipo)"
      :label="t(campo.label)"
      :placeholder="campo.placeholder ? t(campo.placeholder) : undefined"
      outlined
      dense
      class="campo-texto full-width"
      :mask="campo.mask"
      :unmasked-value="campo.unmaskedValue"
      :rules="campo.rules"
      :required="campo.required"
      :disable="campo.disabled"
      :loading="campo.loading"
      :hint="campo.hint ? t(campo.hint) : undefined"
      :prefix="campo.prefix"
      :suffix="campo.suffix"
      :lazy-rules="campo.lazyRules"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { QInputType, ValidationRule } from 'quasar';

const { t } = useI18n();

export type InputType =
  | 'text'
  | 'password'
  | 'email'
  | 'number'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'switch'
  | 'radio'
  | 'date'
  | 'time'
  | 'tel'
  | 'url';

export interface CampoForm<T = Record<string, unknown>> {
  id?: string;
  model: keyof T;
  label: string;
  tipo?: InputType;
  placeholder?: string;
  options?: Array<{ label: string; value: string | number }>;
  optionLabel?: string;
  optionValue?: string;
  emitValue?: boolean;
  mapOptions?: boolean;
  clearable?: boolean;
  rules?: ValidationRule[];
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  autogrow?: boolean;
  rows?: number;
  checkedIcon?: string;
  uncheckedIcon?: string;
  inline?: boolean;
  mask?: string;
  unmaskedValue?: boolean;
  hint?: string;
  prefix?: string;
  suffix?: string;
  lazyRules?: boolean | 'ondemand';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface Props<T = Record<string, any>> {
  campos: CampoForm<T>[];
  modelValue: T;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  'update:modelValue': [value: any];
}>();

const model = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const getInputType = (tipo?: InputType): QInputType | undefined => {
  if (!tipo) return 'text';

  const validTypes: Record<string, QInputType> = {
    text: 'text',
    password: 'password',
    email: 'email',
    number: 'number',
    date: 'date',
    time: 'time',
    tel: 'tel',
    url: 'url',
  };

  return validTypes[tipo] || 'text';
};
</script>

<style scoped>
.campo-texto {
  width: 100%;
}
</style>
