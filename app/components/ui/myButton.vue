<template>
  <button 
    @click="$emit('click')" 
    :disabled="disabled"
    :class="[buttonClasses]"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  label?: string
  disabled?: boolean
  color?: 'primary' | 'success' | 'danger' | 'gray'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  size: 'md',
  fullWidth: true,
  disabled: false
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'px-2 py-1 text-xs sm:text-sm',
    md: 'px-4 py-2 sm:py-3 text-sm sm:text-base',
    lg: 'px-6 py-3 sm:py-4 text-base sm:text-lg'
  }
  return sizes[props.size]
})

const colorClasses = computed(() => {
  const colors = {
    primary: 'bg-linear-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white',
    success: 'bg-green-500 hover:bg-green-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    gray: 'bg-gray-300 hover:bg-gray-400 text-gray-800'
  }
  return colors[props.color]
})

const buttonClasses = computed(() => {
  return `
    ${props.fullWidth ? 'w-full' : ''}
    ${sizeClasses.value}
    ${colorClasses.value}
    font-bold rounded-lg cursor-pointer transition-all duration-200
    disabled:from-gray-400 disabled:to-gray-500 disabled:bg-gray-400 disabled:cursor-not-allowed
    shadow-md hover:shadow-lg
  `.trim().replace(/\s+/g, ' ')
})

defineEmits<{
  click: []
}>()
</script>
