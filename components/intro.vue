<template>
    
    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            <h2 class="text-3xl font-bold mb-4">Project Thirty</h2>
            <p>A surprise birthday film for Holly in 2026</p>
        </div>
    </UiBlock>

    
    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            <h4>What this is</h4>
            <p>
                I'm putting together a video for Holly's 30th birthday. The idea is simple: a heartfelt documentary-style film featuring the people closest to her. Each of you will appear in a short “talking head” style clip, sharing your stories and wishes.
            </p>
        </div>
    </UiBlock>
    

    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            
            <h4>What I need from you</h4>
            <p>
                When I visit you, I'll be filming a short interview. Don't worry - it'll be relaxed, casual, and fun. I'll guide you through it, but here are the key things we'll cover:
            </p>

            <div class="grid grid-cols-6 text-left pt-8">
                <p class="font-semibold">1:</p>
                <p class="col-span-5 text-lg">The first time you met her - What do you remember?</p>
    
                <p class="font-semibold">2:</p>
                <p class="col-span-5 text-lg">Your fondest memory together - A moment that stands out.</p>
    
                <p class="font-semibold">3:</p>
                <p class="col-span-5 text-lg">Three words to describe her - Quick and simple.</p>
    
                <p class="font-semibold">4:</p>
                <p class="col-span-5 text-lg">A short birthday message.</p>

                <p class="font-semibold">5:</p>
                <p class="col-span-5 text-lg">A song that reminds you of her.</p>
    
                <p class="font-semibold">6:</p>
                <p class="col-span-5 text-lg">Your content - any of your favourite photos of you together, any videos of Holly through the years.</p>
            </div>
            
        </div>
    </UiBlock>

    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            
            <h4>Your content</h4>
            <p>I'll be setting up a shared drive where you can upload your photos and videos.</p>
            <p>The preference here is any landscape-oriented photos or videos, but I'll take what I can get!</p>


        </div>
    </UiBlock>

    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            <h4>How it works</h4>
            <p>I'll bring everything needed to film. You just bring yourself.</p>
            <p>We'll keep it light and easy - nothing formal.</p>
            <p>Each clip will be edited into a film that she'll watch for the first time on her birthday.</p>
            <p>I recommend drafting your answers ahead of time for the best delivery on camera, but don't worry, you can go off-script as you please.</p>
        </div>
    </UiBlock>

    <!-- <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            <h4>Why this matters</h4>
            <p>
                This project is meant to be a gift she'll treasure forever - a time capsule of love, laughter, and memories from the people who mean the most to her.
            </p>
        </div>
    </UiBlock> -->

    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            <h4>A little request</h4>
            <p>Due to where some people are located and the amount of people I'm reaching out to, this project is a year in the making.</p>
            <p><span class="font-bold underline">Please</span> keep this a surprise!</p>
        </div>
    </UiBlock>

    <UiBlock>
        <div class="max-w-xl mx-auto text-center">
            <h4>Interested?</h4>
            <p class="mb-8">If you're excited about being part of this project, please let me know!</p>

            <div class="flex items-center justify-center mb-6 gap-3">

                <a href="https://calendar.app.google/ZdNNGQ77C45MmGt46" target="_blank" rel="noopener">
                    <button class="bg-cta-bg text-cta-fg py-2 px-4 rounded">
                        Book an appointment
                    </button>
                </a>
    
                <a href="https://forms.gle/JdCEnfVaSs6NRNNk9" target="_blank" rel="noopener">
                    <button class="bg-cta-bg text-cta-fg py-2 px-4 rounded">
                        Upload content
                    </button>
                </a>
            </div>

            <!-- Google Calendar Appointment Scheduling begin -->
            <!-- <iframe 
                src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ2hd8E-Gj89o-1tQbvBT_FCGYeuN6THw2z5wSP8ltTpx0rRaQY9uChBKM-Tlal3isQHggNZ3OyM?gv=true" 
                style="border: 0" 
                width="100%" 
                height="1000px" 
                frameborder="0" 
                class="mb-12"
                ref="bookingForm"
                @load="resizeForm"
            ></iframe> -->
            <!-- end Google Calendar Appointment Scheduling -->
            
            
            
            <p class="font-bold underline">Contact:</p>

            <p>
                Instagram:
                <a
                    href="https://instagram.com/jackmunton"
                    target="_blank"
                    rel="noopener"
                    class="underline text-blue-600 hover:text-blue-800"
                >
                    @jackmunton
                </a>
            </p>
            <p>WhatsApp: 07487 314431</p>

            <p>Send me your name, relation and rough location, this will be a logistical nightmare for me...</p>
            <p>Thanks!</p>
        </div>
    </UiBlock>

    <UiBreak />

</template>

<script setup lang="ts">

// const bookingForm = ref<HTMLElement | null>(null);


//   const resizeForm = () => {
//     if (!bookingForm.value) return;
//     console.log(bookingForm.value);
//     bookingForm.value.style.height = bookingForm.value.contentWindow.document.documentElement.scrollHeight + 'px';
//   }
</script>