<template>
    <header
        :class="[
            'fixed w-full top-0 left-0 flex justify-center p-4 z-50 transition-all duration-300 border-b',
            scrolled && !hidden ? 'bg-canvas-default text-fg-default opacity-100' : 'opacity-0 border-b-transparent'
        ]"
    >
        <h2 class="text-2xl font-thin">project thirty</h2>
    </header>
</template>

<script setup lang="ts">

const scrolled = ref(false)
const hidden = ref(false)

const handleScroll = () => {
    scrolled.value = window.scrollY >= window.innerHeight
    // hidden.value = scroll is at end of doc
    hidden.value = window.scrollY + window.innerHeight >= document.body.scrollHeight
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>
