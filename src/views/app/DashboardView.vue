<script setup lang="ts">
import {
  Alert as AAlert,
  Button as AButton,
  Checkbox as ACheckbox,
  Input as AInput,
  Modal as AModal,
  Pagination as APagination,
  Switch as ASwitch,
  Table as ATable,
  Tag as ATag,
} from 'antdv-next';
import { ref } from 'vue';

/** Trang tạm để xem màu, thay bằng dashboard thật ở giai đoạn 4 */
const colors = [
  { name: 'body', use: 'Nền trang', antd: 'colorBgLayout' },
  { name: 'surface', use: 'Card, bảng, popup', antd: 'colorBgContainer' },
  { name: 'border', use: 'Viền, kẻ bảng', antd: 'colorBorderSecondary' },
  { name: 'primary', use: 'Nút chính, link, tab đang chọn', antd: 'colorPrimary, colorLink' },
  { name: 'primary-hover', use: 'Rê chuột lên nút chính', antd: 'colorPrimaryHover' },
  { name: 'primary-text', use: 'Tiêu đề, chữ chính', antd: 'colorText' },
  { name: 'secondary-text', use: 'Nhãn, mô tả', antd: 'colorTextSecondary' },
  { name: 'success', use: 'Thành công', antd: 'colorSuccess' },
  { name: 'success-bg', use: 'Nền thành công', antd: 'colorSuccessBg' },
  { name: 'warning', use: 'Cảnh báo', antd: 'colorWarning' },
  { name: 'warning-bg', use: 'Nền cảnh báo', antd: 'colorWarningBg' },
  { name: 'error', use: 'Lỗi', antd: 'colorError' },
  { name: 'error-bg', use: 'Nền lỗi', antd: 'colorErrorBg' },
];

/** Thử bắt lỗi chung (mục 5.14): logic tự viết bị lỗi */
const readItems = (data: { items?: string[] }) => data.items!.length;
const isModalOpen = ref(false);
const throwInClick = async () => {
  await Promise.resolve();
  readItems({});
};
const throwInModal = () => readItems({});
const throwInTimeout = () => setTimeout(() => readItems({}), 0);

const columns = [
  { title: 'Tên chiến dịch', dataIndex: 'name', key: 'name' },
  { title: 'Trạng thái', dataIndex: 'status', key: 'status' },
];
const rows = [
  { key: 1, name: 'Ưu đãi cuối năm', status: 'Hoàn thành' },
  { key: 2, name: 'Nhắc gia hạn gói cước', status: 'Lỗi' },
];
</script>

<template>
  <main class="min-h-dvh bg-body p-6 text-primary-text">
    <h1 class="mb-4 text-xl font-semibold">Màu của portal</h1>

    <section class="mb-6 grid grid-cols-3 gap-3">
      <div
        v-for="color in colors"
        :key="color.name"
        class="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
      >
        <span
          class="size-12 shrink-0 rounded-md border border-border"
          :style="{ background: `var(--color-${color.name})` }"
        />
        <div class="text-sm">
          <p class="font-semibold">--color-{{ color.name }}</p>
          <p class="text-secondary-text">{{ color.use }}</p>
          <p class="text-secondary-text">antd: {{ color.antd }}</p>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-2 gap-6">
      <div class="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4">
        <h2 class="font-semibold">antd, tự lấy màu từ Tailwind</h2>
        <div class="flex flex-wrap gap-2">
          <AButton type="primary">Lưu</AButton>
          <AButton>Hủy</AButton>
          <AButton
            type="primary"
            danger
          >
            Xóa
          </AButton>
          <AButton type="link">Xem chi tiết</AButton>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <ACheckbox :checked="true">Đã chọn</ACheckbox>
          <ASwitch :checked="true" />
          <ATag color="success">Hoàn thành</ATag>
          <ATag color="warning">Chờ duyệt</ATag>
          <ATag color="error">Lỗi</ATag>
        </div>
        <AInput
          status="error"
          placeholder="Ô nhập đang lỗi"
        />
        <AAlert
          type="success"
          message="Lưu thành công"
          show-icon
        />
        <AAlert
          type="warning"
          message="Gói dịch vụ sắp hết hạn"
          show-icon
        />
        <AAlert
          type="error"
          message="Không tải được dữ liệu"
          show-icon
        />
        <ATable
          :columns="columns"
          :data-source="rows"
          :pagination="false"
          size="small"
        />
        <APagination :total="50" />
      </div>

      <div class="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4">
        <h2 class="font-semibold">Class Tailwind</h2>
        <div class="flex flex-wrap gap-2">
          <span class="rounded-md bg-primary px-3 py-1 text-white hover:bg-primary-hover"
            >bg-primary</span
          >
          <span class="rounded-md bg-success-bg px-3 py-1 text-success">Hoàn thành</span>
          <span class="rounded-md bg-warning-bg px-3 py-1 text-warning">Chờ duyệt</span>
          <span class="rounded-md bg-error-bg px-3 py-1 text-error">Lỗi</span>
        </div>
        <p class="text-primary-text">text-primary-text: tiêu đề, chữ chính</p>
        <p class="text-secondary-text">text-secondary-text: nhãn, mô tả</p>
        <p class="text-primary">text-primary: link quan trọng</p>
        <div class="rounded-md border border-border p-3">border-border: viền, kẻ bảng</div>
      </div>
    </section>

    <section class="mt-6 flex flex-col gap-3 rounded-lg border border-border bg-surface p-4">
      <h2 class="font-semibold">Thử bắt lỗi chung (5.14)</h2>
      <div class="flex flex-wrap gap-2">
        <AButton @click="throwInClick">Lỗi trong nút bấm</AButton>
        <AButton @click="isModalOpen = true">Lỗi trong popup</AButton>
        <AButton @click="throwInTimeout">Lỗi trong setTimeout</AButton>
      </div>
    </section>
    <AModal
      v-model:open="isModalOpen"
      title="Popup thử lỗi"
      @ok="throwInModal"
    >
      Bấm OK để gây lỗi
    </AModal>
  </main>
</template>
