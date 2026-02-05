<template>
  <NuxtLayout @changed="changeSelected" >
    <NuxtPage :selected="selected" />
  </NuxtLayout>
</template>

<script setup>
  const selected = ref("home");

  const changeSelected = (newValue) => selected.value = newValue;
</script>

<style scoped lang="scss">
  
</style>