<template>
    <button @mousedown="mouseDownEmit" @mouseup="mouseUpEmit" @mouseleave="mouseLeaveEmit" :type="type">{{ text }}</button>
</template>

<script setup>
    const props = defineProps({
        text: {type: String, required: false, default: ""},
        type: {type: String, required: false, default: "button"}
    });

    const emit = defineEmits(["buttonDown", "buttonUp", "buttonLeave"]);

    const mouseDownEmit = () => {
        emit("buttonDown", true);
    };

    const mouseUpEmit = () => {
        emit("buttonUp", true);
    };

    const mouseLeaveEmit = () => {
        emit("buttonLeave", true);
    };
</script>

<style scoped>
    button {
        @apply border-2 border-blue-900 bg-sky-700 m-1 p-1 rounded-lg text-white;
    }
</style>
