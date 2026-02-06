<template>
    <h1>{{ title }}</h1>
    <form class="contact-form" @submit="onSubmit">
        <slot />
    </form>
</template>

<script setup>
    import { useForm } from "vee-validate";

    const props = defineProps({
        title: { type: String, required: false, default: () => "" },
    })

    const emit = defineEmits(["submit"]);

    const { handleSubmit, meta, isSubmiting, resetForm } = useForm();
    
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
</style>