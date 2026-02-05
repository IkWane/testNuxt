<template>
    <div class="card-container">
        <div class="project-name">{{ data.name }}</div>
        <div class="project-desc">{{ data.smalldesc }}</div>
    </div>
</template> 

<script setup>
    const props = defineProps({
        data: {type: Object, required: true, default: () => null},
    })
</script>

<style lang="scss" scoped>
    .card-container {
        @apply w-64 bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px];
    }
    .project-name {
        @apply text-xl;
        font-family: 'Roboto Slab';
    }
    .project-desc {
        @apply text-base;
    }
</style>