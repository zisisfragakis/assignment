<template>
  <select
    :value="modelValue"
    @change="handleChange"
    class="px-4 py-2 bg-white text-gray-800 border-2 border-orange-200 rounded-lg font-semibold hover:border-orange-400 focus:border-orange-500 focus:outline-none transition cursor-pointer shadow-md"
  >
    <option v-for="option in options" :key="option" :value="option">
      {{ option }}
    </option>
  </select>
</template>

<script setup lang="ts">
interface Props {
  modelValue: number
  options: number[]
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [5, 10, 15, 20]
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const handleChange = (e: Event) => {
  const target = e.target as HTMLSelectElement
  emit('update:modelValue', parseInt(target.value))
}
</script>
