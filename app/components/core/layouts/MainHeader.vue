<template>
    <header>
        <AppLogo />
        <MainNavBar id="navbar" :links="links" @changed="changeSelected" />
    </header>
</template>

<script setup>
    const props = defineProps({
        links: { type: Object, required: true, default: () => null}
    })

    const emit = defineEmits(["changed"]);

    const changeSelected = (newValue) => emit("changed", newValue);
</script>

<style scoped lang="scss">
    header {
        @apply bg-gradient-to-tl from-cyan-700 to-blue-900 py-3 flex flex-row z-50 sticky top-0;;
    }
    
    #navbar  {
        @apply mx-auto;
        * {
            @apply mx-2;
        }
    }
</style>
