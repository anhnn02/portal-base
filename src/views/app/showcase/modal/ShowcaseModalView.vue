<script setup lang="ts">
import { reactive } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';
import ModalConfirm from '@/components/common/ModalConfirm.vue';
import ModalDelete from '@/components/common/ModalDelete.vue';
import ModalReason from '@/components/common/ModalReason.vue';
import PageList from '@/components/common/PageList.vue';
import { useToast } from '@/composables/useToast';
import MemberFormModal from './MemberFormModal.vue';
import { type Member, MODAL_DEMOS, type ModalDemoKey } from './showcaseModal.constant';

const toast = useToast();

const isOpen = reactive<Record<ModalDemoKey, boolean>>({
  confirm: false,
  delete: false,
  reason: false,
  form: false,
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const handleConfirm = async () => toast.success('Đã xác nhận');

const handleDelete = async () => {
  await wait(1000);
  toast.success('Đã xóa');
};

const handleReason = async (reason: string) => toast.success(`Đã từ chối với lý do: ${reason}`);

const handleSaveMember = async ({ name }: Member) => {
  await wait(1000);
  toast.success(`Đã thêm thành viên ${name}`);
};
</script>

<template>
  <PageList>
    <div class="showcase-modal-view__grid">
      <div
        v-for="demo in MODAL_DEMOS"
        :key="demo.key"
        class="showcase-modal-view__item"
      >
        <h3 class="showcase-modal-view__title">{{ demo.title }}</h3>
        <p class="showcase-modal-view__description">{{ demo.description }}</p>
        <BaseButton
          label="Mở hộp thoại"
          variant="secondary"
          class="showcase-modal-view__button"
          @click="isOpen[demo.key] = true"
        />
      </div>
    </div>
    <ModalConfirm
      v-model:open="isOpen.confirm"
      question="Bạn có chắc muốn gửi yêu cầu này?"
      :action="handleConfirm"
    />
    <ModalDelete
      v-model:open="isOpen.delete"
      :action="handleDelete"
    />
    <ModalReason
      v-model:open="isOpen.reason"
      :action="handleReason"
    />
    <MemberFormModal
      v-model:open="isOpen.form"
      :action="handleSaveMember"
    />
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-modal-view__grid {
  @apply grid grid-cols-1 gap-4 p-4 md:grid-cols-2 md:p-5 xl:grid-cols-4;
}

.showcase-modal-view__item {
  @apply flex flex-col gap-2 rounded-xl border border-border p-4;
}

.showcase-modal-view__title {
  @apply font-semibold text-heading-text;
}

.showcase-modal-view__description {
  @apply flex-1 text-secondary-text;
}

:deep(.showcase-modal-view__button) {
  @apply self-start;
}
</style>
