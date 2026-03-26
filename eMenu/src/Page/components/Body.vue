<template>
	<div>
		<section ref="sectionRef" class="max-w-4xl mx-auto px-6 py-8">

		<!-- When showing ALL (or no category selected), render grouped categories with their own headers -->
		<div v-if="!props.filterCategory || props.filterCategory === 'ALL'">
			<div v-for="section in groupedArray" :key="section.category" class="mb-10" :ref="el => setSectionRef(section.category, el)">
				<div class="flex items-center justify-center mb-4">
					<div class="flex-1 h-1 bg-gray-200 rounded"></div>
					<h2 class="mx-6 text-center text-gray-700 font-bold tracking-wide">{{ section.category }}</h2>
					<div class="flex-1 h-1 bg-gray-200 rounded"></div>
				</div>

				<div class="grid grid-cols-2 gap-4">
					<div v-for="item in section.items" :key="item.id" @click="openModal(item)" class="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md">
						<div class="relative bg-gray-50">
							<img :src="item.image" :alt="item.title" class="w-full h-40 md:h-48 object-cover"/>
							<span v-if="item.badge" class="absolute top-3 left-3 bg-pink-500 text-white text-xs px-2 py-1 rounded">{{ item.badge }}</span>
						</div>
						<div class="p-4">
							<div class="text-xs text-gray-400 mb-2">ID: {{ item.id }}</div>
							<h3 class="font-semibold text-gray-800 mb-2">{{ item.title }}</h3>
							<div class="flex items-center justify-between">
								<div class="text-pink-500 font-bold">${{ item.price }}</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Single category view (when a category is selected) -->
		<div v-else>
			<div class="flex items-center justify-center mb-6">
				<div class="flex-1 h-1 bg-gray-200 rounded"></div>
				<h2 class="mx-6 text-center text-gray-700 font-bold tracking-wide">{{ props.filterCategory || 'ALL' }}</h2>
				<div class="flex-1 h-1 bg-gray-200 rounded"></div>
			</div>

			<div class="grid grid-cols-2 gap-4">
				<div v-for="item in props.items" :key="item.id" @click="openModal(item)" class="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md">
					<div class="relative bg-gray-50">
						<img :src="item.image" :alt="item.title" class="w-full h-40 md:h-48 object-cover"/>
						<span v-if="item.badge" class="absolute top-3 left-3 bg-pink-500 text-white text-xs px-2 py-1 rounded">{{ item.badge }}</span>
					</div>
					<div class="p-4">
						<div class="text-xs text-gray-400 mb-2">ID: {{ item.id }}</div>
						<h3 class="font-semibold text-gray-800 mb-2">{{ item.title }}</h3>
						<div class="flex items-center justify-between">
							<div class="text-pink-500 font-bold">${{ item.price }}</div>
							 
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Modal (single instance) -->
		<div v-if="selectedItem" class="fixed inset-0 z-50 flex items-center justify-center p-4">
			<div class="absolute inset-0 bg-black/40" @click="closeModal"></div>
			<div class="relative bg-white rounded-lg shadow-xl w-full max-w-2xl z-10 overflow-hidden">
				<button @click="closeModal" class="absolute right-3 top-3 bg-white border border-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-red-500">✕</button>
				<div class="p-6">
					<div class="mb-4">
						<img :src="selectedItem.image" :alt="selectedItem.title" class="w-full h-64 object-contain bg-white" />
					</div>
					<div>
						<div class="text-pink-500 font-bold text-lg mb-2">${{ selectedItem.price }} </div>
						<div class="text-xs text-gray-400 mb-2">ID: {{ selectedItem.id }}</div>
						<h3 class="text-2xl font-bold mb-2">{{ selectedItem.title }}</h3>
						<p class="text-gray-600 mb-4">{{ selectedItem.description || 'No description available.' }}</p>

						<div class="flex items-center gap-4 mt-4">
							<a href="#" class="text-blue-600">Facebook</a>
							<a href="#" class="text-blue-400">Telegram</a>
							<a href="#" class="text-black">TikTok</a>
							<a href="#" class="text-red-500">Call: 069 877 879</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Back to top button -->
	<button v-if="showTop" @click="scrollToTop" aria-label="Back to top" class="fixed right-5 bottom-8 z-50 bg-red-600 hover:bg-red-700 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center">
		<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
		</svg>
	</button>
	</div>
</template>

<script setup>
import { ref, onUnmounted, computed, watch, onMounted } from 'vue'
import useCategory from '@/composable/useCategory'

const props = defineProps({
	items: { type: Array, default: () => [] },
	filterCategory: { type: String, default: 'MAIN COURSE' },
	scrollToCategory: { type: [String, Object], default: null }
})

const { getCategory } = useCategory()
const categories = ref([])
const categoryNameById = computed(() => {
	return categories.value.reduce((acc, category) => {
		acc[category.id] = category.category_name
		return acc
	}, {})
})

const sectionRef = ref(null)

const selectedItem = ref(null)
const originalBodyOverflow = ref('')
const originalBodyPaddingRight = ref('')

function lockBodyScroll() {
	const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
	originalBodyOverflow.value = document.body.style.overflow
	originalBodyPaddingRight.value = document.body.style.paddingRight
	document.body.style.overflow = 'hidden'
	if (scrollbarWidth > 0) {
		document.body.style.paddingRight = `${scrollbarWidth}px`
	}
}

function unlockBodyScroll() {
	document.body.style.overflow = originalBodyOverflow.value
	document.body.style.paddingRight = originalBodyPaddingRight.value
}

function openModal(item) {
	selectedItem.value = item
	lockBodyScroll()
}

function closeModal() {
	selectedItem.value = null
	unlockBodyScroll()
}

onUnmounted(() => {
	unlockBodyScroll()
})

// groupedArray: [{ category, items: [...] }]
function resolveCategoryName(item) {
	return (
		item?.category_name ||
		item?.category?.category_name ||
		item?.category?.name ||
		item?.category?.title ||
		item?.category ||
		item?.categoryName ||
		item?.name_category ||
		categoryNameById.value[item?.category_id] ||
		'UNCATEGORIZED'
	)
}

const groupedArray = computed(() => {
	const map = {}
	const order = []
	;(props.items || []).forEach(i => {
		const c = resolveCategoryName(i)
		if (!map[c]) { map[c] = []; order.push(c) }
		map[c].push(i)
	})
	return order.map(c => ({ category: c, items: map[c] }))
})

// Keep refs to each category section so we can scroll to them
const sectionRefs = ref({})
function setSectionRef(cat, el) {
	if (!cat) return
	if (el) sectionRefs.value[cat] = el
	else delete sectionRefs.value[cat]
}

// When parent requests scroll to a specific category (after selecting it), scroll that section into view
watch(() => props.scrollToCategory, (target) => {
	if (!target) return
	// only scroll when we're showing ALL sections
	if (props.filterCategory !== 'ALL') return
	const targetCategory = typeof target === 'string' ? target : target.category_name || target.category || target.name
	const el = sectionRefs.value[targetCategory]
	if (el && el.scrollIntoView) {
		el.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}
})

watch(() => props.filterCategory, (newVal) => {
	// when category changes, close modal and scroll to section
	selectedItem.value = null
	if (sectionRef.value) sectionRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
})

// Back-to-top button visibility
const showTop = ref(false)
let lastY = 0
function onScroll() {
	const y = window.scrollY || window.pageYOffset
	showTop.value = y > 200
	lastY = y
}

function scrollToTop() {
	window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
	getCategory().then(data => {
		categories.value = data || []
	})
	window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
	window.removeEventListener('scroll', onScroll)
})
</script>

