<template>
    <section class="filled flex items-end justify-between relative p-8">
        <h1 class="text-fg-invert pointer-events-none">
            <span class="block">project</span>
            <span class="block">THIRTY</span>
        </h1>
        <!-- Arrow icon pointing down, on click this will scroll to the first text section -->
        <div class="cursor-pointer sm:p-3" @click="scrollToIntro">
            <svg
                class="w-8 h-8 text-fg-invert animate-bounce"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 4v16m0 0l-4-4m4 4l4-4"
                />
            </svg>
        </div>
    </section>
</template>

<script setup lang="ts">

const scrollToIntro = () => {
    const introSection = document.querySelector('section:nth-of-type(2)')
    if (introSection) {
        const yOffset = window.innerWidth < 512 ? -40 : -200
        const y = introSection.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
    }
}

</script>