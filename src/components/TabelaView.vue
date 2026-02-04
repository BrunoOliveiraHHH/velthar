<template>
  <q-table flat bordered :rows="rows" :columns="columns" row-key="id" :loading="loading">
    <template #top>
      <div class="row items-center full-width">
        <div class="text-h6">{{ titulo }}</div>
        <q-space />
        <q-btn color="primary" icon="add" @click="$emit('novo')" />
      </div>
    </template>

    <template #body-cell-acoes="props">
      <q-td align="right">
        <q-btn flat dense icon="edit" @click="$emit('editar', props.row.id)" />
        <q-btn flat dense icon="delete" @click="$emit('excluir', props.row.id)" />
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { type QTableColumn } from 'quasar';

defineProps<{ rows: unknown[]; columns: QTableColumn[]; loading?: boolean; titulo: string }>();

defineEmits(['novo', 'editar', 'excluir']);
</script>
