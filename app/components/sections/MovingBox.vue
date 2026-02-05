<template>
    <div id="box-section-container">
        <h1> is that a mf moving box ???!!!!.?/..!$$$:111::!!!!!</h1>
        <div id="box"></div>
    </div>
</template>

<script setup>
    onMounted(() => {
        const box = document.getElementById("box");
        let posX = 0;
        let posY = 0;
        let x = 0;
        let y = 0;
        setInterval(() => {
            if (Math.abs(posX - x) < 5 && Math.abs(posY - y) < 5) {
                posX = Math.random() * (document.getElementById("box-section-container").offsetWidth - 64);
                posY = Math.random() * window.innerHeight/2;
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
</style>