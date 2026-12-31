<script setup lang="ts">
import { FormItem, Upload } from 'antdv-next';
import type { UploadFile } from 'antdv-next';
import { useField } from 'vee-validate';
import { computed, useAttrs } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{ name: string; label?: string; modelValue?: UploadFile[]; disabled?: boolean }>(),
  { label: '', modelValue: undefined, disabled: undefined },
);
defineEmits<{ 'update:modelValue': [value: UploadFile[]] }>();

const attrs = useAttrs();

const { value, errorMessage } = useField<UploadFile[] | undefined>(() => props.name, undefined, {
  syncVModel: true,
});

const isCard = computed(() => (attrs.listType ?? attrs['list-type']) === 'picture-card');
const isDrag = computed(() => attrs.type === 'drag');
const isFull = computed(() => {
  const maxCount = Number(attrs.maxCount ?? attrs['max-count']);
  return maxCount > 0 && (value.value?.length ?? 0) >= maxCount;
});

const keepLocal = () => false;
</script>

<template>
  <FormItem
    :label="label"
    :validate-status="errorMessage ? 'error' : undefined"
    :help="errorMessage"
    layout="vertical"
  >
    <Upload
      :id="name"
      :before-upload="keepLocal"
      v-bind="$attrs"
      :file-list="value ?? []"
      :disabled="disabled"
      @update:file-list="value = $event"
    >
      <div
        v-if="isCard"
        v-show="!isFull"
        class="base-upload__card"
      >
        <BaseIcon name="add" />
        <span>Tải ảnh</span>
      </div>
      <div
        v-else-if="isDrag"
        class="base-upload__drag"
      >
        <BaseIcon
          name="upload"
          size="lg"
          class="base-upload__drag-icon"
        />
        <span>Kéo thả file vào đây hoặc bấm để chọn</span>
      </div>
      <BaseButton
        v-else
        label="Chọn file"
        icon="upload"
        variant="secondary"
        :disabled="disabled"
      />
    </Upload>
  </FormItem>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-upload__card {
  @apply flex flex-col items-center gap-1 text-sm text-secondary-text;
}

.base-upload__drag {
  @apply flex flex-col items-center gap-2 py-4 text-sm text-secondary-text;
}

.base-upload__drag-icon {
  @apply text-primary;
}
</style>
