<script setup lang="ts">
import type { UploadFile } from 'antdv-next';
import { ref } from 'vue';
import BaseAvatar from '@/components/base/BaseAvatar.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';
import BaseImage from '@/components/base/BaseImage.vue';
import BaseUpload from '@/components/base/BaseUpload.vue';
import PageList from '@/components/common/PageList.vue';
import { useToast } from '@/composables/useToast';
import { describeRule, getUploadError, readAsDataUrl, toAccept } from './showcaseUpload';
import {
  ATTACHMENT_RULE,
  AVATAR_RULE,
  GALLERY_RULE,
  IMPORT_RULE,
  type UploadRule,
} from './showcaseUpload.constant';

const toast = useToast();

const avatarFiles = ref<UploadFile[]>([]);
const avatarSrc = ref<string>();
const galleryFiles = ref<UploadFile[]>([]);
const attachmentFiles = ref<UploadFile[]>([]);
const importFiles = ref<UploadFile[]>([]);

const previewSrc = ref('');
const isPreviewOpen = ref(false);

const keepValid = (files: UploadFile[], rule: UploadRule) =>
  files.filter((file) => {
    const error = file.originFileObj ? getUploadError(file.originFileObj, rule) : '';
    if (error) toast.error(error);
    return !error;
  });

const updateAvatar = async (files: UploadFile[]) => {
  avatarFiles.value = keepValid(files, AVATAR_RULE);
  const [file] = avatarFiles.value;
  avatarSrc.value = file?.originFileObj ? await readAsDataUrl(file.originFileObj) : undefined;
};

const previewImage = async (file: UploadFile) => {
  if (!file.originFileObj) return;
  previewSrc.value = await readAsDataUrl(file.originFileObj);
  isPreviewOpen.value = true;
};

const setPreviewOpen = (open: boolean) => {
  isPreviewOpen.value = open;
};
</script>

<template>
  <PageList>
    <div class="showcase-upload-view">
      <section class="showcase-upload-view__block">
        <h2 class="showcase-upload-view__title">Ảnh đại diện</h2>
        <p class="showcase-upload-view__desc">
          Một ảnh duy nhất như avatar, logo. Chọn ảnh mới sẽ thay ảnh cũ và xem trước ngay.
        </p>
        <div class="showcase-upload-view__avatar">
          <BaseAvatar
            :src="avatarSrc"
            :size="80"
          >
            <template #icon><BaseIcon name="user" /></template>
          </BaseAvatar>
          <BaseUpload
            name="avatar"
            :model-value="avatarFiles"
            :accept="toAccept(AVATAR_RULE)"
            :max-count="AVATAR_RULE.maxCount"
            @update:model-value="updateAvatar"
          />
        </div>
        <p class="showcase-upload-view__hint">{{ describeRule(AVATAR_RULE) }}</p>
      </section>

      <section class="showcase-upload-view__block">
        <h2 class="showcase-upload-view__title">Nhiều ảnh</h2>
        <p class="showcase-upload-view__desc">
          Bộ ảnh sản phẩm, ảnh chứng từ. Bấm vào ảnh để xem lớn, di chuột vào ảnh để xóa.
        </p>
        <BaseUpload
          name="gallery"
          :model-value="galleryFiles"
          list-type="picture-card"
          multiple
          :accept="toAccept(GALLERY_RULE)"
          :max-count="GALLERY_RULE.maxCount"
          @update:model-value="galleryFiles = keepValid($event, GALLERY_RULE)"
          @preview="previewImage"
        />
        <p class="showcase-upload-view__hint">{{ describeRule(GALLERY_RULE) }}</p>
        <BaseImage
          v-if="previewSrc"
          :src="previewSrc"
          :preview="{ open: isPreviewOpen, onOpenChange: setPreviewOpen }"
          class="showcase-upload-view__preview"
        />
      </section>

      <section class="showcase-upload-view__block">
        <h2 class="showcase-upload-view__title">File đính kèm</h2>
        <p class="showcase-upload-view__desc">
          Hồ sơ, hợp đồng, biên bản gửi kèm một bản ghi. Danh sách hiện tên file và nút xóa.
        </p>
        <BaseUpload
          name="attachments"
          :model-value="attachmentFiles"
          multiple
          :accept="toAccept(ATTACHMENT_RULE)"
          :max-count="ATTACHMENT_RULE.maxCount"
          @update:model-value="attachmentFiles = keepValid($event, ATTACHMENT_RULE)"
        />
        <p class="showcase-upload-view__hint">{{ describeRule(ATTACHMENT_RULE) }}</p>
      </section>

      <section class="showcase-upload-view__block">
        <h2 class="showcase-upload-view__title">Kéo thả</h2>
        <p class="showcase-upload-view__desc">
          Nhập dữ liệu từ file Excel. Vùng chọn lớn, kéo file từ máy thả vào là được.
        </p>
        <BaseUpload
          name="importFile"
          :model-value="importFiles"
          type="drag"
          :accept="toAccept(IMPORT_RULE)"
          :max-count="IMPORT_RULE.maxCount"
          @update:model-value="importFiles = keepValid($event, IMPORT_RULE)"
        />
        <p class="showcase-upload-view__hint">{{ describeRule(IMPORT_RULE) }}</p>
      </section>
    </div>
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-upload-view {
  @apply grid grid-cols-1 gap-4 p-4 md:p-5 lg:grid-cols-2;
}

.showcase-upload-view__block {
  @apply flex flex-col gap-4 rounded-lg border border-border p-4 md:p-5;
}

.showcase-upload-view__title {
  @apply text-base font-semibold text-heading-text;
}

.showcase-upload-view__desc {
  @apply -mt-3 text-sm text-secondary-text;
}

.showcase-upload-view__avatar {
  @apply flex items-start gap-4;
}

.showcase-upload-view__hint {
  @apply -mt-3 text-sm text-muted-text;
}

.showcase-upload-view :deep(.ant-form-item) {
  @apply mb-0 min-w-0 flex-1;
}

:deep(.showcase-upload-view__preview) {
  @apply hidden;
}
</style>
