<template>
    <div class="section-content-container">
        <NuxtRouteAnnouncer />
        <Home v-show="selected==='home'" v-if="loaded.includes('home')" />
        <MovingBox v-show="selected==='moving-box'" v-if="loaded.includes('moving-box')" />
        <Saucisson v-show="selected==='saucisson'" v-if="loaded.includes('saucisson')" />
        <Projects v-show="selected==='projects'" v-if="loaded.includes('projects')" />
        <Contact v-show="selected==='contact'" v-if="loaded.includes('contact')" />
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';

    const resourceStore = useResourceStore();
    const { selected } = storeToRefs(resourceStore);

    let loaded = ['home'];
    watch(selected, (newSelected) => {
        if (!(loaded.includes(newSelected))) {
            loaded.push(newSelected);
        }
    }); 
</script>

<style scoped>

</style>