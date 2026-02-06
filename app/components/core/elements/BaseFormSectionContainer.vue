<template>
    <div>
        <slot />
    </div>
</template>

<style lang="scss" scoped>
    div {
        @apply bg-gradient-to-tl from-blue-50 to-sky-200 p-4 rounded-2xl border-[2px] my-4 p-4 flex flex-col;
    }
</style>