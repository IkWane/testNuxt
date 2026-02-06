<template>
    <button :disabled="disabled" @mousedown="mouseDownEmit" @mouseup="mouseUpEmit" @mouseleave="mouseLeaveEmit" :type="type"><slot/></button>
</template>

<script setup>
    const props = defineProps({
        type: {type: String, required: false, default: "button"},
        disabled: {type: Boolean, required: false, default: false}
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
    button:disabled {
        @apply border-gray-900 bg-gray-700;
    }
</style>
