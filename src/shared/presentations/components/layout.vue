<script setup>
import {ref} from "vue";
import LanguageSwitcher from "./language-switcher.vue";
import FooterContent from "./footer-content.vue";
import {useI18n} from "vue-i18n";
const { t } = useI18n();

</script>
<template>
<div class="header">
  <pv-toolbar class="bg-primary">
    <template #start>
        <pv-button class="p-button-text" icon="pi pi-bars"/>
          <h3> ACME Learning Center</h3>
    </template>
    <template #center>

    </template>
    <template #end>

    </template>
  </pv-toolbar>
</div>
  <div class="main-content">

  </div>
  <div class="footer">
    <footer-content/>
  </div>
</template>
<style scoped>

</style>