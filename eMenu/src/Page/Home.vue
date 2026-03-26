<template>
    <div class="min-h-screen bg-white">
        <Header @select="onSelect" />
        <Body :items="filtered" :filterCategory="selectedCategory" :scrollToCategory="scrollToCategory" />
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Header from '@/Page/components/Header.vue'
import Body from '@/Page/components/Body.vue'

const selectedCategory = ref('MAIN COURSE')
const scrollToCategory = ref(null)

const items = ref([
    { id: '0011', title: 'FRIED RICE', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1604908177522-8f4a1aa5a3b3?auto=format&fit=crop&w=800&q=80', priceUSD: '3.50', priceKHR: '14,000' },
    { id: '0012', title: 'PIZZA', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1548365328-9b6b1a6b1b1a?auto=format&fit=crop&w=800&q=80', priceUSD: '7.90', priceKHR: '31,600', badge: 'HOT MENU' },
    { id: '0017', title: 'PAD THAI', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80', priceUSD: '6.00', priceKHR: '24,000' },
    { id: '0018', title: 'BEEF STEW', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1543353071-087092ec3932?auto=format&fit=crop&w=800&q=80', priceUSD: '8.50', priceKHR: '34,000' },
    { id: '0019', title: 'CHICKEN CURRY', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1598515213696-1c2a3d3f4d4b?auto=format&fit=crop&w=800&q=80', priceUSD: '7.20', priceKHR: '28,800' },
    { id: '0020', title: 'SEAFOOD PLATTER', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', priceUSD: '12.00', priceKHR: '48,000' },
    { id: '0021', title: 'BEEF LOKLAK', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80', priceUSD: '5.00', priceKHR: '20,000' },
    { id: '0022', title: 'BRHOK', category: 'MAIN COURSE', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80', priceUSD: '5.00', priceKHR: '20,000' },
    { id: '0023', title: 'BBQ PRAWNS', category: 'SEAFOOD', image: 'https://images.unsplash.com/photo-1543353071-087092ec3932?auto=format&fit=crop&w=800&q=80', priceUSD: '11.00', priceKHR: '44,000' },
    { id: '0024', title: 'VEGAN SALAD', category: 'VEGAN', image: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=800&q=80', priceUSD: '4.50', priceKHR: '18,000' },
    { id: '0025', title: 'MANGO STICKY RICE', category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', priceUSD: '3.00', priceKHR: '12,000' },
    { id: '0026', title: 'FRIES', category: 'SNACKS', image: 'https://images.unsplash.com/photo-1541542684-5e1f23b1b1b1?auto=format&fit=crop&w=800&q=80', priceUSD: '2.50', priceKHR: '10,000' },
    { id: '0013', title: 'OMELET RICE', category: 'SNACKS', image: 'https://images.unsplash.com/photo-1606756799272-1d4e6b0b1b14?auto=format&fit=crop&w=800&q=80', priceUSD: '4.20', priceKHR: '16,800' },
    { id: '0014', title: 'GRILLED FISH', category: 'GRILLED', image: 'https://images.unsplash.com/photo-1604908177500-3b2a8b6c7f7b?auto=format&fit=crop&w=800&q=80', priceUSD: '9.50', priceKHR: '38,000' },
    { id: '0015', title: 'STIR-FRY VEGETABLES', category: 'SALAD AND SEAFOOD', image: 'https://images.unsplash.com/photo-1543332164-8b0b8e6f1a6f?auto=format&fit=crop&w=800&q=80', priceUSD: '5.00', priceKHR: '20,000' },
    { id: '0016', title: 'BEEF SALAD', category: 'KHMER FOOD', image: 'https://images.unsplash.com/photo-1604908177555-6c3e6b7a2c2a?auto=format&fit=crop&w=800&q=80', priceUSD: '6.50', priceKHR: '26,000' },
])

const filtered = computed(() => {
    if (!selectedCategory.value || selectedCategory.value === 'ALL') return items.value
    return items.value.filter(i => i.category === selectedCategory.value)
})

function onSelect(cat) {
    // When a specific category is clicked, show ALL sections and scroll to it.
    if (!cat || cat === 'ALL') {
        selectedCategory.value = 'ALL'
        scrollToCategory.value = null
        return
    }
    selectedCategory.value = 'ALL'
    // set the scroll target; Body.vue will watch this prop and scroll
    scrollToCategory.value = cat
    // clear after a short delay to allow repeated clicks
    setTimeout(() => { scrollToCategory.value = null }, 500)
}

// (clearSelection removed — do not clear header selection on top click)
</script>