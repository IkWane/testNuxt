<template>
    <div id="box-container">
        <div id="box"></div>
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';
    const resourceStore = useResourceStore();
    const { sectionHeight } = storeToRefs(resourceStore);

    onMounted(() => {
        const box = document.getElementById("box");
        let posX = 0;
        let posY = 0;
        let x = 0;
        let y = 0;
        setInterval(() => {
            console.log(sectionHeight.value);   
            if (Math.abs(posX - x) < 5 && Math.abs(posY - y) < 5) {
                let container = document.getElementById("box-section-container");
                posX = Math.random() * (container.offsetWidth - 64);
                posY = Math.random() * (sectionHeight.value - 64);
                console.log(sectionHeight.value);
            }
            else {
                x += (posX - x)/8;
                y += (posY - y)/8;
            }
            
            box.style.left = x + "px";
            box.style.top = y + "px";
        }, 16);
    });
</script>

<style lang="scss" scoped>
    #box {
        @apply size-16 bg-sky-500 relative;
    }
    #box-container {
        @apply h-[80vh];
    }
</style>