<template>
  <div>
    <!--<q-btn flat :label="botaoLabel" noCaps> -->
    <q-btn flat style="width: 10px">
      <q-avatar size="16px">
        <img :src="botaoLabel" alt="Ícone" />
      </q-avatar>

      <q-menu transition-show="flip-right" transition-hide="flip-left" class="cor-vermelho">
        <q-list style="min-width: 100px">
          <q-item clickable v-close-popup @click="onItemClick('pt-BR')">
            <q-item-section side>
              <q-avatar size="24px">
                <img :src="flagPtBr" alt="pt-BR" />
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label>Português (BR)</q-item-label>
            </q-item-section>
          </q-item>
          <q-item clickable v-close-popup @click="onItemClick('en-US')">
            <q-item-section side>
              <q-avatar size="24px">
                <img :src="flagEnUs" alt="en-US" />
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label>English (US)</q-item-label>
            </q-item-section>
          </q-item>
          <q-item clickable v-close-popup @click="onItemClick('es-ES')">
            <q-item-section side>
              <q-avatar size="24px">
                <img :src="flagEs" alt="ws" />
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label>Español</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-menu>
    </q-btn>
  </div>
</template>

<script setup lang="ts">
import type { QuasarLanguage } from 'quasar';
import { useQuasar } from 'quasar';

// Import the useI18n function from the Vue-i18n library
import { useI18n } from 'vue-i18n';

import langPtBr from 'quasar/lang/pt-BR';
import langEnUs from 'quasar/lang/en-US';
import langEs from 'quasar/lang/es';

import flagPtBr from 'assets/img/flags/flag-brazil.jpeg';
import flagEnUs from 'assets/img/flags/flag-us.jpeg';
import flagEs from 'assets/img/flags/flag-esp.jpeg';
import { ref } from 'vue';

// Use the global Vue-i18n instance and retrieve the current locale
const { locale } = useI18n({ useScope: 'global' });

// Definição dos idiomas suportados
export type SupportedLanguages = 'pt-BR' | 'en-US' | 'es-ES';

// Mapeamento correto dos idiomas do Quasar
const quasarLangs: Record<SupportedLanguages, QuasarLanguage> = {
  'pt-BR': langPtBr,
  'en-US': langEnUs,
  'es-ES': langEs,
};

const $q = useQuasar();

// Criando uma variável reativa para o label do botão

//
//carregamento do idioma atual
//
const botaoLabel = ref(flagPtBr);

if (localStorage.getItem('velthar-app-current-language') !== null) {
  const currentLang: string = localStorage.getItem('velthar-app-current-language') as string;

  onItemClick(currentLang);
} else {
  onItemClick('pt-BR');
}

//
//text
//
//const botaoLabel = ref(locale.value);

function onItemClick(item: string) {
  setAppLanguage(item as SupportedLanguages);

  //
  //flags
  //
  if (item === 'pt-BR') botaoLabel.value = flagPtBr;
  else if (item === 'en-US') botaoLabel.value = flagEnUs;
  else if (item === 'es-ES') botaoLabel.value = flagEs;

  //
  //text
  //
  //botaoLabel.value = item;
}

// Função corrigida para alterar o idioma da aplicação
function setAppLanguage(lang: SupportedLanguages): void {
  locale.value = lang;
  $q.lang.set(quasarLangs[lang]); // Corrige o erro passando um objeto QuasarLanguage válido
  localStorage.setItem('velthar-app-current-language', lang as string);
}
</script>
