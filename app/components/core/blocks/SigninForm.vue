<template>
    <div class="signin-form-container">
        <BaseForm title="Sign in" @submit="onSubmit">
            <BaseFormInput fieldName="username" label="Username" rules="required" />
            <BaseFormInput fieldName="password" label="Password" rules="required|password" />
            <BaseButton :disabled="isSubmiting" type="submit">Sign in</BaseButton> 
            <BaseFormError :error="error" />
        </BaseForm>
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';

    const resourceStore = useResourceStore();
    const { users } = storeToRefs(resourceStore);
    const error = ref("");

    const onSubmit = (values) => {
        const el = users.value.filter((val) => { return val.username === values.username })
        if (el.length > 0) {
            error.value = "username already registered";
        } else {
            error.value = "";
            users.value.push({
                username: values.username,
                password: values.password
            });
        }
    }
</script>

<style lang="scss" scoped>

</style>