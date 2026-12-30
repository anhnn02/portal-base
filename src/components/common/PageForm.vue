<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue';
import BaseError from '@/components/base/BaseError.vue';
import SkeletonForm from '@/components/common/SkeletonForm.vue';
import PageHeader from '@/components/common/PageHeader.vue';

withDefaults(
  defineProps<{
    title: string;
    saving?: boolean;
    loading?: boolean;
    error?: Error | null;
    fields?: number;
  }>(),
  { error: null, fields: 6 },
);
defineEmits<{ submit: []; cancel: []; retry: [] }>();
</script>

<template>
  <form
    novalidate
    class="page-form"
    @submit.prevent="$emit('submit')"
  >
    <PageHeader
      :title="title"
      class="page-form__header"
    />
    <BaseError
      v-if="error"
      class="page-form__error"
      @retry="$emit('retry')"
    />
    <template v-else>
      <div class="page-form__body">
        <div class="page-form__grid">
          <SkeletonForm
            v-if="loading"
            :fields="fields"
          />
          <slot v-else />
        </div>
      </div>
      <footer
        v-if="!loading"
        class="page-form__footer"
      >
        <BaseButton
          label="Hủy"
          variant="secondary"
          @click="$emit('cancel')"
        />
        <BaseButton
          label="Lưu"
          type="submit"
          :loading="saving"
        />
      </footer>
    </template>
  </form>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.page-form {
  @apply rounded-xl border border-border bg-surface;
}

.page-form__header {
  @apply border-b border-border px-4 py-4 md:px-5;
}

.page-form__error {
  @apply py-10;
}

.page-form__body {
  @apply @container px-4 pt-5 md:px-5;
}

.page-form__grid {
  @apply grid gap-x-4 @lg:grid-cols-2 @3xl:grid-cols-3;
}

.page-form__footer {
  @apply flex justify-end gap-2 rounded-b-xl border-t border-border bg-surface px-4 py-3 md:px-5 max-md:sticky max-md:bottom-0 max-md:*:flex-1;
}
</style>
