<script setup>
import {ref} from "vue";
import LanguageSwitcher from "./language-switcher.vue";
import FooterContent from "./footer-content.vue";
import {useI18n} from "vue-i18n";
const { t } = useI18n();

const items = [
  {label: 'option.home', to: '/home'},
  {label: 'option.about', to: '/about'},
  {label: 'option.categories', to: '/publishing/categories'},
  {label: 'option.tutorials', to: '/publishing/tutorials'}
];

const drawer = ref(false);
const toggleDrawer = () => {
  drawer.value = !drawer.value;
}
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
      <div class="flex-column mr-3">
        <pv-button v-for="item in items" :key="item.label" as-child v-slot="slotProps">
          <router-link :to="item.to" :class="slotProps['class']"> {{t(item.label)}} </router-link>
        </pv-button>
      </div>
      <language-switcher/>
    </template>
  </pv-toolbar>
  <pv-drawer v-model:visible="drawer"></pv-drawer>
</div>
  <div class="main-content">
    <router-view></router-view>
  </div>
  <div class="footer">
    <footer-content/>
  </div>
</template>
<style scoped>

</style>