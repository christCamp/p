<template>
  <NavWithSidebar @update:open="onSidebarOpen" />

  <main class="app-main" :style="{ marginLeft: sidebarOpen ? '260px' : '0' }">
    <Besoin />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import NavWithSidebar from './components/Besoin/NavWithSidebar.vue'
import Besoin from './components/Besoin/BesoinForm.vue'

const sidebarOpen = ref(false)
function onSidebarOpen(val) { sidebarOpen.value = !!val }
</script>

<style>
.app-main {
  padding-top: 56px; /* leave space for fixed topbar */
  padding-left: 16px;
  padding-right: 16px;
  box-sizing: border-box;
  min-height: 100vh;
  transition: margin-left .28s ease;
}

/* optional responsive max width */
.app-main > * { max-width: 1200px; margin: 0 auto }
</style>