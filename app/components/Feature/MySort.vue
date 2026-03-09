<template>
  <div class="w-full max-w-2xl mx-auto mb-8">
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="flex-1">
        <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
          Sort By
        </label>
        <select
          :value="modelValue"
          @change="handleChange"
          class="w-full px-4 py-2 sm:py-3 text-sm sm:text-base border-2 border-orange-200 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-300 transition-all bg-white"
        >
          <option value="">No sorting</option>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>

          <option value="category-asc">Category (A-Z)</option>
          <option value="category-desc">Category (Z-A)</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

interface Props {
  modelValue: string;
}

defineProps<Props>();

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value);
};
</script>
