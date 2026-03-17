<template>
  <div id="app-shell">
    <!-- Preloader -->
    <AppLoader v-if="loading" @done="onLoadDone" />

    <!-- Custom cursor (desktop only) -->
    <AppCursor v-if="!isMobile" />

    <!-- Navigation -->
    <AppNav />

    <!-- Page content -->
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppLoader from './components/AppLoader.vue'
import AppCursor from './components/AppCursor.vue'
import AppNav from './components/AppNav.vue'

const loading = ref(true)
const isMobile = ref(false)

function onLoadDone() {
  loading.value = false
  // Lock scroll during load
  document.body.style.overflow = ''
}

onMounted(() => {
  isMobile.value = !window.matchMedia('(hover: hover)').matches
  // Prevent scroll during load
  document.body.style.overflow = 'hidden'
})
</script>

<style>
#app-shell {
  min-height: 100vh;
}
</style>
