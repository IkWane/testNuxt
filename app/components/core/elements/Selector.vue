<template>
    <div id="selector"/>
</template>

<script setup>
    const props = defineProps({
        width: {type: Number, required: false, default: () => 10},
        height: {type: Number, required: false, default: () => 10},
        posX: {type: Number, required: false, default: () => 0},
        posY: {type: Number, required: false, default: () => 0},
        smooth: {type: Boolean, required: false, default: () => true},
    });

    const width_ui = ref("0px");
    const height_ui = ref("0px");
    const posX_ui = ref("0px");
    const posY_ui = ref("0px");

    let width = props.width;
    let height = props.height;
    let posX = props.posX;
    let posY = props.posY;
    const update = () => {
        let speed = props.smooth ? 0.2 : 1;
        width += (props.width - width) * speed;
        height += (props.height - height) * speed;
        posX += (props.posX - posX) * speed;
        posY += (props.posY - posY) * speed;
        width_ui.value = width + "px";
        height_ui.value = height + "px";
        posX_ui.value = posX + "px";
        posY_ui.value = posY + "px";
    };

    watch(() => props.posX + props.posY, () => {
        if (!props.smooth) {
            update();
        }
    });

    onMounted(() => {
        setInterval(update, 16);
    });
</script>

<style lang="scss" scoped>
    #selector {
        @apply absolute rounded-[10px] bg-sky-300 -z-10;
        width: v-bind('width_ui');
        height: v-bind('height_ui');
        top: v-bind('posY_ui');
        left: v-bind('posX_ui');
    }
</style>