<template>
    <div class="contact-container">
        <form id="contact-form" @submit.prevent="">
            <div class="form-section-container">
                <label for="contact-message">Message</label>
                <textarea id="contact-message" type="text" placeholder="speak your mind !"/>
            </div>
            <div class="form-section-container">
                <label for="contact-email">E-mail</label>
            <input id="contact-email" type="text" placeholder="you@example.com">
            </div>
            <BaseButton text="Send" type="submit"/>
        </form>
    </div>
</template>

<script setup>  
    import { useForm, useField } from "vee-validate";
    
</script>

<style lang="scss" scoped>
    .contact-container {
        @apply w-[50vw] bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px] mx-auto;
    }
    #contact-form {
        @apply flex flex-col;
        * {
            @apply text-2xl;
        }
    }
    .form-section-container {
        @apply bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px] my-4 p-4 flex flex-col;
    }
    #contact-message {
        @apply h-64;
    }
</style>