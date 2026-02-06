<template>
    <BaseFormSectionContainer>
        <label :for="`input-${fieldName}`">{{ label }}</label>
        <input :id="`input-${fieldName}`" v-model="inputValue" type="text" :placeholder="placeholder">
        <BaseFormError :error="inputError" />
    </BaseFormSectionContainer>
</template>

<script setup>
    import { useField } from "vee-validate";

    const props = defineProps({
        fieldName: { type: String, required: true, default: () => null },
        label: { type: String, required: true, default: () => "" },
        placeholder: { type: String, required: false, default: () => "" },
        rules: {type: Object, required: true, default: () => null},
    });

    const { value: inputValue, errorMessage: inputError } = useField(
        props.fieldName,
        props.rules,
        { label: props.fieldName }
    );
</script>

<style lang="scss" scoped>
    input {
        @apply mt-2;
    }
</style>