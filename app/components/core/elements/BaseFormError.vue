<template>
    <label class="form-error">{{ error }}</label>
</template>

<script setup>
    const props = defineProps({
        error: {type: String, required: true, default: () => ""}
    })
</script>


<style lang="scss" scoped>
    .form-error {
        @apply text-red-500 text-sm;
    }
</style>