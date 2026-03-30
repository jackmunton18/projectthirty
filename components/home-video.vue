<template>
    <div class="fixed filled z-[-1] bg-black">
        <video autoplay muted loop playsinline class="w-screen h-screen object-cover transition-opacity duration-300" :class="{ 'opacity-50': !scrolled }">
            <source 
                :src="videoSrc" 
                type="video/mp4"
            >
            Your browser does not support the video tag.
        </video>
    </div>
</template>

<script setup lang="ts">

// we need to set the video src based on the screen size, if the screen is large than 512px use video.mp4, if less, use vid-portrait.mp4
const videoSrc = computed(() => {
    return window.innerWidth < 512 ? '/video-portrait.mp4' : '/video.mp4'
})

const scrolled = ref(false)

const handleScroll = () => {
    scrolled.value = window.scrollY + window.innerHeight >= document.body.scrollHeight - window.innerHeight * .2
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})

</script>