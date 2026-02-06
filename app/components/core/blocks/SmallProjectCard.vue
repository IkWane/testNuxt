<template>
    <div class="card-container" @click="onClick">
        <div class="project-name">{{ data.name }}</div>
        <div class="project-desc">{{ data.smalldesc }}</div>
    </div>
</template> 

<script setup>
    const props = defineProps({
        data: {type: Object, required: true, default: () => null},
        identifier: { type: Number, required: false, default: () => 0},
    })
    const emit = defineEmits(["clicked"]);

    const onClick = () => {
        emit("clicked", props.identifier);
    }
</script>

<style lang="scss" scoped>
    .card-container {
        @apply w-64 bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px] h-min inline-block z-10;
    }
    .project-name {
        @apply text-xl;
        font-family: 'Roboto Slab';
    }
    .project-desc {
        @apply text-base;
    }
</style>