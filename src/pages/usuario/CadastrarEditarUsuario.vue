<template>
  <q-page class="form-page usuario-form-page">
    <div class="page-header">
      <h1>{{ isEditMode ? t('usuario.editar') : t('usuario.novo') }}</h1>
      <div class="subtitle">
        {{ isEditMode ? t('usuario.subtitulo.editar') : t('usuario.subtitulo.novo') }}
      </div>
    </div>

    <div class="form-container">
      <CampoInput
        :campos="campos"
        :model-value="formData"
        @update:model-value="atualizarFormData"
        class="form-row"
      />

      <div class="form-actions">
        <q-btn
          :label="t('comum.acoes.cancelar')"
          class="btn-action btn-action--cancel"
          @click="cancelar"
        />
        <q-btn
          :label="t('comum.acoes.salvar')"
          class="btn-action btn-action--save"
          @click="salvarForm"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import CampoInput, { type CampoForm } from 'src/components/campo/CampoInput.vue';
import UsuarioService from 'src/services/UsuarioService';
import UsuarioDTO from 'src/models/dto/UsuarioDTO';

const router = useRouter();
const route = useRoute();
const { t } = useI18n();

const isEditMode = computed(() => !!route.params.id);

const formData = ref<Record<string, unknown>>({
  nome: '',
  email: '',
  tipoUsuario: '',
  status: '',
});

const campos = ref<CampoForm[]>([
  { model: 'nome', label: 'usuario.campos.nome', tipo: 'text' },
  { model: 'email', label: 'usuario.campos.email', tipo: 'email' },
  {
    model: 'tipoUsuario',
    label: 'usuario.campos.tipo',
    tipo: 'select',
    options: [
      { label: t('usuario.tipos.admin'), value: 'ADMIN' },
      { label: t('usuario.tipos.jogador'), value: 'JOGADOR' },
      { label: t('usuario.tipos.gm'), value: 'GM' },
    ],
  },
  {
    model: 'status',
    label: 'usuario.campos.status',
    tipo: 'select',
    options: [
      { label: t('comum.status.offline'), value: 'OFFLINE' },
      { label: t('comum.status.bloqueado'), value: 'BLOQUEADO' },
      { label: t('comum.status.desativado'), value: 'DESATIVADO' },
    ],
  },
  {
    model: 'senha',
    label: 'usuario.campos.senha',
    tipo: 'password',
  },
]);

const atualizarFormData = (novosDados: Record<string, unknown>) => {
  formData.value = novosDados;
};

const cancelar = async () => {
  await router.push({ name: 'listarUsuario' });
};

onMounted(async () => {
  const id = route.params.id as string | undefined;
  if (id) {
    const usuario = await UsuarioService.load(Number(id));

    Object.keys(usuario).forEach((key) => {
      if (key in formData.value) {
        formData.value[key] = usuario[key as keyof typeof usuario];
      }
    });
  }
});

async function salvarForm() {
  const id = route.params.id as string | undefined;
  const payload = Object.assign(new UsuarioDTO(), formData.value);

  try {
    if (id) {
      await UsuarioService.update(Number(id), payload);
    } else {
      await UsuarioService.create(payload);
    }

    await router.push({ name: 'listarUsuario' });
  } catch (error) {
    console.error('Erro ao salvar usuário:', error);
  }
}
</script>
