<template>
    <div class="tag">
        <span class="dot">●</span><span class="text">{{ text }}</span>
    </div>
</template>

<script setup>
    const props = defineProps({
        text: { type: String, required: true, default: () => "" }
    })
</script>

<style lang="scss" scoped>
    .tag {
        @apply bg-sky-500 h-10 rounded-full px-3 py-1
    }
    .dot {
        @apply text-xl mr-1;
    }
</style>