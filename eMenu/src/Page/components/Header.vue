<template>
    <header class="max-w-4xl mx-auto p-6">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
                <div class="w-10 h-10 bg-red-600 rounded-sm flex items-center justify-center text-white font-bold">RB</div>
                <h1 class="text-2xl md:text-3xl font-extrabold text-gray-900">Testing</h1>
            </div>

            <div class="flex items-center gap-4">
                <button class="p-2 rounded-full hover:bg-gray-100 border border-gray-100 shadow-sm" aria-label="Search">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z" />
                    </svg>
                </button>
                <img src="https://flagcdn.com/w20/gb.png" alt="EN" class="w-6 h-6 rounded-sm border border-gray-200"/>
            </div>
        </div>

        <div ref="cats" class="mt-5 overflow-x-auto py-2 hide-scrollbar">
            <div class="flex gap-3 items-center flex-nowrap">
                                <button
                                    v-for="(c, i) in categories"
                                    :key="i"
                                    @click="selectCategory(c)"
                                    :class="['px-4 py-1 border rounded-full text-sm whitespace-nowrap shadow-sm', selected === c ? 'bg-red-50 border-red-300 text-red-700' : 'bg-white border-red-200 text-red-600 hover:bg-red-50']"
                                >
                                    {{ c }}
                                </button>
            </div>
        </div>

        <div class="mt-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6d/Good_Food_Display_-_NCI_Visuals_Online.jpg" alt="food" class="w-full rounded-lg shadow-lg object-cover h-64 md:h-80"/>
        </div>
    </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['select'])

const categories = ref([
    'ALL',
    'MAIN COURSE',
    'SNACKS',
    'SALAD AND SEAFOOD',
    'KHMER FOOD',
    'Food',
    'GRILLED',
    'FRIED',
    'SOFT DRINKS'
])

const cats = ref(null)

onMounted(() => {
    const el = cats.value
    if (!el) return

    let isDown = false
    let startX = 0
    let scrollLeft = 0

    const onMouseDown = (e) => {
        isDown = true
        el.classList.add('is-grabbing')
        startX = e.pageX - el.offsetLeft
        scrollLeft = el.scrollLeft
        // prevent text selection while dragging
        document.body.style.userSelect = 'none'
    }

    const onMouseLeave = () => {
        isDown = false
        el.classList.remove('is-grabbing')
        document.body.style.userSelect = ''
    }

    const onMouseUp = () => {
        isDown = false
        el.classList.remove('is-grabbing')
        document.body.style.userSelect = ''
    }

    const onMouseMove = (e) => {
        if (!isDown) return
        e.preventDefault()
        const x = e.pageX - el.offsetLeft
        const walk = (x - startX) * 1 // scroll-fast multiplier
        el.scrollLeft = scrollLeft - walk
    }

    // Touch support
    let touchStartX = 0
    let touchScrollLeft = 0
    const onTouchStart = (e) => {
        touchStartX = e.touches[0].pageX - el.offsetLeft
        touchScrollLeft = el.scrollLeft
    }
    const onTouchMove = (e) => {
        const x = e.touches[0].pageX - el.offsetLeft
        const walk = (x - touchStartX) * 1
        el.scrollLeft = touchScrollLeft - walk
    }

    el.addEventListener('mousedown', onMouseDown)
    el.addEventListener('mouseleave', onMouseLeave)
    el.addEventListener('mouseup', onMouseUp)
    el.addEventListener('mousemove', onMouseMove)
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })

    onUnmounted(() => {
        el.removeEventListener('mousedown', onMouseDown)
        el.removeEventListener('mouseleave', onMouseLeave)
        el.removeEventListener('mouseup', onMouseUp)
        el.removeEventListener('mousemove', onMouseMove)
        el.removeEventListener('touchstart', onTouchStart)
        el.removeEventListener('touchmove', onTouchMove)
    })
})

const selected = ref('MAIN COURSE')

function selectCategory(c) {
  selected.value = c
  emit('select', c)
}
</script>