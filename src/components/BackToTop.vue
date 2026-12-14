<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const visible = ref(false)

const update = () => {
  visible.value = window.scrollY > 200
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
})
</script>

<template>
  <button v-show="visible" class="back-to-top" type="button" aria-label="回到顶部" @click="scrollToTop">
    ↑
  </button>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  right: 32px;
  bottom: 32px;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: var(--brand);
  color: #fff;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  box-shadow: var(--shadow-card-hover);
  transition: background-color 0.2s ease;
}

.back-to-top:hover {
  background-color: var(--brand-strong);
}

@media (max-width: 768px) {
  .back-to-top {
    right: 16px;
    bottom: 20px;
  }
}
</style>
