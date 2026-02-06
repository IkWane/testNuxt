<template>
    <div class="message-form-container">
        <BaseForm title="Subscribe to my newsletter !" @submit="onSubmit">
            <BaseFormInput fieldName="email" label="E-mail" placeholder="you@example.com" rules="required|email"/>
            <BaseButton :disabled="isSubmiting" type="submit">Submit</BaseButton>
        </BaseForm>
    </div>
</template>

<script setup>  
    const onSubmit = (values) => {
        console.log("form values", values);
    }
</script>

<style lang="scss" scoped>
    .message-form-container {
        @apply w-[50vw] bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px] mx-auto;
    }
</style>