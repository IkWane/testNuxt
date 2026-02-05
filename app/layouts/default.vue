<template>
    <div>
        <MainHeader @changed="changeSelected" :links="links" />
        <div id="section-container">
            <slot />
        </div>
    </div>
</template>

<script setup>
    const links = [
        {name: "Home", id: "home"},
        {name: "Moving Box", id: "moving-box"},
        {name: "Saucisson", id: "saucisson"},
        {name: "Projects", id: "projects"},
        {name: "Contact", id: "contact"},
    ];
    const emit = defineEmits(["changed"]);

    const changeSelected = (newValue) => emit("changed", newValue);
</script>   

<style scoped>
    #section-container {
        @apply bg-white p-10;
        min-height: calc(100vh - 72px);
        margin: auto 15vw;
    }
</style>