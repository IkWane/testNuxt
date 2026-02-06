<template>
    <div class="card-container">
        <img class="big-card-img" :src="data.img">
        <div class="project-name">{{ data.name }}</div>
        <div class="big-card-separator" />
        <div id="big-card-desc">Description :</div>
        <div class="project-desc">{{ data.desc }}</div>
        <div class="project-tags"><BaseTag v-for="(tag, index) in data.tags" :key="`tag-${data.name}-${index}`" :text="tag"/></div>
    </div>
</template>

<script setup>
    const props = defineProps({
        data: {type: Object, required: true, default: () => null},
    })
    console.log(props.data.tags)
</script>

<style lang="scss" scoped>
    .card-container {
        @apply w-[20vw] bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px];
    }
    .project-name {
        @apply text-xl my-2;
        font-family: 'Roboto Slab';
    }
    .project-desc {
        @apply text-base;
    }
    .big-card-img {
        @apply w-[10vw] mx-auto;
    }
    .big-card-separator {
        @apply h-[5px];
    }
    #big-card-desc {
        @apply text-lg my-2;
        font-family: 'Ubuntu';
    }
    .project-tags {
        @apply flex flex-row flex-wrap mt-4;
        * {
            @apply m-2;
        }
    }
</style>