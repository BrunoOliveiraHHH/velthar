<template>
  <!-- FILTRO -->
  <q-card class="q-mb-md">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-4">
          <q-input v-model="filtro.nome" :label="t('usuario.campos.nome')" dense clearable />
        </div>

        <div class="col-12 col-md-4">
          <q-select
            v-model="filtro.tipoUsuario"
            :options="tiposUsuario"
            :label="t('usuario.campos.tipo')"
            emit-value
            map-options
            clearable
            dense
          />
        </div>

        <div class="col-12 col-md-4">
          <q-select
            v-model="filtro.status"
            :options="statusOptions"
            :label="t('usuario.campos.status')"
            emit-value
            map-options
            clearable
            dense
          />
        </div>
      </div>
    </q-card-section>

    <q-card-actions align="right">
      <q-btn
        color="primary"
        icon="search"
        :label="t('comum.acoes.filtrar')"
        @click="aplicarFiltro"
      />

      <q-btn
        flat
        color="grey"
        icon="clear"
        :label="t('comum.acoes.limpar')"
        @click="limparFiltro"
      />
    </q-card-actions>
  </q-card>

  <!-- TABELA -->
  <TabelaView
    titulo="Usuários"
    :rows="usuarios"
    :columns="columns"
    :loading="loading"
    @novo="irCriar"
    @editar="irEditar"
    @excluir="excluirRegistro"
  />

  <!-- PAGINAÇÃO -->
  <div class="row justify-end q-mt-md">
    <q-pagination
      v-model="page"
      :max="totalPages"
      max-pages="7"
      boundary-links
      direction-links
      @update:model-value="carregarDados"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Dialog, Notify, type QTableColumn } from 'quasar';
import { useI18n } from 'vue-i18n';

import TabelaView from 'src/components/TabelaView.vue';
import UsuarioService from 'src/services/UsuarioService';
import type UsuarioDTO from 'src/models/usuario/UsuarioDTO';
import type UsuarioFilter from 'src/models/usuario/UsuarioFilter';
import { enumLabel } from 'src/utlis/EnumLabel';

const router = useRouter();
const { t } = useI18n();

const usuarios = ref<UsuarioDTO[]>([]);
const loading = ref(false);

/* ===== PAGINAÇÃO ===== */
const page = ref(1);
const size = ref(10);
const totalPages = ref(1);

/* ===== FILTRO ===== */
const filtro = ref<UsuarioFilter>({
  nome: '',
  tipoUsuario: '',
  status: '',
});

/* ===== OPTIONS ===== */
const tiposUsuario = [
  { label: t('usuario.tipos.admin'), value: 'ADMIN' },
  { label: t('usuario.tipos.jogador'), value: 'JOGADOR' },
  { label: t('usuario.tipos.gm'), value: 'GM' },
];

const statusOptions = [
  { label: t('comum.status.online'), value: 'ONLINE' },
  { label: t('comum.status.offline'), value: 'OFFLINE' },
  { label: t('comum.status.banido'), value: 'BANIDO' },
  { label: t('comum.status.excluido'), value: 'EXCLUIDO' },
  { label: t('comum.status.bloqueado'), value: 'BLOQUEADO' },
  { label: t('comum.status.desativado'), value: 'DESATIVADO' },
];

/* ===== COLUNAS ===== */
const columns: QTableColumn[] = [
  { name: 'nome', label: t('usuario.campos.nome'), field: 'nome', align: 'left' },
  { name: 'email', label: t('usuario.campos.email'), field: 'email', align: 'left' },
  {
    name: 'tipoUsuario',
    label: t('usuario.campos.tipo'),
    field: 'tipoUsuario',
    format: (val: string) => enumLabel('usuario.tipos', val),
  },
  {
    name: 'status',
    label: t('usuario.campos.status'),
    field: 'status',
    format: (val: string) => enumLabel('comum.status', val),
  },
  { name: 'acoes', label: t('acoes'), field: 'acoes', align: 'right' },
];

/* ===== FILTRO ===== */
function aplicarFiltro() {
  page.value = 1;
  void carregarDados();
}

function limparFiltro() {
  filtro.value = {
    nome: '',
    tipoUsuario: '',
    status: '',
  };

  page.value = 1;
  void carregarDados();
}

/* ===== LOAD ===== */
async function carregarDados() {
  loading.value = true;

  try {
    const response = await UsuarioService.filter(filtro.value, page.value - 1, size.value);

    usuarios.value = response.content;
    totalPages.value = response.totalPages;
  } finally {
    loading.value = false;
  }
}

/* ===== AÇÕES ===== */
async function irCriar() {
  await router.push({ name: 'criarUsuario' });
}

async function irEditar(id: number) {
  await router.push({ name: 'editarUsuario', params: { id } });
}

function excluirRegistro(id: number) {
  Dialog.create({
    title: t('dialog.excluir.titulo'),
    message: t('dialog.excluir.mensagem'),
    ok: {
      label: t('dialog.excluir.confirmar'),
      color: 'negative',
    },
    cancel: {
      label: t('dialog.excluir.cancelar'),
      flat: true,
    },
    persistent: true,
  }).onOk(() => {
    void excluir(id);
  });
}

async function excluir(id: number) {
  await UsuarioService.remove(id);

  Notify.create({
    type: 'positive',
    message: t('dialog.excluir.sucesso'),
  });

  await carregarDados();
}

onMounted(() => {
  void carregarDados();
});
</script>
