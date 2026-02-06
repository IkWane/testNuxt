<template>
    <div class="layout-container">
        <MainHeader :links="links" />
        <div class="section-page-container">
            <div class="gradient-lr" />
            <div class="section-container">
                <slot />
            </div>
            <div class="gradient-rl" />
        </div>
    </div>
</template>

<script setup>
    const links = [
        "home",
        "moving-box",
        "saucisson",
        "projects",
        "contact",
    ];
</script>   

<style scoped>
    .section-container {
        @apply bg-white p-10;
        min-height: calc(100vh - 72px);
        width: 80vw;
    }
    .section-page-container {
        @apply flex flex-row;
    }
    .gradient-lr {
        @apply bg-gradient-to-r from-transparent via-transparent via-60% to-[#5a6b80] w-[10vw];
    }
    .gradient-rl {
        @apply bg-gradient-to-l from-transparent via-transparent via-60% to-[#5a6b80] w-[10vw];
    }
</style>