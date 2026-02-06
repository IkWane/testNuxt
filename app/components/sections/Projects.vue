<template>
    <div class="projects-container">
        <div class="small-cards-container" >
            <SmallProjectCard v-for="(project, index) in projects" :data="project" :key="`small-card-${index}`" :id="`small-card-${index}`" :identifier="`${index}`" @clicked="changeSelected" />
        </div>
        <BigProjectCard :data="projects[selected]" />
        <Selector speed=5 :width="width" :height="height" :posX="posX" :posY="posY" :smooth="selector_smooth" />
    </div>
</template>

<script setup>
    let selected = 0;

    const width = ref(0);
    const height = ref(0);
    const posX = ref(0);
    const posY = ref(0);
    const selector_smooth = ref(true);

    const projects = [
        { 
            name: "Test project 1", 
            smalldesc: "This is a placeholder", 
            img: "images/None.png", 
            desc: "This is a hand-written text that has no purpose except taking a bit of space \
             where a real text with real informations should go. If you see this text in a production environment, \
             please report it to this website's administrator.",
            tags: [
                "Css", 
                "Test", 
                "blabla"
            ]
        },
        {
            name: "Test project 2", 
            smalldesc: "This is another placeholder", 
            img: "images/None.png", 
            desc: "This is a hand-written text that has no purpose except taking a bit of space \
             where a real text with real informations should go. If you see this text in a production environment, \
             please report it to this website's administrator.",
            tags: [
                "This",
                "Is",
                "Sparta"
            ]
        },
        {
            name: "Test project 3", 
            smalldesc: "This is another placeholder", 
            img: "images/None.png", 
            desc: "This is a hand-written text that has no purpose except taking a bit of space \
             where a real text with real informations should go. If you see this text in a production environment, \
             please report it to this website's administrator.",
            tags: [
                "Dans",
                "La",
                "Vallée",
                "O",
                "O"
            ]
        },
        {
            name: "Test project 4", 
            smalldesc: "This is another placeholder", 
            img: "images/None.png", 
            desc: "This is a hand-written text that has no purpose except taking a bit of space \
             where a real text with real informations should go. If you see this text in a production environment, \
             please report it to this website's administrator.",
            tags: [
                "Ya",
                "Pas",
                "Wesh"
            ]
        },
        {
            name: "Test project 5", 
            smalldesc: "This is another placeholder", 
            img: "images/None.png", 
            desc: "This is a hand-written text that has no purpose except taking a bit of space \
             where a real text with real informations should go. If you see this text in a production environment, \
             please report it to this website's administrator.",
            tags: [
                "We",
                "Like",
                "Fortnite"
            ]
        }
    ];

    onBeforeMount(() => {
        window.addEventListener("resize", resizeHandler);
    });
    onMounted(() => {
        changeSelected(selected, false, false);
    });

    onUnmounted(() => {
        window.removeEventListener("resize", resizeHandler)
    });

    const resizeHandler = (e) => {
        changeSelected(selected, false);
    }

     const changeSelected = (value, smooth = true, change = true) => {
        console.log(`small-card-${value}`);
        if (change) {
            selected = value;
        }
        const el = document.getElementById(`small-card-${value}`);
        width.value = el.offsetWidth + 10;
        height.value = el.offsetHeight + 10;
        posX.value = el.offsetLeft - 5;
        posY.value = el.offsetTop - 5;
        selector_smooth.value = smooth;
    }
</script>

<style lang="scss" scoped>
    .projects-container {
        @apply flex flex-row;
    }
    .small-cards-container {
        @apply flex flex-row flex-wrap h-min mr-auto w-[50vw];
        div {
            @apply m-4;
        }
    }
</style>