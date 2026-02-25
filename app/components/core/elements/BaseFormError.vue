<template>
    <label class="form-error">
        <span v-if="!showList">{{ error }}</span>
        <ul v-if="showList">
            <li v-for="(err, index) in errorList" :key="`form-field-error-${index}`">{{ err }}</li>
        </ul>
    </label>
</template>

<script setup>
    const props = defineProps({
        error: {type: String, required: true, default: () => ""}
    });
    const showList = ref(false);
    const errorList = ref([]);
    watch(() => props.error, () => {
        showList.value = props.error.indexOf('\n') > -1;
        if (showList.value) {
            errorList.value = props.error.split('\n');
        } else {
            errorList.value = [];
        }
    });
</script>


<style lang="scss" scoped>
    .form-error {
        @apply text-red-500 text-sm;
    }
</style>