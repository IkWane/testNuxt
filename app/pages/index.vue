<template>
  <div>
    <NuxtRouteAnnouncer />
    <div class="section-content-container">
      <Home v-show="selected==='home'" v-if="loaded.includes('home')" />
      <MovingBox v-show="selected==='moving-box'" v-if="loaded.includes('moving-box')" />
      <Saucisson v-show="selected==='saucisson'" v-if="loaded.includes('saucisson')" />
      <Projects v-show="selected==='projects'" v-if="loaded.includes('projects')" />
      <Contact v-show="selected==='contact'" v-if="loaded.includes('contact')" />
    </div>
  </div>
</template>

<script setup>
    const props = defineProps({
      selected: { type: String, required: false, default: "home"}
    });
    let loaded = ['home'];
    watch(() => props.selected, async (newSelected) => {
      if (!(loaded.includes(newSelected))) {
        loaded.push(newSelected);
      }
    });
</script>

<style scoped>

</style>