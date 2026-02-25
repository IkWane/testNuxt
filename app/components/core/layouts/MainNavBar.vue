<template>
    <div class="main-navbar">
        <ul v-if="links">
            <li v-for="(link, index) in links" :key="`section-link-button-${index}`" >
                <BaseButton :id="giveName(index)" @buttonDown="changeSelected(link)">{{ $t(link) }}</BaseButton>
            </li>
        </ul>
        <Selector :width="width" :height="height" :posX="posX" :posY="posY" :smooth="selector_smooth" />
    </div>
</template>

<script setup>
    import { useResourceStore } from '~/store/resource.store';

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

    const resourceStore = useResourceStore();
    const { selected, langfr } = storeToRefs(resourceStore);
    
    const changeSelected = (newValue, smooth = true, change = true) => {
        if (change) {
            selected.value = newValue;
        }
        
        let index = props.links.findIndex((value, index) => {
            return value === newValue;
        });
        
        const el = document.getElementById(giveName(index));
        width.value = el.offsetWidth + 10;
        height.value = el.offsetHeight + 10;
        posX.value = el.offsetLeft - 13;
        posY.value = el.offsetTop - 5;
        selector_smooth.value = smooth;
    }
    onBeforeMount(() => {
        window.addEventListener("resize", resizeHandler);
    });
    onMounted(() => {
        changeSelected(selected.value, false, false);
    });

    onUnmounted(() => {
        window.removeEventListener("resize", resizeHandler)
    });

    watch(langfr, async () => {
        await new Promise(res => setTimeout(res, 10));
        changeSelected(selected.value, false, false);
    });

    const resizeHandler = (e) => {
        changeSelected(selected.value, false);
    }
</script>

<style scoped lang="scss">
    .main-navbar {
        @apply max-w-fit;
    }
    ul {
        @apply flex flex-row flex-wrap;
        * {
            @apply z-10;
        }
    }
</style>