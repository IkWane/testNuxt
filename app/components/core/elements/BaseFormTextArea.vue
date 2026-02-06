<template>
    <BaseFormSectionContainer>
        <label :for="`textArea-${fieldName}`">{{ label }}</label>
        <textarea :id="`textArea-${fieldName}`" v-model="textValue" type="text" :placeholder="placeholder"/>
        <BaseFormError :error="textError" />
    </BaseFormSectionContainer>
</template>

<script setup>
    import { useField } from "vee-validate";

    const props = defineProps({
        fieldName: { type: String, required: true, default: () => null },
        label: { type: String, required: true, default: () => "" },
        placeholder: { type: String, required: false, default: () => "" },
        rules: {type: Object, required: true, default: () => null},
        height: { type: String, required: false, default: () => 20 },
    });

    const { value: textValue, errorMessage: textError } = useField(
        props.fieldName,
        props.rules,
        { label: props.fieldName }
    );
</script>

<style lang="scss" scoped>
    textarea {
        @apply mt-2;
        height: v-bind('height');
    }
</style>