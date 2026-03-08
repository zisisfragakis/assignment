<template>
  <button @click="$emit('click')" :disabled="disabled">
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  disabled?: boolean
}

defineProps<Props>()
defineEmits<{
  click: []
}>()
</script>
