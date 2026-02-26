<template>
    <div>
        <p>boume</p>
        <Counter :count_prop="count" @changeCount="changeCount" />
        <LangSelect />
    </div>
</template>

<script setup>
    const count = ref(0);

    const changeCount = (n) => {
        count.value += n;
    }
</script>

<style lang="scss" scoped>

</style>