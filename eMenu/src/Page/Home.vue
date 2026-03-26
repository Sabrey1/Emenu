<template>
    <div class="min-h-screen bg-white">
        
        <Header @select="onSelect" />
        <Body :items="filtered" :filterCategory="selectedCategory" :scrollToCategory="scrollToCategory" />
    </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import Header from '@/Page/components/Header.vue'
import Body from '@/Page/components/Body.vue'

const selectedCategory = ref(null)
const scrollToCategory = ref(null)

import useProduct from '@/composable/useProduct.js'
const { getProduct } = useProduct()

const items = ref([])

onMounted(async()=>{
    items.value = await getProduct()
})

const filtered = computed(() => {
    if (!selectedCategory.value || selectedCategory.value === 'ALL') return items.value
    return items.value.filter(i => {
        const itemCategory =
            i.category_name ||
            i.category?.category_name ||
            i.category?.name ||
            i.category?.title ||
            i.category ||
            i.categoryName ||
            i.name_category

        return itemCategory === selectedCategory.value
    })
})

function onSelect(cat) {
    const categoryName =
        typeof cat === 'string'
            ? cat
            : cat?.category_name || cat?.category || cat?.name || null

    // When a specific category is clicked, show ALL sections and scroll to it.
    if (!categoryName || categoryName === 'ALL') {
        selectedCategory.value = 'ALL'
        scrollToCategory.value = null
        return
    }
    selectedCategory.value = 'ALL'
    // wait until DOM updates then send a new scroll request object
    nextTick(() => {
        scrollToCategory.value = null
        nextTick(() => {
            scrollToCategory.value = categoryName
        })
    })
}

// (clearSelection removed — do not clear header selection on top click)
</script>
