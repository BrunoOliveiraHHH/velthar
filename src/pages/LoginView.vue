<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container class="cor-bg-teste">
      <!-- Seletor de idioma fixo no canto superior esquerdo -->
      <div class="posicao-idioma">
        <SeletorIdioma />
      </div>

      <q-page
        class="flex flex-center justify-center items-center column full-width"
        style="min-height: 100vh"
      >
        <div class="login-container q-pa-lg q-rounded-lg shadow-4 cor-vermelho">
          <!-- Título -->
          <div class="text-center q-mb-lg">
            <span class="text-h3">{{ t('login.titulo') }}</span>
          </div>

          <!-- Formulário -->
          <form @submit.prevent="fazerLogin" class="q-gutter-md">
            <q-input
              type="text"
              v-model="usuario"
              :label="t('login.usuario')"
              :placeholder="t('login.placeholderUsuario')"
              class="campo-texto full-width"
              outlined
              dense
            />
            <q-input
              v-model="senha"
              type="password"
              :label="t('login.senha')"
              :placeholder="t('login.placeholderSenha')"
              class="campo-texto full-width"
              outlined
              dense
            />
            <BotaoCustom :label="t('login.acoes.entrar')" type="submit" />
          </form>

          <!-- Mensagem de erro -->
          <div v-if="erro" class="text-negative text-center q-mt-md">
            {{ erro }}
          </div>
        </div>
      </q-page>

      <!-- Barra de Rodapé -->
      <q-footer reveal elevated>
        <BarraRodape />
      </q-footer>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUsuarioStore } from 'src/stores/useUsuarioStore';
import BotaoCustom from 'components/botao/BotaoCustom.vue';
import { useI18n } from 'vue-i18n';
import BarraRodape from '../components/BarraRodape.vue';
import SeletorIdioma from '../components/menu/componentes/SeletorIdioma.vue';

const usuario = ref('');
const senha = ref('');
const erro = ref('');

const router = useRouter();
const { t } = useI18n();
const usuarioStore = useUsuarioStore();

const fazerLogin = async (): Promise<void> => {
  erro.value = '';
  try {
    const sucesso = await usuarioStore.login(usuario.value, senha.value);
    if (sucesso) {
      await router.push({ name: 'home' });
    } else {
      erro.value = 'Usuário ou senha incorretos';
    }
  } catch (e) {
    console.error('Erro no login:', e);
    erro.value = 'Ocorreu um erro ao fazer login';
  }
};
</script>

<style scoped>
.login-container {
  width: 100%;
  max-width: 400px;
}

/* Posiciona o seletor de idiomas no topo esquerdo */
.posicao-idioma {
  position: fixed;
  top: 16px;
  left: 16px;
  z-index: 1000;
}
</style>
