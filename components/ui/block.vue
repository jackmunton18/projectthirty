<template>
    <section :class="classes" class="w-screen relative z-10">
        <div class="max-w-7xl mx-auto">
            <slot />
        </div>
    
    </section>
</template>

<script setup lang="ts">

const props = defineProps({
    padding: {
        type: String,
        default: 'py-16 px-8 xl:py-24 xl:px-12'
    }
})

const color = 'bg-canvas-default odd:bg-canvas-alt odd:text-fg-invert'

const classes = computed(() => {
    return [
        color,
        props.padding
    ]
})

</script>