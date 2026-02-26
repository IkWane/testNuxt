<template>
    <div class="base-form-container">
        <h1>{{ title }}</h1>
        <form class="contact-form" @submit="onSubmit">
            <slot />
            <BaseButton :disabled="isSubmitting" type="submit">{{ submitText }}</BaseButton>
        </form>
    </div>
</template>

<script setup>
    import { useForm } from "vee-validate";

    const props = defineProps({
        title: { type: String, required: false, default: () => "" },
        submitText: { type: String, required: false, default: () => "Submit"}
    })

    const emit = defineEmits(["submit"]);

    const { handleSubmit, meta, isSubmitting, resetForm } = useForm();
    
    const onSubmit = handleSubmit((values) => {
        emit("submit", values);
        resetForm();
    });
</script>

<style lang="scss" scoped>
    .contact-form {
        @apply flex flex-col;
        * {
            @apply text-2xl;
        }
    }
    h1 {
        @apply text-2xl
    }
    .base-form-container {
        @apply w-[50vw] bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px] mx-auto;
    }
</style>