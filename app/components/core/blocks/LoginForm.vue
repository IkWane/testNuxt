<template>
    <div class="login-form-container">
        <BaseForm title="Login" @submit="onSubmit">
            <BaseFormInput fieldName="username" label="Username" rules="required" />
            <BaseFormInput fieldName="password" label="Password" rules="required" />
            <BaseButton :disabled="isSubmiting" type="submit">Log in</BaseButton> 
            <BaseFormError :error="error" />
        </BaseForm>
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';

    const resourceStore = useResourceStore();
    const { users, current_user } = storeToRefs(resourceStore);
    const error = ref("");

    const onSubmit = (values) => {
        const el = users.value.filter((val) => { return val.username === values.username })
        if (el.length > 0) {
            if (el[0].password === values.password) {
                current_user.value.username = el[0].username;
                current_user.value.password = el[0].password;
                return;
            }
        } 
        error.value = "username or password incorrect"
    }
</script>

<style lang="scss" scoped>

</style>