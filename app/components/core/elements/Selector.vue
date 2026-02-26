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
        speed: {type: Number, required: false, default: () => 1},
    });

    const width_ui = ref("0px");
    const height_ui = ref("0px");
    const posX_ui = ref("0px");
    const posY_ui = ref("0px");

    let width = props.width;
    let height = props.height;
    let posX = props.posX;
    let posY = props.posY;
    let startPosDist = 0;
    let startSizeDist = 0;
    const update = () => {
        let distX = props.posX - posX;
        let distY = props.posY - posY;
        let distW = props.width - width;
        let distH = props.height - height;
        if (props.smooth) {
            let posDist = Math.sqrt(distX**2 + distY**2);
            let sizeDist = Math.sqrt(distW**2 + distH**2);
            if (posDist > 0.1) {
                // posSpeed is determined by a polynomial dependent on start distancce and current distance
                // the +1 is to ensure it doesn't start at 0.
                let posSpeed = -0.2*props.speed*(posDist-startPosDist)*posDist/startPosDist + 1;
                // we take the minimum of posSpeed and the abs of distX to make sure we don't overshoot
                posX += distX / posDist * Math.min(posSpeed, Math.abs(distX));
                posY += distY / posDist * Math.min(posSpeed, Math.abs(distY));
            }
            if (sizeDist > 0.1) {
                // same as above
                let sizeSpeed = -0.1*props.speed*(sizeDist-startSizeDist)*sizeDist/startSizeDist + 1;
                width += distW / sizeDist * Math.min(sizeSpeed, Math.abs(distW));
                height += distH / sizeDist * Math.min(sizeSpeed, Math.abs(distH));
            }
        } else {
            posX += distX;
            posY += distY;
            width += distW;
            height += distH;
        }
        
        width_ui.value = width + "px";
        height_ui.value = height + "px";
        posX_ui.value = posX + "px";
        posY_ui.value = posY + "px";
    };

    watch(() => props.posX + props.posY, () => {
        if (!props.smooth) {
            update();
        }
        startPosDist = Math.sqrt((props.posX - posX)**2 + (props.posY - posY)**2);
        startSizeDist = Math.sqrt((props.width - width)**2 + (props.height - height)**2);
    });

    let interval;

    onMounted(() => {
        interval = setInterval(update, 16);
    });
    onUnmounted(() => {
        clearInterval(interval)
    })
</script>

<style lang="scss" scoped>
    #selector {
        @apply absolute rounded-[10px] bg-sky-500 z-0;
        width: v-bind('width_ui');
        height: v-bind('height_ui');
        top: v-bind('posY_ui');
        left: v-bind('posX_ui');
    }
</style>