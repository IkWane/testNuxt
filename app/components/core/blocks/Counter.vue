
<template>
    <div class="counter-container">
        <div class="button-container">
            <BaseButton @buttonDown="mouseDownAdd" @buttonUp="mouseUp" @buttonLeave="mouseUp">ADD</BaseButton>
            <BaseButton @buttonDown="mouseDownSub" @buttonUp="mouseUp" @buttonLeave="mouseUp">SUB</BaseButton>
        </div>
        <p>count = <input type="number" v-model="count"/></p>
    </div>
</template>

<script setup lang="js">
    const props = defineProps({
        count_prop: { type: Number, required: true, default: 0 }
    })
    const emit = defineEmits(['changeCount']);

    let interval;

    const count = ref(0);

    watch(count, () => {
        if (!isNaN(count.value)) {
            emit("changeCount", parseInt(count.value));
        }
    })

    const mouseDownAdd = () => {
        onAddClick();
        interval = setInterval(onAddClick, 1);
    }

    const mouseDownSub = () => {
        onSubClick();
        interval = setInterval(onSubClick, 1);
    }

    const mouseUp = () => {
        clearInterval(interval);
    }

    const onAddClick = () => {
        emit("changeCount", 1);
        count.value++;
    }

    const onSubClick = () => {
        emit("changeCount", -1);
        count.value--;
    }
</script>

<style scoped>
    .counter-container {
        @apply bg-sky-500 p-2 rounded-md;
        width: fit-content;
    }
    input {
        @apply w-16;
    }
</style>
