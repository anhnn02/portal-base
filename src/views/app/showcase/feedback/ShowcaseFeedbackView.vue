<script setup lang="ts">
import { ref } from 'vue';
import BaseAlert from '@/components/base/BaseAlert.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseEmpty from '@/components/base/BaseEmpty.vue';
import BaseError from '@/components/base/BaseError.vue';
import BaseProgress from '@/components/base/BaseProgress.vue';
import BaseSkeleton from '@/components/base/BaseSkeleton.vue';
import BaseSpin from '@/components/base/BaseSpin.vue';
import PageList from '@/components/common/PageList.vue';
import { useToast } from '@/composables/useToast';
import { FEEDBACK_SAMPLES, RETRY_DELAY_MS } from './showcaseFeedback.constant';

const toast = useToast();

const isSkeletonLoading = ref(true);
const isSpinning = ref(true);
const errorState = ref<'error' | 'loading' | 'loaded'>('error');

const retry = () => {
  errorState.value = 'loading';
  setTimeout(() => {
    errorState.value = 'loaded';
  }, RETRY_DELAY_MS);
};
</script>

<template>
  <PageList>
    <div class="showcase-feedback-view">
      <section class="showcase-feedback-view__block">
        <h2 class="showcase-feedback-view__title">Toast</h2>
        <p class="showcase-feedback-view__desc">
          Báo kết quả một thao tác vừa làm, tự ẩn sau vài giây. Gọi qua useToast().
        </p>
        <div class="showcase-feedback-view__actions">
          <BaseButton
            v-for="sample in FEEDBACK_SAMPLES"
            :key="sample.type"
            :label="sample.label"
            variant="secondary"
            @click="toast.show(sample.type, sample.message)"
          />
        </div>
      </section>

      <section class="showcase-feedback-view__block">
        <h2 class="showcase-feedback-view__title">Alert</h2>
        <p class="showcase-feedback-view__desc">
          Thông tin cần nằm cố định trên trang, người dùng đọc lúc nào cũng được.
        </p>
        <div class="showcase-feedback-view__stack">
          <BaseAlert
            v-for="sample in FEEDBACK_SAMPLES"
            :key="sample.type"
            :type="sample.type"
            :title="sample.message"
          />
        </div>
      </section>

      <section class="showcase-feedback-view__block">
        <h2 class="showcase-feedback-view__title">Đang tải</h2>
        <p class="showcase-feedback-view__desc">
          Lần đầu chưa có dữ liệu thì dùng skeleton. Đã có dữ liệu và đang tải lại thì dùng spin phủ
          lên nội dung.
        </p>
        <div class="showcase-feedback-view__actions">
          <BaseButton
            :label="isSkeletonLoading ? 'Tắt skeleton' : 'Bật skeleton'"
            variant="secondary"
            @click="isSkeletonLoading = !isSkeletonLoading"
          />
          <BaseButton
            :label="isSpinning ? 'Tắt spin' : 'Bật spin'"
            variant="secondary"
            @click="isSpinning = !isSpinning"
          />
        </div>
        <div class="showcase-feedback-view__demo">
          <BaseSkeleton v-if="isSkeletonLoading" />
          <p
            v-else
            class="showcase-feedback-view__content"
          >
            Dữ liệu đã tải xong và hiển thị tại đây.
          </p>
        </div>
        <BaseSpin :spinning="isSpinning">
          <p class="showcase-feedback-view__content">
            Nội dung vẫn hiện bên dưới lớp spin trong lúc tải lại.
          </p>
        </BaseSpin>
      </section>

      <section class="showcase-feedback-view__block">
        <h2 class="showcase-feedback-view__title">Rỗng</h2>
        <p class="showcase-feedback-view__desc">
          Tải xong nhưng không có dữ liệu, hoặc bộ lọc không khớp bản ghi nào.
        </p>
        <BaseEmpty description="Không có sản phẩm nào khớp bộ lọc" />
      </section>

      <section class="showcase-feedback-view__block">
        <h2 class="showcase-feedback-view__title">Lỗi</h2>
        <p class="showcase-feedback-view__desc">
          Gọi API thất bại, cho người dùng bấm thử lại ngay tại chỗ.
        </p>
        <BaseError
          v-if="errorState === 'error'"
          @retry="retry"
        />
        <BaseSkeleton v-else-if="errorState === 'loading'" />
        <div
          v-else
          class="showcase-feedback-view__stack"
        >
          <p class="showcase-feedback-view__content">Tải lại thành công.</p>
          <div>
            <BaseButton
              label="Giả lập lỗi"
              variant="secondary"
              @click="errorState = 'error'"
            />
          </div>
        </div>
      </section>

      <section class="showcase-feedback-view__block">
        <h2 class="showcase-feedback-view__title">Tiến độ</h2>
        <p class="showcase-feedback-view__desc">
          Việc chạy lâu biết được phần trăm: nhập file, tải lên, xử lý hàng loạt.
        </p>
        <div class="showcase-feedback-view__stack">
          <BaseProgress :percent="40" />
          <BaseProgress
            :percent="70"
            status="active"
          />
          <BaseProgress :percent="100" />
          <BaseProgress
            :percent="60"
            status="exception"
          />
        </div>
        <div class="showcase-feedback-view__actions">
          <BaseProgress
            type="circle"
            :percent="75"
          />
          <BaseProgress
            type="circle"
            :percent="100"
          />
          <BaseProgress
            type="circle"
            :percent="30"
            status="exception"
          />
        </div>
      </section>
    </div>
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-feedback-view {
  @apply grid grid-cols-1 gap-4 p-4 md:p-5 lg:grid-cols-2;
}

.showcase-feedback-view__block {
  @apply flex flex-col gap-4 rounded-lg border border-border p-4 md:p-5;
}

.showcase-feedback-view__title {
  @apply text-base font-semibold text-heading-text;
}

.showcase-feedback-view__desc {
  @apply -mt-3 text-sm text-secondary-text;
}

.showcase-feedback-view__actions {
  @apply flex flex-wrap items-center gap-3;
}

.showcase-feedback-view__stack {
  @apply flex flex-col gap-3;
}

.showcase-feedback-view__demo {
  @apply min-h-30;
}

.showcase-feedback-view__content {
  @apply rounded-lg bg-body p-4 text-sm text-primary-text;
}
</style>
