<template>
  <div>
    <!-- Items Per Page Selector -->
    <div class="flex justify-center mb-6">
      <div class="flex items-center gap-3">
        <label for="items-per-page" class="text-gray-700 font-semibold"
          >Items per page:</label
        >
        <UiMySelect
          :modelValue="itemsPerPage"
          :options="[5, 10, 15, 20]"
          @update:modelValue="handleItemsPerPageChange"
        />
      </div>
    </div>

    <!-- Pagination Controls -->
    <div class="flex justify-center items-center gap-2 sm:gap-4 mb-8 flex-wrap">
      <UiMyButton
        color="primary"
        size="sm"
        :fullWidth="false"
        label="← Previous"
        :disabled="currentPage === 1"
        @click="handlePreviousPage"
      />

      <div class="flex gap-1 sm:gap-2">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="handleGoToPage(page)"
          :class="[
            'px-2 sm:px-4 py-1 sm:py-2 rounded-lg font-semibold transition text-xs sm:text-sm',
            currentPage === page
              ? 'bg-linear-to-r from-orange-500 to-red-500 text-white shadow-lg'
              : 'bg-white text-gray-800 border border-gray-300 hover:border-orange-400',
          ]"
        >
          {{ page }}
        </button>
      </div>

      <UiMyButton
        color="primary"
        size="sm"
        :fullWidth="false"
        label="Next →"
        :disabled="currentPage === totalPages"
        @click="handleNextPage"
      />
    </div>

    <div class="text-center text-gray-600 mb-8">
      Page {{ currentPage }} of {{ totalPages }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'change-page': [page: number];
  'change-items-per-page': [items: number];
}>();

const handleNextPage = () => {
  if (props.currentPage < props.totalPages) {
    emit('change-page', props.currentPage + 1);
  }
};

const handlePreviousPage = () => {
  if (props.currentPage > 1) {
    emit('change-page', props.currentPage - 1);
  }
};

const handleGoToPage = (page: number) => {
  emit('change-page', page);
};

const handleItemsPerPageChange = (items: number) => {
  emit('change-items-per-page', items);
};
</script>
