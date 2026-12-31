<script setup lang="ts">
import type { TableColumnType } from 'antdv-next';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseAlert from '@/components/base/BaseAlert.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseDescriptions from '@/components/base/BaseDescriptions.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';
import BaseRadioGroup from '@/components/base/BaseRadioGroup.vue';
import BaseTable from '@/components/base/BaseTable.vue';
import BaseTag from '@/components/base/BaseTag.vue';
import PageList from '@/components/common/PageList.vue';
import { IS_AUTH_DISABLED } from '@/constants/app';
import type { Permission } from '@/constants/permission';
import { ROUTE_NAME } from '@/constants/router';
import {
  CODE_USAGES,
  DEMO_BUTTONS,
  DEMO_CHECKS,
  DEMO_ROLES,
  PERMISSION_ITEMS,
  type DemoCheck,
} from './showcasePermission.constant';

const router = useRouter();

const roleOptions = DEMO_ROLES.map(({ key, label }) => ({ label, value: key }));
const roleKey = ref(DEMO_ROLES[0]!.key);
const role = computed(() => DEMO_ROLES.find(({ key }) => key === roleKey.value)!);

const hasPermission = (permission?: Permission) =>
  !permission || role.value.permissions.includes(permission);

const visibleButtons = computed(() =>
  DEMO_BUTTONS.filter((button) => hasPermission(button.permission)),
);

const checkColumns: TableColumnType<DemoCheck>[] = [
  { title: 'Chỗ áp dụng', dataIndex: 'label', key: 'label' },
  { title: 'Quyền cần', key: 'permission' },
  { title: 'Kết quả', key: 'result' },
];

const matrixColumns: TableColumnType<(typeof PERMISSION_ITEMS)[number]>[] = [
  { title: 'Quyền', dataIndex: 'label', key: 'label' },
  { title: 'Mã quyền', key: 'code' },
  ...DEMO_ROLES.map(({ key, label }) => ({ title: label, key, align: 'center' as const })),
];

const isGranted = (columnKey: unknown, permission: Permission) =>
  DEMO_ROLES.find(({ key }) => key === columnKey)!.permissions.includes(permission);

const usageItems = CODE_USAGES.map(({ key, label }) => ({ key, label }));
</script>

<template>
  <PageList class="showcase-permission-view">
    <template #actions>
      <BaseButton
        label="Xem trang 403"
        variant="secondary"
        @click="router.push({ name: ROUTE_NAME.FORBIDDEN_PAGE })"
      />
    </template>
    <template #toolbar>
      <div class="showcase-permission-view__roles">
        <BaseRadioGroup
          :model-value="roleKey"
          name="demoRole"
          label="Xem như vai trò"
          option-type="button"
          button-style="solid"
          :options="roleOptions"
          @update:model-value="roleKey = String($event)"
        />
      </div>
    </template>
    <div class="showcase-permission-view__content">
      <BaseAlert
        v-if="IS_AUTH_DISABLED"
        type="info"
        title="Đang chạy với VITE_AUTH_DISABLED=true nên quyền thật luôn được cho qua. Phần dưới kiểm tra trên quyền giả của vai trò đang chọn, không đổi quyền của bạn."
      />

      <section class="showcase-permission-view__section">
        <h2 class="showcase-permission-view__title">
          Thanh thao tác như vai trò "{{ role.label }}" thấy
        </h2>
        <div class="showcase-permission-view__buttons">
          <BaseButton
            v-for="button in visibleButtons"
            :key="button.key"
            :label="button.label"
            :icon="button.icon"
            :variant="button.variant"
            :danger="button.danger"
          />
        </div>
        <BaseTable
          :columns="checkColumns"
          :rows="DEMO_CHECKS"
          :pagination="false"
          row-key="key"
        >
          <template #cell="{ column, record }">
            <template v-if="column.key === 'permission'">
              <BaseTag v-if="record.permission">{{ record.permission }}</BaseTag>
              <span
                v-else
                class="showcase-permission-view__muted"
                >Không cần quyền</span
              >
            </template>
            <BaseTag
              v-else-if="column.key === 'result'"
              :color="hasPermission(record.permission) ? 'success' : 'error'"
            >
              {{ hasPermission(record.permission) ? record.allowedText : record.deniedText }}
            </BaseTag>
            <template v-else>{{ record.label }}</template>
          </template>
        </BaseTable>
      </section>

      <section class="showcase-permission-view__section">
        <h2 class="showcase-permission-view__title">Ma trận vai trò × quyền</h2>
        <BaseTable
          :columns="matrixColumns"
          :rows="PERMISSION_ITEMS"
          :pagination="false"
          row-key="key"
        >
          <template #cell="{ column, record }">
            <BaseTag v-if="column.key === 'code'">{{ record.key }}</BaseTag>
            <BaseIcon
              v-else-if="column.key !== 'label'"
              :name="isGranted(column.key, record.key) ? 'success' : 'close'"
              :label="isGranted(column.key, record.key) ? 'Có' : 'Không'"
              class="showcase-permission-view__mark"
              :class="{
                'showcase-permission-view__mark--granted': isGranted(column.key, record.key),
              }"
            />
            <template v-else>{{ record.label }}</template>
          </template>
        </BaseTable>
      </section>

      <section class="showcase-permission-view__section">
        <h2 class="showcase-permission-view__title">Cách dùng trong code</h2>
        <BaseDescriptions
          :items="usageItems"
          :column="1"
          bordered
        >
          <template #contentRender="{ index }">
            <div class="showcase-permission-view__usage">
              <span class="showcase-permission-view__file">{{ CODE_USAGES[index]!.file }}</span>
              <code class="showcase-permission-view__code">{{ CODE_USAGES[index]!.snippet }}</code>
              <span class="showcase-permission-view__muted">{{ CODE_USAGES[index]!.note }}</span>
            </div>
          </template>
        </BaseDescriptions>
      </section>
    </div>
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-permission-view__content {
  @apply flex flex-col gap-6 p-4 md:p-5;
}

.showcase-permission-view__roles :deep(.ant-form-item) {
  @apply mb-0;
}

.showcase-permission-view__roles :deep(.ant-radio-group) {
  @apply flex flex-wrap;
}

.showcase-permission-view__section {
  @apply flex min-w-0 flex-col gap-3;
}

.showcase-permission-view__title {
  @apply text-base font-semibold text-heading-text;
}

.showcase-permission-view__buttons {
  @apply flex flex-wrap gap-2;
}

.showcase-permission-view__muted {
  @apply text-secondary-text;
}

.showcase-permission-view__mark {
  @apply inline-block text-error;
}

.showcase-permission-view__mark--granted {
  @apply text-success;
}

.showcase-permission-view__usage {
  @apply flex min-w-0 flex-col gap-1;
}

.showcase-permission-view__file {
  @apply font-medium text-primary-text;
}

.showcase-permission-view__code {
  @apply self-start rounded-md bg-hover px-2 py-1 font-mono text-sm break-all text-primary-text;
}
</style>
