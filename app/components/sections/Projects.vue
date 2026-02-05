<template>
    <div>
        <BigProjectCard :data="projects[0]" />
    </div>
</template>

<script setup>
    const projects = [
        { name: "Test project", smalldesc: "This is a placeholder", img: "images/None.png", desc: "This is a very long hand-written text, and has no purpose except taking a bit of space where a real text with real informations should go. If you see this text in a production envirrenment, please report it to this website's administrator."},
    ];
</script>

<style lang="scss" scoped>
    
</style>