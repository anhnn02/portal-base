<script setup lang="ts">
import { useForm } from 'vee-validate';
import BaseCheckboxGroup from '@/components/base/BaseCheckboxGroup.vue';
import BaseDatePicker from '@/components/base/BaseDatePicker.vue';
import BaseDateRange from '@/components/base/BaseDateRange.vue';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseInputNumber from '@/components/base/BaseInputNumber.vue';
import BasePassword from '@/components/base/BasePassword.vue';
import BaseRadioGroup from '@/components/base/BaseRadioGroup.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import BaseSwitch from '@/components/base/BaseSwitch.vue';
import BaseTextarea from '@/components/base/BaseTextarea.vue';
import BaseTimePicker from '@/components/base/BaseTimePicker.vue';
import PageForm from '@/components/common/PageForm.vue';
import { useToast } from '@/composables/useToast';
import { TEXT } from '@/constants/text';
import dayjs, { type Dayjs } from '@/utils/dayjs';
import {
  DEPARTMENT_OPTIONS,
  GENDER,
  GENDER_OPTIONS,
  SHOWCASE_FORM_LIMIT,
  SKILL_OPTIONS,
  WORK_DAY_OPTIONS,
} from './showcaseForm.constant';
import { showcaseFormSchema } from './showcaseFormSchema';

const toast = useToast();

const { values, handleSubmit, resetForm } = useForm({
  validationSchema: showcaseFormSchema,
  initialValues: { gender: GENDER.MALE, skills: [], workDays: [], hasReferrer: false },
});

const isTodayOrLater = (date: Dayjs) => !date.isBefore(dayjs(), 'day');

const submitForm = handleSubmit(() => {
  toast.success(TEXT.SUCCESS);
});
</script>

<template>
  <PageForm
    @submit="submitForm"
    @cancel="resetForm()"
  >
    <BaseInput
      name="fullName"
      label="Họ tên"
      required
      placeholder="Nhập họ tên"
      :maxlength="SHOWCASE_FORM_LIMIT.FULL_NAME"
    />
    <BaseInput
      name="email"
      label="Email"
      required
      placeholder="Nhập email"
      :maxlength="SHOWCASE_FORM_LIMIT.EMAIL"
    />
    <BaseInput
      name="phone"
      label="Số điện thoại"
      required
      placeholder="Nhập số điện thoại"
    />
    <BasePassword
      name="password"
      label="Mật khẩu"
      placeholder="Nhập mật khẩu"
      autocomplete="new-password"
    />
    <BasePassword
      name="confirmPassword"
      label="Nhập lại mật khẩu"
      placeholder="Nhập lại mật khẩu"
      autocomplete="new-password"
    />
    <BaseInputNumber
      name="experience"
      label="Số năm kinh nghiệm"
      required
      placeholder="Nhập số năm"
      :min="SHOWCASE_FORM_LIMIT.EXPERIENCE_MIN"
      :max="SHOWCASE_FORM_LIMIT.EXPERIENCE_MAX"
      :precision="0"
      class="showcase-form-view__number"
    />
    <BaseSelect
      name="department"
      label="Phòng ban"
      required
      placeholder="Chọn phòng ban"
      :options="DEPARTMENT_OPTIONS"
    />
    <BaseSelect
      name="skills"
      label="Kỹ năng"
      required
      mode="multiple"
      placeholder="Chọn kỹ năng"
      :options="SKILL_OPTIONS"
    />
    <BaseRadioGroup
      name="gender"
      label="Giới tính"
      required
      :options="GENDER_OPTIONS"
    />
    <BaseDatePicker
      name="birthday"
      label="Ngày sinh"
      required
      placeholder="Chọn ngày"
      :disabled-date="isTodayOrLater"
    />
    <BaseDateRange
      from-name="startDate"
      to-name="endDate"
    />
    <BaseTimePicker
      name="checkInTime"
      label="Giờ vào làm"
      placeholder="Chọn giờ"
    />
    <div class="showcase-form-view__full">
      <BaseCheckboxGroup
        name="workDays"
        label="Ngày làm việc"
        :options="WORK_DAY_OPTIONS"
      />
    </div>
    <BaseSwitch
      name="hasReferrer"
      label="Có người giới thiệu"
    />
    <BaseInput
      v-if="values.hasReferrer"
      name="referrerName"
      label="Tên người giới thiệu"
      required
      placeholder="Nhập tên người giới thiệu"
      :maxlength="SHOWCASE_FORM_LIMIT.REFERRER_NAME"
    />
    <div class="showcase-form-view__full">
      <BaseTextarea
        name="bio"
        label="Giới thiệu bản thân"
        placeholder="Nhập giới thiệu"
        :rows="4"
        :maxlength="SHOWCASE_FORM_LIMIT.BIO"
        show-count
      />
    </div>
  </PageForm>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-form-view__full {
  @apply col-span-full;
}

:deep(.showcase-form-view__number) {
  @apply w-full;
}
</style>
