<template>
    <div>
        <ul v-if="links">
            <li v-for="(link, index) in links" :key="`section-link-button-${index}`" >
                <BaseButton :id="giveName(index)" :text=link.name @buttonDown="() => {changeSelected(link.id)}" />
            </li>
        </ul>
        <Selector :width="width" :height="height" :posX="posX" :posY="posY" :smooth="selector_smooth" />
    </div>
</template>

<script setup>
    const props = defineProps({
        links: {type: Object, required: true, default: () => null},
    });

    const giveName = (index) => {
        return `navbar-section-link-button-${index}`;
    };

    const width = ref(0);
    const height = ref(0);
    const posX = ref(0);
    const posY = ref(0);
    const selector_smooth = ref(true);

    let selected = props.links[0].id;
    
    const emit = defineEmits(["changed"]);
    
    const changeSelected = (newValue, smooth = true) => {
        selected = newValue;
        emit("changed", newValue);
        let index = props.links.findIndex((value, index) => {
            return value.id === newValue;
        });
        const el = document.getElementById(giveName(index));
        width.value = el.offsetWidth + 10;
        height.value = el.offsetHeight + 10;
        posX.value = el.offsetLeft - 13;
        posY.value = el.offsetTop - 5;
        selector_smooth.value = smooth;
    }
    onMounted(() => {
        changeSelected(selected, false);
        window.addEventListener("resize", resizeHandler);
    });

    onUnmounted(() => {
        window.removeEventListener("resize", resizeHandler)
    });

    const resizeHandler = (e) => {
        changeSelected(selected, false);
    }
</script>

<style scoped>
    ul {
        @apply flex flex-row;
    }
</style>