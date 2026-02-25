<template>
    <div class="app-logo-container">
        <img class="app-logo" src="/images/AppLogo.png" />
        <span class="username">{{ current_user.username }}</span>
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';
    const resourceStore = useResourceStore();
    const { current_user } = storeToRefs(resourceStore);
</script>

<style lang="scss" scoped>
    .app-logo-container {
        @apply w-32 flex;
    }
    .app-logo {
        @apply h-14 rounded-full ml-3 mr-auto;
    }
    .username {
        @apply text-xl text-white text-left my-auto mx-4;
    }
</style>