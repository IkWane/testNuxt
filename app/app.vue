<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
import { useResourceStore } from './store/resource.store';

    const { setLocale } = useI18n();
    const resourceStore = useResourceStore();
    const { langfr, sectionHeight } = storeToRefs(resourceStore);
    watch(langfr, () => {
        setLocale(langfr.value ? "fr" : "en");
    });
    setLocale('en');
</script>

<style scoped lang="scss">
  
</style>