<template>
    <div class="lang-select-container">
        <BaseButton :id="`fr-lang-button${uniqueId}`" class="lang-button" @buttonDown="changeSelected(true)">FR</BaseButton>
        <BaseButton :id="`en-lang-button${uniqueId}`" class="lang-button" @buttonDown="changeSelected(false)">EN</BaseButton>
        <Selector :width="width" :height="height" :posX="posX" :posY="posY" :smooth="selector_smooth" />
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';

    const props = defineProps({
        uniqueId: {type: String, required: false, default: () => ""}
    })

    const resourceStore = useResourceStore();

    const { langfr } = storeToRefs(resourceStore);

    const width = ref(0);
    const height = ref(0);
    const posX = ref(0);
    const posY = ref(0);
    const selector_smooth = ref(true);

    const changeSelected = (isLangFr, smooth = true, change = true) => {
        if (change) {
            langfr.value = isLangFr;
        }
        const el = document.getElementById((isLangFr ? "fr" : "en") + "-lang-button" + props.uniqueId);
        width.value = el.offsetWidth + 10;
        height.value = el.offsetHeight + 10;
        posX.value = el.offsetLeft - 5;
        posY.value = el.offsetTop - 5;
        selector_smooth.value = smooth;
    }
    onBeforeMount(() => {
        window.addEventListener("resize", resizeHandler);
    });
    onMounted(() => {
        changeSelected(langfr.value, false, false);
    });

    onUnmounted(() => {
        window.removeEventListener("resize", resizeHandler)
    });

    watch(langfr, () => {
        changeSelected(langfr.value, true, false);
    });

    const resizeHandler = (e) => {
        changeSelected(langfr.value, false);
    }
</script>

<style lang="scss" scoped>
    .lang-button {
        @apply z-20 relative;
    }
    .lang-select-container {
        @apply m-1;
    }
</style>
