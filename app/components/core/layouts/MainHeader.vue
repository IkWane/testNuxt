<template>
    <header id="main-header">
        <AppLogo />
        <div class="navbar-container">
            <MainNavBar :links="links" />
        </div>
        <LangSelect uniqueId="navbar" />
    </header>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';
    const resourceStore = useResourceStore();
    const { sectionHeight } = storeToRefs(resourceStore);
    const props = defineProps({
        links: { type: Object, required: true, default: () => null}
    });

    onMounted(() => {
        sectionHeight.value = window.innerHeight - document.getElementById("main-header").offsetHeight;
        window.addEventListener('resize', () => {
            sectionHeight.value = window.innerHeight - document.getElementById("main-header").offsetHeight;
        });
    });
</script>

<style scoped lang="scss">
    #main-header {
        @apply bg-gradient-to-tl from-cyan-700 to-blue-900 py-3 flex flex-row flex-wrap justify-between z-50 sticky top-0;;
    }
    
    .navbar-container  {
        @apply max-w-fit;
        * {
            @apply mx-2;
        }
    }
</style>
